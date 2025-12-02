/**
 * Market data types
 */

export interface CandlestickData {
  time: number | string
  open: number
  high: number
  low: number
  close: number
  volume?: number
}

export interface TickerData {
  symbol: string
  name: string
  price: number
  change24h: number
  changePercent24h: number
  high24h: number
  low24h: number
  volume24h: number
  marketCap?: number
  lastUpdated: string
}

export interface OrderBookEntry {
  price: number
  quantity: number
  total: number
}

export interface OrderBook {
  symbol: string
  bids: OrderBookEntry[]
  asks: OrderBookEntry[]
  lastUpdated: string
}

export interface Trade {
  id: string
  symbol: string
  side: 'buy' | 'sell'
  price: number
  quantity: number
  total: number
  timestamp: string
  maker: boolean
}

export interface MarketStats {
  symbol: string
  openPrice: number
  highPrice: number
  lowPrice: number
  closePrice: number
  volume: number
  quoteVolume: number
  priceChange: number
  priceChangePercent: number
  trades: number
}

export type TimeFrame = '1' | '5' | '15' | '60' | '240' | 'D' | 'W'

export interface ChartConfig {
  symbol: string
  timeframe: TimeFrame
  showVolume: boolean
  showGrid: boolean
  showCrosshair: boolean
}