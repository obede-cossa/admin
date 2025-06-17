import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

interface AnalyticsCardProps {
  title: string
  description: string
  amount: string | number
  trend?: {
    value: number
    isPositive: boolean
  }
}

export default function AnalyticsCard({
  title,
  description,
  amount,
  trend,
}: AnalyticsCardProps) {
  return (
    <Card className='overflow-hidden'>
      <CardHeader className='pb-2'>
        <CardTitle className='text-sm font-medium text-muted-foreground'>
          {title}
        </CardTitle>
        <CardDescription className='text-xs'>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className='flex items-baseline justify-between'>
          <div className='text-2xl font-bold'>{amount}</div>
          {trend && (
            <div
              className={`flex items-center text-xs ${trend.isPositive ? 'text-green-500' : 'text-red-500'}`}
            >
              <span className='mr-1'>{trend.isPositive ? '↑' : '↓'}</span>
              <span>{Math.abs(trend.value)}%</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
