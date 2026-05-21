import { lazy, Suspense, useEffect, useState } from 'react'
import clsx from 'clsx'
import { useBreakpoint } from './hooks/useBreakpoint'
import {
  useAlertCount,
  useDashboardInit,
  useDashboardTick,
  useLayoutState,
  useTickerData,
} from './store/selectors'
import { useDashboardStore } from './store/dashboardStore'
import { Header } from './components/layout/Header'
import { Sidebar } from './components/layout/Sidebar'
import { MobileNav } from './components/layout/MobileNav'
import { Ticker } from './components/layout/Ticker'

const ExecutiveView = lazy(() =>
  import('./views/ExecutiveView').then((m) => ({ default: m.ExecutiveView })),
)
const AnalystView = lazy(() =>
  import('./views/AnalystView').then((m) => ({ default: m.AnalystView })),
)
const OperationsView = lazy(() =>
  import('./views/OperationsView').then((m) => ({ default: m.OperationsView })),
)
const WallDisplayView = lazy(() =>
  import('./views/WallDisplayView').then((m) => ({ default: m.WallDisplayView })),
)

const TICK_INTERVAL = 2000

function ViewFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--color-citi-accent)] border-t-transparent" />
    </div>
  )
}

function RoleView() {
  const role = useDashboardStore((s) => s.role)
  return (
    <Suspense fallback={<ViewFallback />}>
      {role === 'analyst' && <AnalystView />}
      {role === 'operations' && <OperationsView />}
      {role === 'executive' && <ExecutiveView />}
    </Suspense>
  )
}

export default function App() {
  const {
    role,
    displayMode,
    timeMode,
    streamPaused,
    lastTick,
    setRole,
    setDisplayMode,
    setTimeMode,
    setStreamPaused,
  } = useLayoutState()

  const alertCount = useAlertCount()
  const { alerts, channels } = useTickerData()
  const initialize = useDashboardInit()
  const tick = useDashboardTick()

  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const breakpoint = useBreakpoint()

  useEffect(() => {
    initialize()
  }, [initialize])

  useEffect(() => {
    const id = setInterval(tick, TICK_INTERVAL)
    return () => clearInterval(id)
  }, [tick])

  useEffect(() => {
    if (breakpoint === 'desktop' && displayMode !== 'wall') setMobileNavOpen(false)
  }, [breakpoint, displayMode])

  useEffect(() => {
    document.body.style.overflow = mobileNavOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileNavOpen])

  const isWall = displayMode === 'wall'
  const isTabletLayout = displayMode === 'tablet'
  const showPersistentSidebar = !isWall && breakpoint === 'desktop'
  const showMenuButton = isWall || !showPersistentSidebar
  const showMobileNav = !isWall && breakpoint !== 'desktop'

  const handleDisplayModeChange = (mode: typeof displayMode) => {
    setDisplayMode(mode)
    setMobileNavOpen(false)
  }

  return (
    <div data-display={displayMode} className="app-shell flex min-h-dvh flex-col">
      <Header
        displayMode={displayMode}
        timeMode={timeMode}
        streamPaused={streamPaused}
        alertCount={alertCount}
        lastTick={lastTick}
        onTimeModeChange={setTimeMode}
        onDisplayModeChange={handleDisplayModeChange}
        onStreamToggle={() => setStreamPaused(!streamPaused)}
        onMenuOpen={() => setMobileNavOpen(true)}
        showMenuButton={showMenuButton}
      />

      <Ticker alerts={alerts} channels={channels} />

      <div className="flex min-h-0 flex-1">
        {(showPersistentSidebar || mobileNavOpen || isWall) && (
          <Sidebar
            role={role}
            displayMode={displayMode}
            onRoleChange={setRole}
            onDisplayModeChange={handleDisplayModeChange}
            mobileOpen={showPersistentSidebar ? true : mobileNavOpen}
            onClose={() => setMobileNavOpen(false)}
            forceDrawer={isWall || !showPersistentSidebar}
          />
        )}

        <main
          className={clsx(
            'min-h-0 flex-1 overflow-y-auto overflow-x-hidden',
            isWall ? '' : 'p-4 sm:p-5 lg:p-6 xl:p-8',
            showMobileNav && 'pb-20',
            isTabletLayout && 'mx-auto w-full max-w-4xl',
            !isWall && !isTabletLayout && 'mx-auto w-full max-w-[1600px]',
          )}
        >
          {isWall ? (
            <Suspense fallback={<ViewFallback />}>
              <WallDisplayView />
            </Suspense>
          ) : (
            <RoleView />
          )}
        </main>
      </div>

      {showMobileNav && <MobileNav role={role} onRoleChange={setRole} />}
    </div>
  )
}
