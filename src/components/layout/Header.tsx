import { Activity, Menu, Pause, Play, Radio } from 'lucide-react'
import clsx from 'clsx'
import type { DisplayMode, TimeMode } from '../../types'
import { SegmentedControl } from '../common/SegmentedControl'
import { AlertCount } from '../widgets/AlertFeed'
import { DisplayModeSwitcher } from './DisplayModeSwitcher'

interface HeaderProps {
  displayMode: DisplayMode
  timeMode: TimeMode
  streamPaused: boolean
  alertCount: number
  lastTick: number
  onTimeModeChange: (mode: TimeMode) => void
  onDisplayModeChange: (mode: DisplayMode) => void
  onStreamToggle: () => void
  onMenuOpen?: () => void
  showMenuButton?: boolean
}

const timeModes = [
  { id: 'realtime' as const, label: 'Real-Time', shortLabel: 'Live' },
  { id: 'interval' as const, label: 'Interval', shortLabel: 'Interval' },
  { id: 'historical' as const, label: 'Historical', shortLabel: 'Trend' },
]

export function Header({
  displayMode,
  timeMode,
  streamPaused,
  alertCount,
  lastTick,
  onTimeModeChange,
  onDisplayModeChange,
  onStreamToggle,
  onMenuOpen,
  showMenuButton,
}: HeaderProps) {
  const isWall = displayMode === 'wall'

  return (
    <header
      className={clsx(
        'sticky top-0 z-40 shrink-0 border-b border-[var(--color-border-subtle)] bg-[var(--color-surface-1)]/95 backdrop-blur-md',
        isWall ? 'px-4 py-3 sm:px-6' : 'px-4 py-3 sm:px-5 lg:px-6',
      )}
    >
      <div className="flex flex-col gap-3">
        <div className="flex min-w-0 items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            {showMenuButton && onMenuOpen && (
              <button
                type="button"
                onClick={onMenuOpen}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-3)]"
                aria-label="Open navigation"
              >
                <Menu className="h-5 w-5" />
              </button>
            )}

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[var(--color-citi-navy)] to-[var(--color-citi-blue)] shadow-lg shadow-[var(--color-citi-blue)]/20 sm:h-10 sm:w-10">
              <Activity className="h-4 w-4 text-[var(--color-citi-accent)] sm:h-5 sm:w-5" />
            </div>
            <div className="min-w-0">
              <h1
                className={clsx(
                  'truncate font-semibold tracking-tight text-[var(--color-text-primary)]',
                  isWall ? 'text-base sm:text-lg' : 'text-sm sm:text-base lg:text-lg',
                )}
              >
                Omni-Channel Command Center
              </h1>
              <p className="hidden truncate text-[11px] text-[var(--color-text-muted)] sm:block">
                {isWall ? 'Wall Display Mode' : 'Enterprise Operations · Real-Time Monitoring'}
              </p>
            </div>

            {!streamPaused && (
              <span className="hidden items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-400 ring-1 ring-emerald-500/20 md:inline-flex">
                <Radio className="h-3 w-3 live-pulse" />
                Live
              </span>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {alertCount > 0 && <AlertCount count={alertCount} />}
            <button
              type="button"
              onClick={onStreamToggle}
              className={clsx(
                'flex items-center justify-center rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-2)] text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-border)] hover:text-[var(--color-text-primary)]',
                isWall ? 'h-9 w-9' : 'h-9 gap-1.5 px-3 text-xs font-medium',
              )}
              title={streamPaused ? 'Resume stream' : 'Pause stream'}
            >
              {streamPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              {!isWall && <span className="hidden lg:inline">{streamPaused ? 'Resume' : 'Pause'}</span>}
            </button>
            {!isWall && (
              <time
                className="hidden font-mono text-[10px] tabular-nums text-[var(--color-text-muted)] xl:block"
                dateTime={new Date(lastTick).toISOString()}
              >
                {new Date(lastTick).toLocaleTimeString('en-US', {
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit',
                })}
              </time>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <DisplayModeSwitcher value={displayMode} onChange={onDisplayModeChange} />

          {!isWall && (
            <SegmentedControl
              options={timeModes}
              value={timeMode}
              onChange={onTimeModeChange}
              size="sm"
              className="shrink-0"
            />
          )}
        </div>
      </div>
    </header>
  )
}
