/**
 * Application constants
 */

// App metadata
export const APP_NAME = 'MarvelQuant'
export const APP_DESCRIPTION = 'Quantitative Trading Platform'
export const APP_VERSION = '0.1.0'

// Navigation items
export const NAV_ITEMS = [
  { name: 'Dashboard', href: '/', icon: 'LayoutDashboard' },
  { name: 'Portfolio', href: '/portfolio', icon: 'Wallet' },
  { name: 'Trading', href: '/trading', icon: 'TrendingUp' },
  { name: 'Analytics', href: '/analytics', icon: 'BarChart3' },
  { name: 'Settings', href: '/settings', icon: 'Settings' },
] as const

// Chart timeframes
export const TIMEFRAMES = [
  { label: '1m', value: '1' },
  { label: '5m', value: '5' },
  { label: '15m', value: '15' },
  { label: '1H', value: '60' },
  { label: '4H', value: '240' },
  { label: '1D', value: 'D' },
  { label: '1W', value: 'W' },
] as const

// Default chart colors
export const CHART_COLORS = {
  bullish: '#22c55e',
  bearish: '#ef4444',
  volume: '#3b82f6',
  grid: '#1f1f2e',
  crosshair: '#6366f1',
  text: '#a0a0b0',
  background: '#12121a',
} as const

// Table page sizes
export const PAGE_SIZES = [10, 25, 50, 100] as const

// API endpoints (placeholder for future use)
export const API_ENDPOINTS = {
  market: '/api/market',
  portfolio: '/api/portfolio',
  trades: '/api/trades',
  orders: '/api/orders',
} as const

// Local storage keys
export const STORAGE_KEYS = {
  theme: 'marvelquant-theme',
  watchlist: 'marvelquant-watchlist',
  chartSettings: 'marvelquant-chart-settings',
  tableSettings: 'marvelquant-table-settings',
} as const

// Animation durations (ms)
export const ANIMATION = {
  fast: 150,
  normal: 250,
  slow: 350,
} as const

// Breakpoints (matching Tailwind defaults)
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const

// Z-index layers
export const Z_INDEX = {
  dropdown: 50,
  sticky: 100,
  modal: 200,
  tooltip: 300,
  toast: 400,
} as const