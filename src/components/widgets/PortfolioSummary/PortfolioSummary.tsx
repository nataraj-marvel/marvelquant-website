'use client'

import { TrendingUp, TrendingDown, Wallet } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { formatCurrency, formatPercent } from '@/lib/formatters'

interface PortfolioSummaryProps {
  className?: string
}

// Mock data
const mockPortfolio = {
  totalValue: 125430.50,
  totalPnl: 15230.25,
  totalPnlPercent: 13.82,
  dayPnl: 2150.75,
  dayPnlPercent: 1.74,
  availableBalance: 25000.00,
  positions: 8,
}

export function PortfolioSummary({ className }: PortfolioSummaryProps) {
  const { totalValue, totalPnl, totalPnlPercent, dayPnl, dayPnlPercent, availableBalance, positions } = mockPortfolio
  const isTotalPositive = totalPnl >= 0
  const isDayPositive = dayPnl >= 0

  return (
    <Card variant="bordered" className={cn('h-full', className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wallet className="w-5 h-5 text-accent-primary" />
          Portfolio Summary
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Total Value */}
        <div>
          <p className="text-sm text-text-secondary mb-1">Total Value</p>
          <p className="text-2xl font-bold font-mono text-text-primary">
            {formatCurrency(totalValue)}
          </p>
        </div>

        {/* PnL Stats */}
        <div className="grid grid-cols-2 gap-4">
          {/* Total PnL */}
          <div className="p-3 bg-bg-tertiary rounded-lg">
            <p className="text-xs text-text-tertiary mb-1">Total P&L</p>
            <div className="flex items-center gap-1">
              {isTotalPositive ? (
                <TrendingUp className="w-4 h-4 text-success" />
              ) : (
                <TrendingDown className="w-4 h-4 text-danger" />
              )}
              <span
                className={cn(
                  'font-mono font-semibold',
                  isTotalPositive ? 'text-success' : 'text-danger'
                )}
              >
                {isTotalPositive ? '+' : ''}{formatCurrency(totalPnl)}
              </span>
            </div>
            <p
              className={cn(
                'text-xs font-mono',
                isTotalPositive ? 'text-success' : 'text-danger'
              )}
            >
              {formatPercent(totalPnlPercent)}
            </p>
          </div>

          {/* Day PnL */}
          <div className="p-3 bg-bg-tertiary rounded-lg">
            <p className="text-xs text-text-tertiary mb-1">Today</p>
            <div className="flex items-center gap-1">
              {isDayPositive ? (
                <TrendingUp className="w-4 h-4 text-success" />
              ) : (
                <TrendingDown className="w-4 h-4 text-danger" />
              )}
              <span
                className={cn(
                  'font-mono font-semibold',
                  isDayPositive ? 'text-success' : 'text-danger'
                )}
              >
                {isDayPositive ? '+' : ''}{formatCurrency(dayPnl)}
              </span>
            </div>
            <p
              className={cn(
                'text-xs font-mono',
                isDayPositive ? 'text-success' : 'text-danger'
              )}
            >
              {formatPercent(dayPnlPercent)}
            </p>
          </div>
        </div>

        {/* Additional Info */}
        <div className="pt-2 border-t border-border-primary space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-text-secondary">Available Balance</span>
            <span className="font-mono text-text-primary">{formatCurrency(availableBalance)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-text-secondary">Open Positions</span>
            <span className="font-mono text-text-primary">{positions}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}