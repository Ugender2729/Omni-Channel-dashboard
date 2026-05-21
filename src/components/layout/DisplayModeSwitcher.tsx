import { Monitor, Tablet, Tv } from 'lucide-react'
import clsx from 'clsx'
import type { DisplayMode } from '../../types'

interface DisplayModeSwitcherProps {
  value: DisplayMode
  onChange: (mode: DisplayMode) => void
  compact?: boolean
}

const modes: { id: DisplayMode; label: string; shortLabel: string; icon: typeof Monitor }[] = [
  { id: 'desktop', label: 'Desktop', shortLabel: 'Desktop', icon: Monitor },
  { id: 'tablet', label: 'Tablet', shortLabel: 'Tablet', icon: Tablet },
  { id: 'wall', label: 'Wall Display', shortLabel: 'Wall', icon: Tv },
]

export function DisplayModeSwitcher({ value, onChange, compact }: DisplayModeSwitcherProps) {
  return (
    <div
      className="inline-flex rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-2)] p-0.5"
      role="group"
      aria-label="Display mode"
    >
      {modes.map((m) => {
        const Icon = m.icon
        const active = value === m.id
        return (
          <button
            key={m.id}
            type="button"
            onClick={() => onChange(m.id)}
            title={m.label}
            aria-pressed={active}
            className={clsx(
              'inline-flex items-center gap-1.5 rounded-md font-medium transition-all duration-150',
              compact ? 'px-2 py-1 text-[11px]' : 'px-2.5 py-1.5 text-xs sm:px-3',
              active
                ? 'bg-[var(--color-citi-blue)] text-white shadow-sm'
                : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]',
            )}
          >
            <Icon className={compact ? 'h-3 w-3' : 'h-3.5 w-3.5'} />
            <span className={compact ? 'hidden sm:inline' : 'hidden md:inline'}>{m.shortLabel}</span>
          </button>
        )
      })}
    </div>
  )
}
