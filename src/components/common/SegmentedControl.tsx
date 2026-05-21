import clsx from 'clsx'

interface Option<T extends string> {
  id: T
  label: string
  shortLabel?: string
}

interface SegmentedControlProps<T extends string> {
  options: Option<T>[]
  value: T
  onChange: (value: T) => void
  size?: 'sm' | 'md'
  className?: string
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  size = 'md',
  className,
}: SegmentedControlProps<T>) {
  return (
    <div
      className={clsx(
        'inline-flex rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] p-0.5',
        className,
      )}
      role="tablist"
    >
      {options.map((opt) => (
        <button
          key={opt.id}
          type="button"
          role="tab"
          aria-selected={value === opt.id}
          onClick={() => onChange(opt.id)}
          className={clsx(
            'rounded-md font-medium transition-all duration-150',
            size === 'sm' ? 'px-2.5 py-1 text-[11px]' : 'px-3.5 py-1.5 text-xs',
            value === opt.id
              ? 'bg-[var(--color-citi-blue)] text-white shadow-sm'
              : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]',
          )}
        >
          <span className="hidden sm:inline">{opt.label}</span>
          <span className="sm:hidden">{opt.shortLabel ?? opt.label}</span>
        </button>
      ))}
    </div>
  )
}
