import { memo } from 'react'
import { TrendingDown, TrendingUp, Minus } from 'lucide-react'
import clsx from 'clsx'
import type { KpiMetric } from '../../types'
import { formatChange, formatKpi } from '../../lib/format'

interface KpiCardProps {
  metric: KpiMetric
  large?: boolean
}

export const KpiCard = memo(function KpiCard({ metric, large }: KpiCardProps) {
  const TrendIcon = metric.trend === 'up' ? TrendingUp : metric.trend === 'down' ? TrendingDown : Minus
  const changePositive = metric.change >= 0
  const isGoodTrend =
    (metric.id === 'err' || metric.id === 'lat') ? !changePositive : changePositive

  return (
    <div
      className={clsx(
        'card-elevated group relative overflow-hidden rounded-xl transition-all duration-200',
        large ? 'p-6' : 'p-4 sm:p-5',
      )}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-citi-accent)]/40 to-transparent" />
      <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--color-text-muted)]">
        {metric.label}
      </p>
      <p
        className={clsx(
          'wall-kpi-value mt-2 font-mono font-semibold tracking-tight text-[var(--color-text-primary)]',
          large ? 'text-3xl sm:text-4xl' : 'text-xl sm:text-2xl',
        )}
      >
        {formatKpi(metric)}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1">
        <span
          className={clsx(
            'inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-xs font-semibold',
            metric.trend === 'flat'
              ? 'bg-slate-500/10 text-slate-400'
              : isGoodTrend
                ? 'bg-emerald-500/10 text-emerald-400'
                : 'bg-red-500/10 text-red-400',
          )}
        >
          <TrendIcon className="h-3 w-3" />
          {formatChange(metric.change)}
        </span>
        <span className="text-[11px] text-[var(--color-text-muted)]">vs prior period</span>
      </div>
    </div>
  )
})
