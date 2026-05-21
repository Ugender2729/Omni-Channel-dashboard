import { memo, type ReactNode } from 'react'
import clsx from 'clsx'

interface ChartFrameProps {
  height: number
  children: ReactNode
  className?: string
}

/** Ensures Recharts ResponsiveContainer always has a measurable parent box */
export const ChartFrame = memo(function ChartFrame({ height, children, className }: ChartFrameProps) {
  return (
    <div
      className={clsx('w-full shrink-0', className)}
      style={{ height, minHeight: height }}
      role="img"
      aria-hidden
    >
      {children}
    </div>
  )
})
