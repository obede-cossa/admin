'use client'

import { useState } from 'react'
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts'
import { format } from 'date-fns'

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { SessionAnalytics } from '@/services/users/analytics'

interface SessionAnalyticsChartProps {
  data: SessionAnalytics[]
}

export default function SessionAnalyticsChart({
  data = sampleData,
}: SessionAnalyticsChartProps) {
  const [timeRange, setTimeRange] = useState('all')

  // Format the data for the chart
  const formattedData = data.map((item) => ({
    date: format(new Date(item.session_date), 'MMM dd'),
    sessions: item.total_sessions,
    timestamp: item.session_date,
  }))

  // Filter data based on selected time range
  const filteredData = (() => {
    if (timeRange === 'all') return formattedData

    const now = Date.now()
    const ranges = {
      '7d': 7 * 24 * 60 * 60 * 1000,
      '30d': 30 * 24 * 60 * 60 * 1000,
      '90d': 90 * 24 * 60 * 60 * 1000,
    }

    return formattedData.filter(
      (item) => now - item.timestamp < ranges[timeRange as keyof typeof ranges]
    )
  })()

  return (
    <Card>
      <CardHeader className='flex flex-row items-center justify-between pb-2'>
        <div className='space-y-1'>
          <CardTitle>Session Analytics</CardTitle>
          <CardDescription>Total de sessões por tempo</CardDescription>
        </div>
        <Select defaultValue='all' onValueChange={setTimeRange}>
          <SelectTrigger className='w-[120px]'>
            <SelectValue placeholder='Time Range' />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value='7d'>Last 7 days</SelectItem>
            <SelectItem value='30d'>Last 30 days</SelectItem>
            <SelectItem value='90d'>Last 90 days</SelectItem>
            <SelectItem value='all'>All time</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            sessions: {
              label: 'Sessions',
              color: 'hsl(var(--chart-1))',
            },
          }}
          className='min-h-[300px]'
        >
          <LineChart
            data={filteredData}
            margin={{ top: 5, right: 10, left: 10, bottom: 20 }}
            accessibilityLayer
          >
            <CartesianGrid strokeDasharray='3 3' vertical={false} />
            <XAxis
              dataKey='date'
              tickLine={false}
              axisLine={false}
              tickMargin={10}
            />
            <YAxis tickLine={false} axisLine={false} tickMargin={10} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line
              type='monotone'
              dataKey='sessions'
              stroke='var(--color-sessions)'
              strokeWidth={2}
              dot={{ r: 4, strokeWidth: 2 }}
              activeDot={{ r: 6, strokeWidth: 2 }}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

// Sample data for preview purposes
const sampleData: SessionAnalytics[] = [
  { session_date: 1709251200000, total_sessions: 120 },
  { session_date: 1709337600000, total_sessions: 145 },
  { session_date: 1709424000000, total_sessions: 132 },
  { session_date: 1709510400000, total_sessions: 167 },
  { session_date: 1709596800000, total_sessions: 189 },
  { session_date: 1709683200000, total_sessions: 201 },
  { session_date: 1709769600000, total_sessions: 176 },
  { session_date: 1709856000000, total_sessions: 184 },
  { session_date: 1709942400000, total_sessions: 156 },
  { session_date: 1710028800000, total_sessions: 210 },
  { session_date: 1710115200000, total_sessions: 223 },
  { session_date: 1710201600000, total_sessions: 198 },
]
