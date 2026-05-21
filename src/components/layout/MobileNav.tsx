import { BarChart3, Building2, Shield } from 'lucide-react'
import clsx from 'clsx'
import type { UserRole } from '../../types'

interface MobileNavProps {
  role: UserRole
  onRoleChange: (role: UserRole) => void
}

const items: { id: UserRole; label: string; icon: typeof Building2 }[] = [
  { id: 'executive', label: 'Executive', icon: Building2 },
  { id: 'analyst', label: 'Analyst', icon: BarChart3 },
  { id: 'operations', label: 'Operations', icon: Shield },
]

export function MobileNav({ role, onRoleChange }: MobileNavProps) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--color-border-subtle)] bg-[var(--color-surface-1)]/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)] lg:hidden">
      <div className="flex items-stretch justify-around px-1 py-1.5">
        {items.map((item) => {
          const Icon = item.icon
          const active = role === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onRoleChange(item.id)}
              className={clsx(
                'flex flex-1 flex-col items-center gap-0.5 rounded-lg px-2 py-2 transition-colors',
                active
                  ? 'text-[var(--color-citi-accent)]'
                  : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]',
              )}
            >
              <Icon className={clsx('h-5 w-5', active && 'stroke-[2.5]')} />
              <span className="text-[10px] font-semibold">{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
