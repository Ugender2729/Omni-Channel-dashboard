import type { Alert, Channel, ChannelStatus, DataPoint, IntervalBucket, KpiMetric, RegionMetric } from '../types'

const CHANNEL_NAMES = [
  'Mobile Banking', 'Web Portal', 'Branch Teller', 'ATM Network',
  'Contact Center', 'API Gateway', 'Wealth Platform', 'Trade Desk',
  'Card Services', 'Wire Transfers', 'FX Desk', 'Treasury Portal',
]

const REGIONS = ['Americas', 'EMEA', 'APAC', 'LATAM']

function rand(min: number, max: number): number {
  return min + Math.random() * (max - min)
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

const STATUSES: ChannelStatus[] = ['healthy', 'healthy', 'healthy', 'degraded', 'critical', 'offline']

export function generateChannels(count = 12): Channel[] {
  return Array.from({ length: count }, (_, i) => {
    const status = pick(STATUSES)
    return {
      id: `ch-${i}`,
      name: CHANNEL_NAMES[i % CHANNEL_NAMES.length],
      type: pick(['mobile', 'web', 'branch', 'atm', 'call-center', 'api'] as Channel['type'][]),
      status,
      throughput: Math.round(rand(status === 'offline' ? 0 : 500, 15000)),
      latencyMs: Math.round(rand(status === 'critical' ? 800 : 20, status === 'healthy' ? 120 : 600)),
      errorRate: rand(status === 'healthy' ? 0 : 0.5, status === 'critical' ? 8 : 2),
      region: pick(REGIONS),
    }
  })
}

export function generateKpis(): KpiMetric[] {
  return [
    { id: 'txn', label: 'Transactions / min', value: rand(42000, 58000), unit: 'txn', change: rand(-3, 8), trend: 'up', format: 'number' },
    { id: 'vol', label: 'Volume Processed', value: rand(1.2e9, 2.1e9), unit: '', change: rand(-2, 5), trend: 'up', format: 'currency' },
    { id: 'sla', label: 'SLA Compliance', value: rand(97.5, 99.9), unit: '', change: rand(-0.5, 0.3), trend: 'flat', format: 'percent' },
    { id: 'lat', label: 'Avg Latency', value: rand(45, 180), unit: 'ms', change: rand(-12, 5), trend: 'down', format: 'duration' },
    { id: 'err', label: 'Error Rate', value: rand(0.02, 0.8), unit: '', change: rand(-15, 10), trend: 'down', format: 'percent' },
    { id: 'active', label: 'Active Sessions', value: rand(180000, 320000), unit: '', change: rand(0, 12), trend: 'up', format: 'number' },
  ]
}

export function tickKpis(kpis: KpiMetric[]): KpiMetric[] {
  return kpis.map((k) => {
    const delta = (Math.random() - 0.5) * (k.format === 'percent' ? 0.05 : k.value * 0.002)
    const value = Math.max(0, k.value + delta)
    const change = k.change + (Math.random() - 0.5) * 0.2
    return {
      ...k,
      value,
      change,
      trend: change > 0.3 ? 'up' : change < -0.3 ? 'down' : 'flat',
    }
  })
}

export function generateHistoricalPoints(count: number, baseValue: number): DataPoint[] {
  const now = Date.now()
  const interval = 3600_000
  let value = baseValue
  return Array.from({ length: count }, (_, i) => {
    value += (Math.random() - 0.48) * baseValue * 0.05
    value = Math.max(baseValue * 0.6, value)
    return {
      timestamp: now - (count - i) * interval,
      value: Math.round(value),
    }
  })
}

export function generateIntervalBuckets(): IntervalBucket[] {
  const periods = ['00-04', '04-08', '08-12', '12-16', '16-20', '20-24']
  return periods.map((period) => ({
    period,
    transactions: Math.round(rand(800000, 2500000)),
    volume: rand(50e6, 200e6),
    successRate: rand(98.5, 99.95),
  }))
}

export function generateRegionMetrics(): RegionMetric[] {
  const total = rand(8e6, 12e6)
  return REGIONS.map((region, i) => {
    const share = i === 0 ? rand(35, 45) : rand(15, 25)
    return {
      region,
      transactions: Math.round((total * share) / 100),
      share,
    }
  })
}

const ALERT_MESSAGES = [
  'Elevated latency detected on API Gateway',
  'ATM cluster failover initiated — Region EMEA',
  'Fraud detection threshold exceeded — Card Services',
  'Branch queue depth above SLA — NYC Metro',
  'Certificate renewal required — Wealth Platform',
  'Throughput spike — Mobile Banking (+340%)',
  'Database replication lag — 2.3s behind primary',
  'Scheduled maintenance window starting in 15m',
]

export function generateAlert(): Alert {
  const severities: Alert['severity'][] = ['info', 'warning', 'critical']
  const severity = pick(severities)
  return {
    id: `alert-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    severity,
    channel: pick(CHANNEL_NAMES),
    message: pick(ALERT_MESSAGES),
    timestamp: Date.now(),
    acknowledged: false,
  }
}

export function tickChannels(channels: Channel[]): Channel[] {
  return channels.map((ch) => {
    if (ch.status === 'offline' && Math.random() > 0.95) {
      return { ...ch, status: 'degraded', throughput: Math.round(rand(100, 500)) }
    }
    const throughput = Math.max(0, ch.throughput + (Math.random() - 0.5) * 200)
    const latencyMs = Math.max(10, ch.latencyMs + (Math.random() - 0.5) * 30)
    const errorRate = Math.max(0, ch.errorRate + (Math.random() - 0.5) * 0.1)
    let status = ch.status
    if (latencyMs > 500 || errorRate > 5) status = 'critical'
    else if (latencyMs > 200 || errorRate > 2) status = 'degraded'
    else if (throughput > 0) status = 'healthy'
    return { ...ch, throughput: Math.round(throughput), latencyMs: Math.round(latencyMs), errorRate: +errorRate.toFixed(2), status }
  })
}

export function nextStreamValue(prev: number, base: number): number {
  const noise = (Math.random() - 0.48) * base * 0.08
  return Math.max(base * 0.5, Math.round(prev + noise))
}
