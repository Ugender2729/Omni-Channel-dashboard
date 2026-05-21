import { AlertCircle } from 'lucide-react'
import type { Alert } from '../../types'

interface TickerProps {
  alerts: Alert[]
  channels: { name: string; status: string; throughput: number }[]
}

export function Ticker({ alerts, channels }: TickerProps) {
  const criticalChannels = channels.filter((c) => c.status === 'critical' || c.status === 'degraded')
  const items = [
    ...alerts
      .filter((a) => !a.acknowledged && a.severity !== 'info')
      .slice(0, 5)
      .map((a) => `${a.channel}: ${a.message}`),
    ...criticalChannels.map((c) => `${c.name} — ${c.status.toUpperCase()} · ${c.throughput.toLocaleString()} TPS`),
    'Monitoring active across Americas · EMEA · APAC · LATAM',
  ]

  if (items.length === 0) return null

  const doubled = [...items, ...items]

  return (
    <div className="shrink-0 overflow-hidden border-b border-[var(--color-border-subtle)] bg-[var(--color-citi-navy)]/60">
      <div className="flex items-center">
        <div className="hidden shrink-0 items-center gap-1.5 border-r border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] px-3 py-2 sm:flex">
          <AlertCircle className="h-3.5 w-3.5 text-amber-400" />
          <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
            Feed
          </span>
        </div>
        <div className="relative min-w-0 flex-1 overflow-hidden py-2">
          <div className="ticker-scroll flex whitespace-nowrap">
            {doubled.map((item, i) => (
              <span
                key={i}
                className="mx-6 inline-flex items-center font-mono text-[11px] text-[var(--color-text-secondary)] before:mr-3 before:text-[var(--color-citi-accent)] before:content-['|'] first:before:content-none"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
