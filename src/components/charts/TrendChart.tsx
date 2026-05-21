import { memo, useMemo } from 'react'
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { format } from 'date-fns'
import type { DataPoint } from '../../types'
import { axisTick, CHART_COLORS, tooltipStyle } from './chartTheme'
import { ChartFrame } from './ChartFrame'

interface TrendChartProps {
  series: { name: string; data: DataPoint[]; color: string }[]
  height?: number
}

export const TrendChart = memo(function TrendChart({ series, height = 220 }: TrendChartProps) {
  const chartData = useMemo(() => {
    const len = Math.max(...series.map((s) => s.data.length))
    return Array.from({ length: len }, (_, i) => {
      const point: Record<string, string | number> = {}
      series.forEach((s) => {
        const d = s.data[i]
        if (d) {
          if (!point.date) point.date = format(d.timestamp, 'MMM d')
          point[s.name] = d.value
        }
      })
      return point
    })
  }, [series])

  return (
    <ChartFrame height={height}>
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={chartData} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
          <XAxis dataKey="date" tick={axisTick} tickLine={false} axisLine={false} />
          <YAxis
            tick={axisTick}
            tickLine={false}
            axisLine={false}
            width={48}
            tickFormatter={(v) =>
              v >= 1e6 ? `${(v / 1e6).toFixed(1)}M` : v >= 1e3 ? `${(v / 1e3).toFixed(0)}k` : v
            }
          />
          <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: CHART_COLORS.tooltip.label }} />
          <Legend
            wrapperStyle={{ fontSize: 11, color: CHART_COLORS.tooltip.label, paddingTop: 8 }}
            iconType="circle"
            iconSize={8}
          />
          {series.map((s) => (
            <Line
              key={s.name}
              type="monotone"
              dataKey={s.name}
              stroke={s.color}
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
              activeDot={{ r: 4, stroke: CHART_COLORS.grid, strokeWidth: 2 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </ChartFrame>
  )
})
