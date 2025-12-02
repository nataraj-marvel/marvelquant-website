'use client'

import { Star, TrendingUp, TrendingDown } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { formatCurrency, formatPercent } from '@/lib/formatters'

interface WatchListItem {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  isFavorite?: boolean
}

// Mock data
const mockWatchList: WatchListItem[] = [
  { symbol: 'BTC', name: 'Bitcoin', price: 42350.00, change: 1250.50, changePercent: 3.04, isFavorite: true },
  { symbol: 'ETH', name: 'Ethereum', price: 2245.80, change: -45.20, changePercent: -1.97, isFavorite: true },
  { symbol: 'SOL', name: 'Solana', price: 98.45, change: 5.30, changePercent: 5.69, isFavorite: false },
  { symbol: 'AVAX', name: 'Avalanche', price: 35.20, change: 1.80, changePercent: 5.39, isFavorite: false },
  { symbol: 'MATIC', name: 'Polygon', price: 0.85, change: -0.03, changePercent: -3.41, isFavorite: false },
]

interface WatchListProps {
  items?: WatchListItem[]
  className?: string
}

export function WatchList({ items = mockWatchList, className }: WatchListProps) {
  return (
    <Card variant="bordered" className={cn('h-full', className)}>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <Star className="w-5 h-5 text-warning" />
          Watch List
        </CardTitle>
        <button className="text-sm text-accent-primary hover:text-accent-secondary transition-colors">
          Edit
        </button>
      </CardHeader>
      <CardContent className="space-y-2">
        {items.map((item) => {
          const isPositive = item.change >= 0

          return (
            <div
              key={item.symbol}
              className="flex items-center justify-between p-3 bg-bg-tertiary rounded-lg hover:bg-bg-hover transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <button
                  className={cn(
                    'p-1 rounded transition-colors',
                    item.isFavorite
                      ? 'text-warning'
                      : 'text-text-muted hover:text-warning'
                  )}
                >
                  <Star
                    className="w-4 h-4"
                    fill={item.isFavorite ? 'currentColor' : 'none'}
                  />
                </button>
                <div>
                  <p className="font-medium text-text-primary">{item.symbol}</p>
                  <p className="text-xs text-text-tertiary">{item.name}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-mono text-text-primary">
                  {formatCurrency(item.price)}
                </p>
                <div
                  className={cn(
                    'flex items-center justify-end gap-1 text-sm',
                    isPositive ? 'text-success' : 'text-danger'
                  )}
                >
                  {isPositive ? (
                    <TrendingUp className="w-3 h-3" />
                  ) : (
                    <TrendingDown className="w-3 h-3" />
                  )}
                  <span className="font-mono">
                    {formatPercent(item.changePercent)}
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}