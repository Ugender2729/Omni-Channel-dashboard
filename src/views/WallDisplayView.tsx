import { useMemo } from 'react'
import clsx from 'clsx'
import { useWallData } from '../store/selectors'
import { useDataStream, useWallRotation } from '../hooks/useDataStream'
import { generateHistoricalPoints } from '../data/generators'
import { KpiCard } from '../components/widgets/KpiCard'
import { Panel } from '../components/common/Panel'
import { StreamChart } from '../components/charts/StreamChart'
import { TrendChart } from '../components/charts/TrendChart'
import { ChannelGrid } from '../components/widgets/ChannelGrid'
import { RegionChart } from '../components/charts/RegionChart'
import { AlertFeed } from '../components/widgets/AlertFeed'
import { CHART_COLORS } from '../components/charts/chartTheme'

export function WallDisplayView() {
  const { kpis, channels, regions, alerts, streamPaused, acknowledgeAlert } = useWallData()
  const streamData = useDataStream(55000, streamPaused)
  const activePanel = useWallRotation(3, 15000, true)

  const trendSeries = useMemo(
    () => [
      { name: 'Volume', data: generateHistoricalPoints(24, 1.8e9), color: CHART_COLORS.tertiary },
      { name: 'Transactions', data: generateHistoricalPoints(24, 50e6), color: CHART_COLORS.secondary },
    ],
    [],
  )

  const topKpis = kpis.slice(0, 4)
  const criticalAlerts = alerts.filter((a) => !a.acknowledged && a.severity === 'critical').length

  return (
    <div className="flex min-h-full flex-col gap-5 p-4 sm:gap-6 sm:p-6 xl:p-8">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {topKpis.map((k) => (
          <KpiCard key={k.id} metric={k} large />
        ))}
      </div>

      <div className="grid gap-4 sm:gap-6 xl:grid-cols-12">
        <div className={clsx('xl:col-span-8', activePanel !== 0 && 'hidden xl:block')}>
          <Panel title="Global Transaction Stream" subtitle="Real-time command center feed" noPadding>
            <div className="p-4">
              <StreamChart data={streamData} height={300} />
            </div>
          </Panel>
        </div>

        <div className={clsx('flex flex-col gap-4 sm:gap-6 xl:col-span-4')}>
          <Panel
            title={activePanel === 1 ? '30-Day Volume Trends' : 'Regional Split'}
            className={clsx(activePanel === 2 && 'hidden xl:block')}
          >
            {activePanel === 1 ? (
              <TrendChart series={trendSeries} height={260} />
            ) : (
              <RegionChart data={regions} height={240} />
            )}
          </Panel>

          <Panel
            title={`Critical Alerts (${criticalAlerts})`}
            className={clsx(activePanel === 0 && 'hidden xl:block')}
          >
            <AlertFeed alerts={alerts} onAcknowledge={acknowledgeAlert} compact />
          </Panel>
        </div>
      </div>

      <Panel title="Channel Operations Matrix" subtitle="Auto-refresh · wall display mode">
        <ChannelGrid channels={channels} compact />
      </Panel>

      <div className="flex justify-center gap-2 pb-2" aria-hidden>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={clsx(
              'h-1.5 rounded-full transition-all duration-300',
              activePanel === i ? 'w-8 bg-[var(--color-citi-accent)]' : 'w-1.5 bg-[var(--color-border)]',
            )}
          />
        ))}
      </div>
    </div>
  )
}
