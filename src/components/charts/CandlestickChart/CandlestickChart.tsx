'use client'

import { useEffect, useRef, useCallback } from 'react'
import {
  createChart,
  IChartApi,
  ISeriesApi,
  CandlestickData,
  ColorType,
} from 'lightweight-charts'
import { cn } from '@/lib/cn'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { CHART_COLORS } from '@/lib/constants'

interface CandlestickChartProps {
  symbol?: string
  data?: CandlestickData[]
  className?: string
  height?: number
}

// Mock data for demonstration
const generateMockData = (): CandlestickData[] => {
  const data: CandlestickData[] = []
  let time = new Date('2024-01-01').getTime() / 1000
  let open = 42000

  for (let i = 0; i < 100; i++) {
    const change = (Math.random() - 0.5) * 1000
    const high = open + Math.random() * 500
    const low = open - Math.random() * 500
    const close = open + change

    data.push({
      time: time as unknown as CandlestickData['time'],
      open,
      high: Math.max(open, close, high),
      low: Math.min(open, close, low),
      close,
    })

    time += 86400 // Add one day
    open = close
  }

  return data
}

export function CandlestickChart({
  symbol = 'BTC/USDT',
  data,
  className,
  height = 400,
}: CandlestickChartProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const chartRef = useRef<IChartApi | null>(null)
  const seriesRef = useRef<ISeriesApi<'Candlestick'> | null>(null)

  const chartData = data || generateMockData()

  const initChart = useCallback(() => {
    if (!containerRef.current) return

    // Remove existing chart
    if (chartRef.current) {
      chartRef.current.remove()
      chartRef.current = null
      seriesRef.current = null
    }

    // Create new chart
    const chart = createChart(containerRef.current, {
      width: containerRef.current.clientWidth,
      height,
      layout: {
        background: { type: ColorType.Solid, color: 'transparent' },
        textColor: CHART_COLORS.text,
      },
      grid: {
        vertLines: { color: CHART_COLORS.grid },
        horzLines: { color: CHART_COLORS.grid },
      },
      crosshair: {
        mode: 1,
        vertLine: {
          color: CHART_COLORS.crosshair,
          labelBackgroundColor: CHART_COLORS.crosshair,
        },
        horzLine: {
          color: CHART_COLORS.crosshair,
          labelBackgroundColor: CHART_COLORS.crosshair,
        },
      },
      rightPriceScale: {
        borderColor: CHART_COLORS.grid,
      },
      timeScale: {
        borderColor: CHART_COLORS.grid,
        timeVisible: true,
        secondsVisible: false,
      },
    })

    // Add candlestick series
    const candlestickSeries = chart.addCandlestickSeries({
      upColor: CHART_COLORS.bullish,
      downColor: CHART_COLORS.bearish,
      borderUpColor: CHART_COLORS.bullish,
      borderDownColor: CHART_COLORS.bearish,
      wickUpColor: CHART_COLORS.bullish,
      wickDownColor: CHART_COLORS.bearish,
    })

    candlestickSeries.setData(chartData)
    chart.timeScale().fitContent()

    chartRef.current = chart
    seriesRef.current = candlestickSeries
  }, [chartData, height])

  // Initialize chart
  useEffect(() => {
    initChart()

    return () => {
      if (chartRef.current) {
        chartRef.current.remove()
        chartRef.current = null
      }
    }
  }, [initChart])

  // Handle resize
  useEffect(() => {
    const handleResize = () => {
      if (chartRef.current && containerRef.current) {
        chartRef.current.applyOptions({
          width: containerRef.current.clientWidth,
        })
      }
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <Card variant="bordered" className={cn('overflow-hidden', className)}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle>{symbol}</CardTitle>
          <p className="text-sm text-text-secondary">Price Chart</p>
        </div>
        <div className="flex items-center gap-2">
          {['1H', '4H', '1D', '1W'].map((tf) => (
            <button
              key={tf}
              className={cn(
                'px-3 py-1 text-sm rounded-md transition-colors',
                tf === '1D'
                  ? 'bg-accent-primary text-white'
                  : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover'
              )}
            >
              {tf}
            </button>
          ))}
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div ref={containerRef} style={{ height }} />
      </CardContent>
    </Card>
  )
}