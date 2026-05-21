import { memo } from 'react'
import {
  CreditCard,
  Globe,
  Headphones,
  Landmark,
  Smartphone,
  Zap,
} from 'lucide-react'
import clsx from 'clsx'
import type { Channel } from '../../types'
import { StatusBadge } from '../common/Badge'

interface ChannelGridProps {
  channels: Channel[]
  compact?: boolean
}

const typeConfig: Record<Channel['type'], { icon: typeof Globe; label: string }> = {
  mobile: { icon: Smartphone, label: 'Mobile' },
  web: { icon: Globe, label: 'Web' },
  branch: { icon: Landmark, label: 'Branch' },
  atm: { icon: CreditCard, label: 'ATM' },
  'call-center': { icon: Headphones, label: 'Contact' },
  api: { icon: Zap, label: 'API' },
}

export const ChannelGrid = memo(function ChannelGrid({ channels, compact }: ChannelGridProps) {
  return (
    <div
      className={clsx(
        'grid gap-3',
        compact
          ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3'
          : 'grid-cols-1 sm:grid-cols-2 2xl:grid-cols-3',
      )}
    >
      {channels.map((ch) => {
        const { icon: Icon, label: typeLabel } = typeConfig[ch.type]
        return (
          <div
            key={ch.id}
            className={clsx(
              'rounded-lg border p-4 transition-all duration-150',
              ch.status === 'critical'
                ? 'border-red-500/30 bg-red-500/[0.04]'
                : ch.status === 'degraded'
                  ? 'border-amber-500/25 bg-amber-500/[0.03]'
                  : 'border-[var(--color-border-subtle)] bg-[var(--color-surface-1)]/60 hover:border-[var(--color-border)]',
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--color-surface-3)] text-[var(--color-citi-accent)]">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[var(--color-text-primary)]">{ch.name}</p>
                  <p className="text-[11px] text-[var(--color-text-muted)]">
                    {typeLabel} · {ch.region}
                  </p>
                </div>
              </div>
              <StatusBadge status={ch.status} />
            </div>
            <div className="mt-4 grid grid-cols-3 divide-x divide-[var(--color-border-subtle)] rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)]/50">
              {[
                { label: 'Throughput', value: ch.throughput.toLocaleString(), warn: false },
                {
                  label: 'Latency',
                  value: `${ch.latencyMs}ms`,
                  warn: ch.latencyMs > 300,
                },
                {
                  label: 'Error Rate',
                  value: `${ch.errorRate}%`,
                  warn: ch.errorRate > 2,
                },
              ].map((m) => (
                <div key={m.label} className="px-3 py-2.5 text-center">
                  <p className="text-[10px] font-medium uppercase tracking-wide text-[var(--color-text-muted)]">
                    {m.label}
                  </p>
                  <p
                    className={clsx(
                      'mt-0.5 font-mono text-sm font-semibold tabular-nums',
                      m.warn ? 'text-amber-400' : 'text-[var(--color-text-primary)]',
                    )}
                  >
                    {m.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
})
