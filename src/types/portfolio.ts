/**
 * Portfolio data types
 */

export interface Position {
  id: string
  symbol: string
  name: string
  quantity: number
  avgPrice: number
  currentPrice: number
  value: number
  pnl: number
  pnlPercent: number
  allocation: number
  side: 'long' | 'short'
}

export interface PortfolioSummary {
  totalValue: number
  totalPnl: number
  totalPnlPercent: number
  dayPnl: number
  dayPnlPercent: number
  availableBalance: number
  marginUsed: number
  marginAvailable: number
}

export interface Order {
  id: string
  symbol: string
  side: 'buy' | 'sell'
  type: 'market' | 'limit' | 'stop' | 'stop_limit'
  status: 'pending' | 'open' | 'filled' | 'cancelled' | 'rejected'
  price?: number
  stopPrice?: number
  quantity: number
  filledQuantity: number
  avgFillPrice?: number
  createdAt: string
  updatedAt: string
}

export interface TradeHistory {
  id: string
  orderId: string
  symbol: string
  side: 'buy' | 'sell'
  price: number
  quantity: number
  total: number
  fee: number
  feeCurrency: string
  timestamp: string
}

export interface PortfolioPerformance {
  date: string
  value: number
  pnl: number
  pnlPercent: number
}

export interface AssetAllocation {
  symbol: string
  name: string
  value: number
  allocation: number
  color: string
}