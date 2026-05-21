import clsx from 'clsx'
import type { ChannelStatus } from '../../types'

const statusStyles: Record<ChannelStatus, string> = {
  healthy: 'bg-emerald-500/10 text-emerald-400 ring-emerald-500/25',
  degraded: 'bg-amber-500/10 text-amber-400 ring-amber-500/25',
  critical: 'bg-red-500/10 text-red-400 ring-red-500/25',
  offline: 'bg-slate-500/10 text-slate-400 ring-slate-500/20',
}

const statusDot: Record<ChannelStatus, string> = {
  healthy: 'bg-emerald-400',
  degraded: 'bg-amber-400',
  critical: 'bg-red-400',
  offline: 'bg-slate-500',
}

export function StatusBadge({ status }: { status: ChannelStatus }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ring-1 ring-inset',
        statusStyles[status],
      )}
    >
      <span
        className={clsx(
          'h-1.5 w-1.5 rounded-full',
          statusDot[status],
          status === 'healthy' && 'live-pulse',
        )}
      />
      {status}
    </span>
  )
}

export function SeverityBadge({ severity }: { severity: 'info' | 'warning' | 'critical' }) {
  const styles = {
    info: 'bg-sky-500/10 text-sky-400 ring-sky-500/20',
    warning: 'bg-amber-500/10 text-amber-400 ring-amber-500/20',
    critical: 'bg-red-500/10 text-red-400 ring-red-500/20',
  }
  return (
    <span
      className={clsx(
        'rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ring-1 ring-inset',
        styles[severity],
      )}
    >
      {severity}
    </span>
  )
}
