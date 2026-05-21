import type { KpiMetric } from '../types'

export function formatKpi(metric: KpiMetric): string {
  const { value, format, unit } = metric
  switch (format) {
    case 'currency':
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        notation: value >= 1_000_000 ? 'compact' : 'standard',
        maximumFractionDigits: 1,
      }).format(value)
    case 'percent':
      return `${value.toFixed(2)}%`
    case 'duration':
      return `${value}${unit}`
    default:
      return value >= 10_000
        ? new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(value) + (unit ? ` ${unit}` : '')
        : `${Math.round(value)}${unit ? ` ${unit}` : ''}`
  }
}

export function formatChange(change: number): string {
  const sign = change >= 0 ? '+' : ''
  return `${sign}${change.toFixed(1)}%`
}

export function formatTimestamp(ts: number, short = false): string {
  const d = new Date(ts)
  if (short) {
    return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  }
  return d.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
