'use client'

import { ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { formatCurrency, formatRelativeTime } from '@/lib/formatters'

interface Trade {
  id: string
  symbol: string
  side: 'buy' | 'sell'
  price: number
  quantity: number
  timestamp: string
}

// Mock data
const mockTrades: Trade[] = [
  { id: '1', symbol: 'BTC/USDT', side: 'buy', price: 42350.00, quantity: 0.15, timestamp: new Date(Date.now() - 5 * 60000).toISOString() },
  { id: '2', symbol: 'ETH/USDT', side: 'sell', price: 2245.80, quantity: 2.5, timestamp: new Date(Date.now() - 15 * 60000).toISOString() },
  { id: '3', symbol: 'SOL/USDT', side: 'buy', price: 98.45, quantity: 25, timestamp: new Date(Date.now() - 45 * 60000).toISOString() },
  { id: '4', symbol: 'BTC/USDT', side: 'sell', price: 42100.00, quantity: 0.08, timestamp: new Date(Date.now() - 2 * 3600000).toISOString() },
  { id: '5', symbol: 'ETH/USDT', side: 'buy', price: 2280.50, quantity: 1.2, timestamp: new Date(Date.now() - 5 * 3600000).toISOString() },
]

interface RecentTradesProps {
  trades?: Trade[]
  className?: string
}

export function RecentTrades({ trades = mockTrades, className }: RecentTradesProps) {
  return (
    <Card variant="bordered" className={cn('h-full', className)}>
      <CardHeader>
        <CardTitle>Recent Trades</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {trades.map((trade) => {
          const isBuy = trade.side === 'buy'
          const total = trade.price * trade.quantity

          return (
            <div
              key={trade.id}
              className="flex items-center justify-between p-3 bg-bg-tertiary rounded-lg hover:bg-bg-hover transition-colors"
            >
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    'w-8 h-8 rounded-full flex items-center justify-center',
                    isBuy ? 'bg-success-muted' : 'bg-danger-muted'
                  )}
                >
                  {isBuy ? (
                    <ArrowUpRight className="w-4 h-4 text-success" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4 text-danger" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-text-primary">{trade.symbol}</span>
                    <Badge
                      variant={isBuy ? 'success' : 'danger'}
                      size="sm"
                    >
                      {trade.side.toUpperCase()}
                    </Badge>
                  </div>
                  <p className="text-xs text-text-tertiary">
                    {trade.quantity} @ {formatCurrency(trade.price)}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-mono text-text-primary">{formatCurrency(total)}</p>
                <p className="text-xs text-text-tertiary">{formatRelativeTime(trade.timestamp)}</p>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}