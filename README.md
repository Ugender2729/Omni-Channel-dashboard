# Citi Omni-Channel Command Center

Next-generation omni-channel operations dashboard for real-time enterprise monitoring. Built for command center wall displays, desktop workstations, and tablet devices with role-based views for executives, analysts, and operations teams.

## Features

- **Real-time analytics** — Live streaming charts with ring-buffered data (60-point window, 1s ticks)
- **Interval analytics** — 6-hour bucket bar charts for transactions, volume, and success rate
- **Historical trends** — Multi-series line charts for 30–48 hour enterprise trends
- **Role-based views**
  - *Executive* — Strategic KPIs, regional distribution, priority alerts
  - *Analyst* — Deep-dive analytics with time-mode switching and cross-channel comparison
  - *Operations* — Channel health matrix, incident queue, error rate stream
- **Display modes** — Desktop, tablet (bottom nav), and wall display (auto-rotating panels)
- **Performance** — Bounded memory via circular buffers, memoized chart components, disabled Recharts animations for streaming

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

```bash
npm run build    # production build
npm run preview  # preview production build
```

## Architecture

```
src/
├── components/
│   ├── charts/     # StreamChart, TrendChart, IntervalChart, RegionChart
│   ├── layout/     # Header, Sidebar, Ticker
│   └── widgets/    # KpiCard, AlertFeed, ChannelGrid
├── data/           # Mock generators & tick simulation
├── hooks/          # useDataStream, useWallRotation
├── lib/            # RingBuffer, formatters
├── store/          # Zustand global state
├── types/          # Shared TypeScript types
└── views/          # Executive, Analyst, Operations, Wall
```

## Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- Recharts (visualizations)
- Zustand (state)
- Lucide React (icons)

## Demo Controls

| Control | Action |
|---------|--------|
| Role View (sidebar) | Switch Executive / Analyst / Operations layout |
| Display Mode | Desktop, Tablet, or Wall Display |
| Time Mode (header) | Real-Time, Interval, or Historical data views |
| Pause / Resume | Halt or resume the live data stream |
| Alert items | Click to acknowledge |

> **Note:** This project uses simulated data for demonstration. Connect to your enterprise data plane by replacing `src/data/generators.ts` and wiring `tick()` to your WebSocket or SSE feed.
