'use client'

import { TrendingUp, TrendingDown } from 'lucide-react'
import { cn } from '@/lib/cn'
import { formatCurrency, formatPercent } from '@/lib/formatters'

interface TickerItem {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
}

// Mock data
const mockTickers: TickerItem[] = [
  { symbol: 'BTC', name: 'Bitcoin', price: 42350.00, change: 1250.50, changePercent: 3.04 },
  { symbol: 'ETH', name: 'Ethereum', price: 2245.80, change: -45.20, changePercent: -1.97 },
  { symbol: 'SOL', name: 'Solana', price: 98.45, change: 5.30, changePercent: 5.69 },
  { symbol: 'BNB', name: 'BNB', price: 312.50, change: 8.75, changePercent: 2.88 },
  { symbol: 'XRP', name: 'Ripple', price: 0.62, change: -0.02, changePercent: -3.13 },
  { symbol: 'ADA', name: 'Cardano', price: 0.58, change: 0.03, changePercent: 5.45 },
]

interface PriceTickerRowProps {
  tickers?: TickerItem[]
  className?: string
}

export function PriceTickerRow({ tickers = mockTickers, className }: PriceTickerRowProps) {
  return (
    <div className={cn('flex gap-4 overflow-x-auto hide-scrollbar', className)}>
      {tickers.map((ticker) => {
        const isPositive = ticker.change >= 0

        return (
          <div
            key={ticker.symbol}
            className={cn(
              'flex-shrink-0 px-4 py-3 bg-bg-secondary rounded-lg border border-border-primary',
              'hover:bg-bg-hover transition-colors cursor-pointer min-w-[180px]'
            )}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-text-primary">{ticker.symbol}</span>
              {isPositive ? (
                <TrendingUp className="w-4 h-4 text-success" />
              ) : (
                <TrendingDown className="w-4 h-4 text-danger" />
              )}
            </div>
            <div className="font-mono text-lg text-text-primary">
              {formatCurrency(ticker.price)}
            </div>
            <div
              className={cn(
                'text-sm font-mono',
                isPositive ? 'text-success' : 'text-danger'
              )}
            >
              {isPositive ? '+' : ''}{formatCurrency(ticker.change)} ({formatPercent(ticker.changePercent)})
            </div>
          </div>
        )
      })}
    </div>
  )
}