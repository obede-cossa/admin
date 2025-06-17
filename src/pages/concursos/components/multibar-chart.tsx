'use client'

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'

export type Data = {
  month: string
  publicados: number
  adjudicados: number
  cancelados: number
}

export default function MultipleBarChart({ data }: { data: Data[] }) {
  return (
    <div className='rounded-lg border bg-card'>
      <ChartContainer
        config={{
          publicados: {
            label: 'publicados',
            color: '#00ff00',
          },
          adjudicados: {
            label: 'Adjudicados',
            color: '#ffaa00',
          },
          cancelados: {
            label: 'Cancelados',
            color: '#ff0000',
          },
        }}
        className='aspect-[4/3] h-[400px]'
      >
        <BarChart
          accessibilityLayer
          data={data}
          margin={{
            top: 20,
            right: 20,
            bottom: 20,
            left: 20,
          }}
        >
          <CartesianGrid vertical={false} strokeDasharray='3 3' />
          <XAxis
            dataKey='month'
            tickLine={false}
            axisLine={false}
            tickMargin={10}
            tickFormatter={(value) => value.substring(0, 3)}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tickMargin={10}
            tickFormatter={(value) => `${value}`}
          />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar
            dataKey='publicados'
            fill='var(--color-publicados)'
            radius={[4, 4, 0, 0]}
          />
          <Bar
            dataKey='adjudicados'
            fill='var(--color-adjudicados)'
            radius={[4, 4, 0, 0]}
          />
          <Bar
            dataKey='cancelados'
            fill='var(--color-cancelados)'
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ChartContainer>
    </div>
  )
}
