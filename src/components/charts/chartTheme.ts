export const CHART_COLORS = {
  primary: '#0088cc',
  secondary: '#00a3e0',
  tertiary: '#004b8d',
  success: '#059669',
  warning: '#d97706',
  danger: '#dc2626',
  muted: '#475569',
  grid: '#1e2d47',
  tooltip: {
    bg: '#131c2e',
    border: '#243352',
    text: '#f1f5f9',
    label: '#94a3b8',
  },
}

export const axisTick = { fill: '#64748b', fontSize: 11, fontFamily: 'Inter, sans-serif' }
export const tooltipStyle = {
  backgroundColor: CHART_COLORS.tooltip.bg,
  border: `1px solid ${CHART_COLORS.tooltip.border}`,
  borderRadius: 8,
  fontSize: 12,
  boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
}
