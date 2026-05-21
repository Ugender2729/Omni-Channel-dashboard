import { useShallow } from 'zustand/react/shallow'
import { useDashboardStore } from './dashboardStore'
import type { Alert, Channel, DisplayMode, IntervalBucket, KpiMetric, RegionMetric, TimeMode, UserRole } from '../types'

export function useDashboardInit() {
  return useDashboardStore((s) => s.initialize)
}

export function useDashboardTick() {
  return useDashboardStore((s) => s.tick)
}

export function useLayoutState() {
  return useDashboardStore(
    useShallow((s) => ({
      role: s.role,
      displayMode: s.displayMode,
      timeMode: s.timeMode,
      streamPaused: s.streamPaused,
      lastTick: s.lastTick,
      setRole: s.setRole,
      setDisplayMode: s.setDisplayMode,
      setTimeMode: s.setTimeMode,
      setStreamPaused: s.setStreamPaused,
    })),
  )
}

export function useTickerData() {
  return useDashboardStore(
    useShallow((s) => ({
      alerts: s.alerts,
      channels: s.channels,
    })),
  )
}

export function useAlertCount() {
  return useDashboardStore((s) => s.alerts.filter((a) => !a.acknowledged).length)
}

export function useExecutiveData() {
  return useDashboardStore(
    useShallow((s) => ({
      kpis: s.kpis,
      regions: s.regions,
      alerts: s.alerts,
      streamPaused: s.streamPaused,
      timeMode: s.timeMode,
      acknowledgeAlert: s.acknowledgeAlert,
    })),
  )
}

export function useAnalystData() {
  return useDashboardStore(
    useShallow((s) => ({
      intervalBuckets: s.intervalBuckets,
      regions: s.regions,
      streamPaused: s.streamPaused,
      timeMode: s.timeMode,
    })),
  )
}

export function useOperationsData() {
  return useDashboardStore(
    useShallow((s) => ({
      channels: s.channels,
      alerts: s.alerts,
      kpis: s.kpis,
      streamPaused: s.streamPaused,
      acknowledgeAlert: s.acknowledgeAlert,
    })),
  )
}

export function useWallData() {
  return useDashboardStore(
    useShallow((s) => ({
      kpis: s.kpis,
      channels: s.channels,
      regions: s.regions,
      alerts: s.alerts,
      streamPaused: s.streamPaused,
      acknowledgeAlert: s.acknowledgeAlert,
    })),
  )
}

export type { UserRole, DisplayMode, TimeMode, KpiMetric, RegionMetric, Channel, Alert, IntervalBucket }
