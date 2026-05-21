import { useOperationsData } from '../store/selectors'
import { useDataStream } from '../hooks/useDataStream'
import { Panel } from '../components/common/Panel'
import { PageHeader } from '../components/common/PageHeader'
import { ChannelGrid } from '../components/widgets/ChannelGrid'
import { AlertFeed } from '../components/widgets/AlertFeed'
import { StreamChart } from '../components/charts/StreamChart'
import { KpiCard } from '../components/widgets/KpiCard'
import { StatusBadge } from '../components/common/Badge'
import { CHART_COLORS } from '../components/charts/chartTheme'

export function OperationsView() {
  const { channels, alerts, kpis, streamPaused, acknowledgeAlert } = useOperationsData()
  const errorStream = useDataStream(0.4, streamPaused)

  const criticalCount = channels.filter((c) => c.status === 'critical').length
  const degradedCount = channels.filter((c) => c.status === 'degraded').length
  const healthyCount = channels.filter((c) => c.status === 'healthy').length
  const offlineCount = channels.filter((c) => c.status === 'offline').length
  const opsKpis = kpis.filter((k) => ['sla', 'lat', 'err', 'txn'].includes(k.id))

  return (
    <div className="space-y-5 sm:space-y-6">
      <PageHeader
        title="Operations Center"
        description="Real-time channel health, incident management, and anomaly detection"
      />

      <div className="grid grid-cols-2 gap-3 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-2)]/50 p-4 sm:grid-cols-4 sm:gap-4 sm:p-5">
        {[
          { status: 'healthy' as const, count: healthyCount, label: 'Healthy' },
          { status: 'degraded' as const, count: degradedCount, label: 'Degraded' },
          { status: 'critical' as const, count: criticalCount, label: 'Critical' },
          { status: 'offline' as const, count: offlineCount, label: 'Offline' },
        ].map((item) => (
          <div key={item.status} className="flex flex-col items-center gap-2 text-center sm:flex-row sm:text-left">
            <StatusBadge status={item.status} />
            <div>
              <p className="font-mono text-2xl font-bold tabular-nums text-[var(--color-text-primary)] sm:text-xl">
                {item.count}
              </p>
              <p className="text-[11px] text-[var(--color-text-muted)]">{item.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        {opsKpis.map((k) => (
          <KpiCard key={k.id} metric={k} />
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-5 xl:gap-5">
        <Panel
          title="Omni-Channel Health Matrix"
          subtitle="All channels · live throughput, latency, and error metrics"
          className="xl:col-span-3"
        >
          <ChannelGrid channels={channels} />
        </Panel>

        <Panel
          title="Incident Queue"
          subtitle="Unacknowledged alerts · click to resolve"
          className="xl:col-span-2"
        >
          <AlertFeed alerts={alerts} onAcknowledge={acknowledgeAlert} />
        </Panel>
      </div>

      <Panel title="Error Rate Stream" subtitle="Real-time anomaly detection feed">
        <StreamChart data={errorStream} label="Error %" color={CHART_COLORS.danger} height={180} />
      </Panel>
    </div>
  )
}
