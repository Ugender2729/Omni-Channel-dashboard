import { memo, useMemo } from 'react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { DataPoint } from '../../types'
import { formatTimestamp } from '../../lib/format'
import { axisTick, CHART_COLORS, tooltipStyle } from './chartTheme'
import { ChartFrame } from './ChartFrame'

interface StreamChartProps {
  data: DataPoint[]
  color?: string
  label?: string
  height?: number
}

export const StreamChart = memo(function StreamChart({
  data,
  color = CHART_COLORS.secondary,
  label = 'Value',
  height = 220,
}: StreamChartProps) {
  const chartData = useMemo(
    () => data.map((d) => ({ ...d, time: formatTimestamp(d.timestamp, true) })),
    [data],
  )

  return (
    <ChartFrame height={height}>
      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={chartData} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
          <defs>
            <linearGradient id="streamGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.25} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
          <XAxis
            dataKey="time"
            tick={axisTick}
            tickLine={false}
            axisLine={false}
            interval="preserveStartEnd"
            minTickGap={48}
          />
          <YAxis
            tick={axisTick}
            tickLine={false}
            axisLine={false}
            width={44}
            tickFormatter={(v) => (v >= 1000 ? `${(v / 1000).toFixed(0)}k` : String(v))}
          />
          <Tooltip
            contentStyle={tooltipStyle}
            labelStyle={{ color: CHART_COLORS.tooltip.label }}
            formatter={(value) => [
              typeof value === 'number' ? value.toLocaleString() : value,
              label,
            ]}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={2}
            fill="url(#streamGrad)"
            isAnimationActive={false}
            dot={false}
            activeDot={{ r: 4, fill: color, stroke: CHART_COLORS.grid, strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartFrame>
  )
})
