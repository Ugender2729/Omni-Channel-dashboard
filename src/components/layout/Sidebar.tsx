import {
  BarChart3,
  Building2,
  LayoutGrid,
  Monitor,
  Settings,
  Shield,
  Tablet,
  Tv,
  X,
} from 'lucide-react'
import clsx from 'clsx'
import type { DisplayMode, UserRole } from '../../types'

interface SidebarProps {
  role: UserRole
  displayMode: DisplayMode
  onRoleChange: (role: UserRole) => void
  onDisplayModeChange: (mode: DisplayMode) => void
  mobileOpen?: boolean
  onClose?: () => void
  /** When true, sidebar is always a drawer (never static inline) */
  forceDrawer?: boolean
}

const roles: { id: UserRole; label: string; icon: typeof Building2; desc: string }[] = [
  { id: 'executive', label: 'Executive', icon: Building2, desc: 'Strategic KPIs & risk' },
  { id: 'analyst', label: 'Analyst', icon: BarChart3, desc: 'Analytics & trends' },
  { id: 'operations', label: 'Operations', icon: Shield, desc: 'Channel health & incidents' },
]

const displays: { id: DisplayMode; label: string; icon: typeof Monitor }[] = [
  { id: 'desktop', label: 'Desktop', icon: Monitor },
  { id: 'tablet', label: 'Tablet', icon: Tablet },
  { id: 'wall', label: 'Wall Display', icon: Tv },
]

export function Sidebar({
  role,
  displayMode,
  onRoleChange,
  onDisplayModeChange,
  mobileOpen,
  onClose,
  forceDrawer = false,
}: SidebarProps) {
  const handleRole = (r: UserRole) => {
    onRoleChange(r)
    onClose?.()
  }

  const handleDisplay = (d: DisplayMode) => {
    onDisplayModeChange(d)
    onClose?.()
  }

  const content = (
    <div className="flex h-full flex-col">
      {(forceDrawer || onClose) && (
        <div className={clsx('flex items-center justify-between border-b border-[var(--color-border-subtle)] px-4 py-3', !forceDrawer && 'lg:hidden')}>
          <span className="text-sm font-semibold text-[var(--color-text-primary)]">Navigation</span>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--color-text-muted)] hover:bg-[var(--color-surface-3)]"
              aria-label="Close navigation"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      )}

      <div className="flex-1 overflow-y-auto p-4">
        <div className="mb-6">
          <p className="mb-2.5 px-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
            Role View
          </p>
          <nav className="flex flex-col gap-1">
            {roles.map((r) => {
              const Icon = r.icon
              const active = role === r.id
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => handleRole(r.id)}
                  className={clsx(
                    'flex items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-all duration-150',
                    active
                      ? 'bg-[var(--color-citi-blue)]/15 text-[var(--color-citi-accent)] ring-1 ring-[var(--color-citi-blue)]/30'
                      : 'text-[var(--color-text-muted)] hover:bg-[var(--color-surface-3)] hover:text-[var(--color-text-secondary)]',
                  )}
                >
                  <Icon className={clsx('mt-0.5 h-4 w-4 shrink-0', active && 'text-[var(--color-citi-accent)]')} />
                  <div>
                    <p className="text-sm font-medium">{r.label}</p>
                    <p className="mt-0.5 text-[11px] leading-snug opacity-80">{r.desc}</p>
                  </div>
                </button>
              )
            })}
          </nav>
        </div>

        <div className="mb-6">
          <p className="mb-2.5 px-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
            Display Mode
          </p>
          <nav className="flex flex-col gap-1">
            {displays.map((d) => {
              const Icon = d.icon
              const active = displayMode === d.id
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => handleDisplay(d.id)}
                  className={clsx(
                    'flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-150',
                    active
                      ? 'bg-[var(--color-surface-elevated)] text-[var(--color-text-primary)] ring-1 ring-[var(--color-border)]'
                      : 'text-[var(--color-text-muted)] hover:bg-[var(--color-surface-3)]',
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {d.label}
                </button>
              )
            })}
          </nav>
        </div>
      </div>

      <div className="space-y-1 border-t border-[var(--color-border-subtle)] p-4">
        <button
          type="button"
          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-surface-3)] hover:text-[var(--color-text-secondary)]"
        >
          <LayoutGrid className="h-4 w-4" />
          Layout Templates
        </button>
        <button
          type="button"
          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-surface-3)] hover:text-[var(--color-text-secondary)]"
        >
          <Settings className="h-4 w-4" />
          Settings
        </button>
      </div>
    </div>
  )

  return (
    <>
      {mobileOpen && onClose && (
        <div
          className={clsx(
            'overlay-enter fixed inset-0 z-50 bg-black/60 backdrop-blur-sm',
            !forceDrawer && 'lg:hidden',
          )}
          onClick={onClose}
          aria-hidden
        />
      )}

      <aside
        className={clsx(
          'flex w-72 flex-col border-r border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] transition-transform duration-200',
          forceDrawer
            ? clsx(
                'fixed inset-y-0 left-0 z-50 shadow-2xl',
                mobileOpen ? 'drawer-enter translate-x-0' : '-translate-x-full pointer-events-none',
              )
            : clsx(
                'fixed inset-y-0 left-0 z-50 shadow-2xl lg:static lg:z-auto lg:w-60 lg:shrink-0 lg:shadow-none',
                mobileOpen ? 'drawer-enter translate-x-0' : '-translate-x-full lg:translate-x-0',
              ),
        )}
      >
        {content}
      </aside>
    </>
  )
}
