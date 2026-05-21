import { create } from 'zustand'
import type { Alert, Channel, DisplayMode, IntervalBucket, KpiMetric, RegionMetric, TimeMode, UserRole } from '../types'
import {
  generateAlert,
  generateChannels,
  generateIntervalBuckets,
  generateKpis,
  generateRegionMetrics,
  tickChannels,
  tickKpis,
} from '../data/generators'

interface DashboardState {
  role: UserRole
  displayMode: DisplayMode
  timeMode: TimeMode
  kpis: KpiMetric[]
  channels: Channel[]
  alerts: Alert[]
  intervalBuckets: IntervalBucket[]
  regions: RegionMetric[]
  streamPaused: boolean
  lastTick: number

  setRole: (role: UserRole) => void
  setDisplayMode: (mode: DisplayMode) => void
  setTimeMode: (mode: TimeMode) => void
  setStreamPaused: (paused: boolean) => void
  acknowledgeAlert: (id: string) => void
  tick: () => void
  initialize: () => void
}

const MAX_ALERTS = 50

const seedState = () => ({
  kpis: generateKpis(),
  channels: generateChannels(12),
  alerts: Array.from({ length: 8 }, () => generateAlert()),
  intervalBuckets: generateIntervalBuckets(),
  regions: generateRegionMetrics(),
  lastTick: Date.now(),
})

export const useDashboardStore = create<DashboardState>((set, get) => ({
  role: 'executive',
  displayMode: 'desktop',
  timeMode: 'realtime',
  ...seedState(),
  streamPaused: false,

  setRole: (role) => set({ role }),
  setDisplayMode: (displayMode) => set({ displayMode }),
  setTimeMode: (timeMode) => set({ timeMode }),
  setStreamPaused: (streamPaused) => set({ streamPaused }),

  acknowledgeAlert: (id) =>
    set((s) => ({
      alerts: s.alerts.map((a) => (a.id === id ? { ...a, acknowledged: true } : a)),
    })),

  initialize: () => set(seedState()),

  tick: () => {
    const { streamPaused, kpis, channels, alerts } = get()
    if (streamPaused) return

    const newAlerts =
      Math.random() > 0.92 ? [generateAlert(), ...alerts].slice(0, MAX_ALERTS) : alerts

    set({
      kpis: tickKpis(kpis),
      channels: tickChannels(channels),
      alerts: newAlerts,
      lastTick: Date.now(),
    })
  },
}))
