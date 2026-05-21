export type UserRole = 'executive' | 'analyst' | 'operations'
export type DisplayMode = 'desktop' | 'tablet' | 'wall'
export type TimeMode = 'realtime' | 'interval' | 'historical'

export type ChannelStatus = 'healthy' | 'degraded' | 'critical' | 'offline'

export interface Channel {
  id: string
  name: string
  type: 'mobile' | 'web' | 'branch' | 'atm' | 'call-center' | 'api'
  status: ChannelStatus
  throughput: number
  latencyMs: number
  errorRate: number
  region: string
}

export interface DataPoint {
  timestamp: number
  value: number
  label?: string
}

export interface Alert {
  id: string
  severity: 'info' | 'warning' | 'critical'
  channel: string
  message: string
  timestamp: number
  acknowledged: boolean
}

export interface KpiMetric {
  id: string
  label: string
  value: number
  unit: string
  change: number
  trend: 'up' | 'down' | 'flat'
  format: 'number' | 'currency' | 'percent' | 'duration'
}

export interface IntervalBucket {
  period: string
  transactions: number
  volume: number
  successRate: number
}

export interface RegionMetric {
  region: string
  transactions: number
  share: number
}
