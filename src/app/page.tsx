import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { PriceTickerRow } from '@/components/widgets/PriceTickerRow'
import { CandlestickChart } from '@/components/charts/CandlestickChart'
import { PortfolioSummary } from '@/components/widgets/PortfolioSummary'
import { RecentTrades } from '@/components/widgets/RecentTrades'
import { WatchList } from '@/components/widgets/WatchList'

export default function DashboardPage() {
  return (
    <DashboardLayout>
      {/* Price Ticker Row */}
      <div className="mb-6">
        <PriceTickerRow />
      </div>

      {/* Main Chart */}
      <div className="mb-6">
        <CandlestickChart symbol="BTC/USDT" />
      </div>

      {/* Widgets Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Portfolio Summary */}
        <div className="lg:col-span-1">
          <PortfolioSummary />
        </div>

        {/* Recent Trades */}
        <div className="lg:col-span-1">
          <RecentTrades />
        </div>

        {/* Watch List */}
        <div className="lg:col-span-1">
          <WatchList />
        </div>
      </div>
    </DashboardLayout>
  )
}