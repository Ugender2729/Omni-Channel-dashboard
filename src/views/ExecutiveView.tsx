import { useMemo } from 'react'
import { useExecutiveData } from '../store/selectors'
import { useDataStream } from '../hooks/useDataStream'
import { generateHistoricalPoints } from '../data/generators'
import { KpiCard } from '../components/widgets/KpiCard'
import { Panel } from '../components/common/Panel'
import { PageHeader } from '../components/common/PageHeader'
import { StreamChart } from '../components/charts/StreamChart'
import { TrendChart } from '../components/charts/TrendChart'
import { RegionChart } from '../components/charts/RegionChart'
import { AlertFeed } from '../components/widgets/AlertFeed'
import { CHART_COLORS } from '../components/charts/chartTheme'

const REGION_COLORS = [CHART_COLORS.tertiary, CHART_COLORS.primary, CHART_COLORS.success, CHART_COLORS.warning]

export function ExecutiveView() {
  const { kpis, regions, alerts, streamPaused, timeMode, acknowledgeAlert } = useExecutiveData()
  const streamData = useDataStream(52000, streamPaused)

  const trendSeries = useMemo(
    () => [
      { name: 'Volume', data: generateHistoricalPoints(30, 1.5e9), color: CHART_COLORS.tertiary },
      { name: 'Transactions', data: generateHistoricalPoints(30, 45e6), color: CHART_COLORS.secondary },
    ],
    [],
  )

  return (
    <div className="space-y-5 sm:space-y-6">
      <PageHeader
        title="Executive Overview"
        description="Strategic KPIs and enterprise-wide performance indicators"
      />

      <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 sm:gap-4 lg:grid-cols-3 2xl:grid-cols-6">
        {kpis.map((k) => (
          <KpiCard key={k.id} metric={k} />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3 xl:gap-5">
        <Panel
          title="Transaction Throughput"
          subtitle="Live stream · 60-second rolling window"
          className="xl:col-span-2"
          noPadding
        >
          <div className="px-2 pb-2 pt-1 sm:px-4 sm:pb-4">
            {timeMode === 'realtime' ? (
              <StreamChart data={streamData} label="Txn/min" color={CHART_COLORS.secondary} height={240} />
            ) : (
              <TrendChart series={trendSeries} height={240} />
            )}
          </div>
        </Panel>

        <Panel title="Regional Distribution" subtitle="Share of global transaction volume">
          <RegionChart data={regions} height={220} />
          <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[var(--color-border-subtle)] pt-4">
            {regions.map((r, i) => (
              <div key={r.region} className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-sm"
                  style={{ background: REGION_COLORS[i % REGION_COLORS.length] }}
                />
                <div className="min-w-0">
                  <p className="truncate text-xs text-[var(--color-text-muted)]">{r.region}</p>
                  <p className="font-mono text-sm font-semibold tabular-nums text-[var(--color-text-primary)]">
                    {r.share.toFixed(1)}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
        <Panel title="30-Day Enterprise Trends" subtitle="Volume vs transaction count">
          <TrendChart series={trendSeries} height={220} />
        </Panel>
        <Panel title="Priority Alerts" subtitle="Select an alert to acknowledge">
          <AlertFeed alerts={alerts} onAcknowledge={acknowledgeAlert} />
        </Panel>
      </div>
    </div>
  )
}
