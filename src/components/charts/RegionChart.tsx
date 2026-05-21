import { memo, useMemo } from 'react'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import type { RegionMetric } from '../../types'
import { CHART_COLORS, tooltipStyle } from './chartTheme'
import { ChartFrame } from './ChartFrame'

const COLORS = [CHART_COLORS.tertiary, CHART_COLORS.primary, CHART_COLORS.success, CHART_COLORS.warning]

interface RegionChartProps {
  data: RegionMetric[]
  height?: number
}

export const RegionChart = memo(function RegionChart({ data, height = 220 }: RegionChartProps) {
  const radii = useMemo(
    () => ({
      inner: Math.max(48, Math.floor(height * 0.38)),
      outer: Math.max(72, Math.floor(height * 0.48)),
    }),
    [height],
  )

  const totalShare = useMemo(
    () => data.reduce((sum, r) => sum + r.share, 0),
    [data],
  )

  if (!data.length) {
    return (
      <ChartFrame height={height}>
        <div className="flex h-full items-center justify-center text-sm text-[var(--color-text-muted)]">
          Loading regional data…
        </div>
      </ChartFrame>
    )
  }

  return (
    <ChartFrame height={height}>
      <div className="relative h-full w-full">
        <ResponsiveContainer width="100%" height={height}>
          <PieChart margin={{ top: 4, right: 4, bottom: 4, left: 4 }}>
            <Pie
              data={data}
              dataKey="share"
              nameKey="region"
              cx="50%"
              cy="50%"
              innerRadius={radii.inner}
              outerRadius={radii.outer}
              paddingAngle={2}
              isAnimationActive={false}
              stroke={CHART_COLORS.grid}
              strokeWidth={2}
            >
              {data.map((entry, i) => (
                <Cell key={entry.region} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={tooltipStyle}
              formatter={(value, _name, item) => {
                const payload = item?.payload as RegionMetric | undefined
                return [
                  `${typeof value === 'number' ? value.toFixed(1) : value}% · ${payload?.transactions.toLocaleString() ?? ''} txn`,
                  payload?.region ?? 'Region',
                ]
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono text-2xl font-bold tabular-nums text-[var(--color-text-primary)]">
            {totalShare.toFixed(0)}%
          </span>
          <span className="text-[10px] font-medium uppercase tracking-wider text-[var(--color-text-muted)]">
            Global
          </span>
        </div>
      </div>
    </ChartFrame>
  )
})
