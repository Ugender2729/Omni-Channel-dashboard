import clsx from 'clsx'
import type { ReactNode } from 'react'

interface PanelProps {
  title: string
  subtitle?: string
  action?: ReactNode
  children: ReactNode
  className?: string
  compact?: boolean
  noPadding?: boolean
}

export function Panel({ title, subtitle, action, children, className, compact, noPadding }: PanelProps) {
  return (
    <section
      className={clsx(
        'panel-accent card-elevated flex flex-col overflow-hidden rounded-xl',
        className,
      )}
    >
      <header
        className={clsx(
          'flex shrink-0 items-start justify-between gap-3 border-b border-[var(--color-border-subtle)] bg-[var(--color-surface-2)]/50',
          compact ? 'px-4 py-3' : 'px-5 py-4',
        )}
      >
        <div className="min-w-0 pl-1">
          <h3 className="truncate text-sm font-semibold tracking-tight text-[var(--color-text-primary)]">
            {title}
          </h3>
          {subtitle && (
            <p className="mt-0.5 truncate text-xs text-[var(--color-text-muted)]">{subtitle}</p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </header>
      <div className={clsx('shrink-0', noPadding ? '' : compact ? 'p-4' : 'p-5')}>
        {children}
      </div>
    </section>
  )
}
