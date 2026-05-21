import { memo } from 'react'
import { AlertTriangle, Bell, CheckCircle2, Info } from 'lucide-react'
import clsx from 'clsx'
import type { Alert } from '../../types'
import { SeverityBadge } from '../common/Badge'
import { formatTimestamp } from '../../lib/format'

interface AlertFeedProps {
  alerts: Alert[]
  onAcknowledge: (id: string) => void
  compact?: boolean
}

const iconMap = {
  info: Info,
  warning: AlertTriangle,
  critical: AlertTriangle,
}

export const AlertFeed = memo(function AlertFeed({ alerts, onAcknowledge, compact }: AlertFeedProps) {
  const unacked = alerts.filter((a) => !a.acknowledged)

  return (
    <div className={clsx('flex flex-col gap-2 overflow-y-auto', compact ? 'max-h-52' : 'max-h-96')}>
      {unacked.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-2 py-12 text-center">
          <CheckCircle2 className="h-8 w-8 text-emerald-500/50" />
          <p className="text-sm font-medium text-[var(--color-text-secondary)]">All clear</p>
          <p className="text-xs text-[var(--color-text-muted)]">No unacknowledged alerts</p>
        </div>
      ) : (
        unacked.map((alert) => {
          const Icon = iconMap[alert.severity]
          return (
            <button
              key={alert.id}
              type="button"
              onClick={() => onAcknowledge(alert.id)}
              className={clsx(
                'group flex w-full items-start gap-3 rounded-lg border p-3.5 text-left transition-all duration-150',
                alert.severity === 'critical'
                  ? 'border-red-500/25 bg-red-500/[0.04] hover:border-red-500/40'
                  : alert.severity === 'warning'
                    ? 'border-amber-500/20 bg-amber-500/[0.03] hover:border-amber-500/35'
                    : 'border-[var(--color-border-subtle)] hover:border-[var(--color-border)] hover:bg-[var(--color-surface-3)]/50',
              )}
            >
              <div
                className={clsx(
                  'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg',
                  alert.severity === 'critical'
                    ? 'bg-red-500/10 text-red-400'
                    : alert.severity === 'warning'
                      ? 'bg-amber-500/10 text-amber-400'
                      : 'bg-sky-500/10 text-sky-400',
                )}
              >
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <SeverityBadge severity={alert.severity} />
                  <span className="truncate text-[11px] font-medium text-[var(--color-text-muted)]">
                    {alert.channel}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-snug text-[var(--color-text-primary)] group-hover:text-white">
                  {alert.message}
                </p>
                <p className="mt-1.5 font-mono text-[10px] tabular-nums text-[var(--color-text-muted)]">
                  {formatTimestamp(alert.timestamp, true)}
                </p>
              </div>
            </button>
          )
        })
      )}
    </div>
  )
})

export function AlertCount({ count }: { count: number }) {
  if (count === 0) return null
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/10 px-2.5 py-1 text-xs font-bold text-red-400 ring-1 ring-red-500/20">
      <Bell className="h-3.5 w-3.5" />
      <span className="tabular-nums">{count}</span>
    </span>
  )
}
