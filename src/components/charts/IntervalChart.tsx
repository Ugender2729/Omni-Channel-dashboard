import { memo } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { IntervalBucket } from '../../types'
import { axisTick, CHART_COLORS, tooltipStyle } from './chartTheme'
import { ChartFrame } from './ChartFrame'

interface IntervalChartProps {
  data: IntervalBucket[]
  dataKey?: 'transactions' | 'volume' | 'successRate'
  height?: number
}

export const IntervalChart = memo(function IntervalChart({
  data,
  dataKey = 'transactions',
  height = 200,
}: IntervalChartProps) {
  const color =
    dataKey === 'successRate'
      ? CHART_COLORS.success
      : dataKey === 'volume'
        ? CHART_COLORS.tertiary
        : CHART_COLORS.primary

  return (
    <ChartFrame height={height}>
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={data} margin={{ top: 8, right: 4, left: -8, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
          <XAxis dataKey="period" tick={axisTick} tickLine={false} axisLine={false} />
          <YAxis
            tick={axisTick}
            tickLine={false}
            axisLine={false}
            width={48}
            tickFormatter={(v) =>
              dataKey === 'successRate'
                ? `${v}%`
                : v >= 1e6
                  ? `${(v / 1e6).toFixed(1)}M`
                  : `${(v / 1e3).toFixed(0)}k`
            }
          />
          <Tooltip
            contentStyle={tooltipStyle}
            formatter={(value) => {
              if (typeof value !== 'number') return [value, dataKey]
              if (dataKey === 'successRate') return [`${value.toFixed(2)}%`, 'Success Rate']
              if (dataKey === 'volume') return [`$${(value / 1e6).toFixed(1)}M`, 'Volume']
              return [value.toLocaleString(), 'Transactions']
            }}
          />
          <Bar dataKey={dataKey} fill={color} radius={[4, 4, 0, 0]} isAnimationActive={false} maxBarSize={48} />
        </BarChart>
      </ResponsiveContainer>
    </ChartFrame>
  )
})
