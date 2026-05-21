import { useMemo, useState } from 'react'
import { useAnalystData } from '../store/selectors'
import { useDataStream } from '../hooks/useDataStream'
import { generateHistoricalPoints } from '../data/generators'
import { Panel } from '../components/common/Panel'
import { PageHeader } from '../components/common/PageHeader'
import { SegmentedControl } from '../components/common/SegmentedControl'
import { StreamChart } from '../components/charts/StreamChart'
import { TrendChart } from '../components/charts/TrendChart'
import { IntervalChart } from '../components/charts/IntervalChart'
import { RegionChart } from '../components/charts/RegionChart'
import { CHART_COLORS } from '../components/charts/chartTheme'

type IntervalMetric = 'transactions' | 'volume' | 'successRate'

const metricOptions = [
  { id: 'transactions' as const, label: 'Transactions' },
  { id: 'volume' as const, label: 'Volume' },
  { id: 'successRate' as const, label: 'Success Rate' },
]

export function AnalystView() {
  const { intervalBuckets, regions, streamPaused, timeMode } = useAnalystData()
  const [intervalMetric, setIntervalMetric] = useState<IntervalMetric>('transactions')
  const txnStream = useDataStream(48000, streamPaused)
  const latencyStream = useDataStream(95, streamPaused)

  const historicalTxn = useMemo(() => generateHistoricalPoints(48, 42e6), [])
  const historicalLatency = useMemo(() => generateHistoricalPoints(48, 120), [])
  const historicalErrors = useMemo(() => generateHistoricalPoints(48, 0.35), [])
  const slaTarget = useMemo(
    () => historicalErrors.map((d) => ({ ...d, value: 0.5 })),
    [historicalErrors],
  )

  const timeSubtitle =
    timeMode === 'realtime'
      ? 'Real-time · 1 second resolution'
      : timeMode === 'interval'
        ? '6-hour interval buckets'
        : '48-hour historical trend'

  return (
    <div className="space-y-5 sm:space-y-6">
      <PageHeader
        title="Analytics Workbench"
        description="Deep-dive metrics across channels, intervals, and historical trends"
      />

      <div className="grid gap-4 xl:grid-cols-2 xl:gap-5">
        <Panel
          title="Transaction Analytics"
          subtitle={timeSubtitle}
          action={
            timeMode === 'interval' && (
              <SegmentedControl
                options={metricOptions}
                value={intervalMetric}
                onChange={setIntervalMetric}
                size="sm"
              />
            )
          }
        >
          {timeMode === 'realtime' && (
            <StreamChart data={txnStream} label="Txn/min" height={220} />
          )}
          {timeMode === 'interval' && (
            <IntervalChart data={intervalBuckets} dataKey={intervalMetric} height={220} />
          )}
          {timeMode === 'historical' && (
            <TrendChart
              series={[{ name: 'Transactions', data: historicalTxn, color: CHART_COLORS.secondary }]}
              height={220}
            />
          )}
        </Panel>

        <Panel title="Latency Profile" subtitle="End-to-end response times (milliseconds)">
          {timeMode === 'realtime' ? (
            <StreamChart data={latencyStream} label="Latency" color={CHART_COLORS.warning} height={220} />
          ) : (
            <TrendChart
              series={[{ name: 'Latency', data: historicalLatency, color: CHART_COLORS.warning }]}
              height={220}
            />
          )}
        </Panel>
      </div>

      <div className="grid gap-4 lg:grid-cols-3 lg:gap-5">
        <Panel title="Error Rate Trend" subtitle="Rolling 48-hour window" className="lg:col-span-2">
          <TrendChart
            series={[
              { name: 'Error %', data: historicalErrors, color: CHART_COLORS.danger },
              { name: 'SLA Target', data: slaTarget, color: CHART_COLORS.muted },
            ]}
            height={200}
          />
        </Panel>
        <Panel title="Regional Breakdown" subtitle="Transaction share by region">
          <RegionChart data={regions} height={220} />
        </Panel>
      </div>

      <Panel title="Cross-Channel Comparison" subtitle="Interval analysis · aggregated across all channels">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
              Transactions
            </p>
            <IntervalChart data={intervalBuckets} dataKey="transactions" height={160} />
          </div>
          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
              Volume
            </p>
            <IntervalChart data={intervalBuckets} dataKey="volume" height={160} />
          </div>
          <div className="sm:col-span-2 xl:col-span-1">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
              Success Rate
            </p>
            <IntervalChart data={intervalBuckets} dataKey="successRate" height={160} />
          </div>
        </div>
      </Panel>
    </div>
  )
}
