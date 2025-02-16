import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'
import {
  Line,
  LineChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { fetchAnalyticsData } from '@/services/subscriptions/fetchAnalytics'
import type { SubscriptionData } from '@/types/analytics'
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table'
import { Activity, CreditCard, DollarSign, ReplaceAll } from 'lucide-react'
import { AxiosError } from 'axios'
import Loader from '@/components/loader'

export default function SubscriptionAnalytics() {
  const [data, setData] = useState<SubscriptionData | null>(null)
  const [error, setError] = useState<string | null>(null)
  useEffect(() => {
    async function loadData() {
      setError(null)
      try {
        const analyticsData = await fetchAnalyticsData()
        setData(analyticsData)
      } catch (err : unknown) {
        if(err instanceof AxiosError)
          setError(err.response?.data.message)
        else
          setError("Um erro ocorreu ao buscar os dados. Tente refrescar a página");
      }
    }
    loadData()
  }, [])

  if (!data) return <div>
    <Loader/>
    Buscando Dados...
  </div>

  return (
    <div className='space-y-6 p-6'>
      {error ? (
        <></>
      ) : (
        <>
          <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
            <Card>
              <CardHeader className='p-4'>
                <CardTitle className='flex items-center gap-2'>
                  <Activity />
                  Total Subscrições
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableBody>
                    <TableRow className='*:border-border hover:bg-transparent [&>:not(:last-child)]:border-r'>
                      <TableCell className='py-2 font-medium'>
                        Individual
                      </TableCell>
                      <TableCell className='py-2'>
                        {data.totalIndividual}
                      </TableCell>
                    </TableRow>
                    <TableRow className='*:border-border hover:bg-transparent [&>:not(:last-child)]:border-r'>
                      <TableCell className='py-2 font-medium'>
                        Empresa
                      </TableCell>
                      <TableCell className='py-2'>
                        {data.totalEmpresa}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
                <p className='mt-2 text-right text-xl font-semibold'>
                  Total: {data.totalSubscriptions}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className='p-4'>
                <CardTitle className='flex items-center gap-2'>
                  <ReplaceAll />
                  Total por Tipo
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableBody>
                    <TableRow className='*:border-border hover:bg-transparent [&>:not(:last-child)]:border-r'>
                      <TableCell className='py-2 font-medium'>Free</TableCell>
                      <TableCell className='py-2'>{data.totalFree}</TableCell>
                    </TableRow>
                    <TableRow className='*:border-border hover:bg-transparent [&>:not(:last-child)]:border-r'>
                      <TableCell className='py-2 font-medium'>
                        Free Trial
                      </TableCell>
                      <TableCell className='py-2'>
                        {data.totalFreeTrial}
                      </TableCell>
                    </TableRow>
                    <TableRow className='*:border-border hover:bg-transparent [&>:not(:last-child)]:border-r'>
                      <TableCell className='py-2 font-medium'>
                        Premium
                      </TableCell>
                      <TableCell className='py-2'>
                        {data.totalPremium}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className='p-4'>
                <CardTitle className='flex items-center gap-2'>
                  <DollarSign />
                  Total Monetizado
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className='text-2xl font-semibold'>
                  {data.totalMonetized.toLocaleString()}MZN
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className='p-4'>
                <CardTitle className='flex items-center gap-2'>
                  <CreditCard />
                  Método de Pagamento Mais Usado
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className='text-xl font-semibold'>
                  {data.mostUsedPaymentMethod}
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className='col-span-full'>
            <CardHeader className='p-4'>
              <CardTitle>Tendências</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  free: {
                    label: 'Free',
                    color: '#ffffff',
                  },
                  premium: {
                    label: 'Premium',
                    color: '#ff0000',
                  },
                  freeTrial: {
                    label: 'Free Trial',
                    color: '#00ffff',
                  },
                }}
                className='h-[400px]'
              >
                <ResponsiveContainer width='100%' height='100%'>
                  <LineChart data={data.subscriptionTrends}>
                    <CartesianGrid strokeDasharray='3 3' />
                    <XAxis dataKey='date' />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Legend />
                    <Line
                      type='monotone'
                      dataKey='free'
                      stroke='var(--color-free)'
                      name='Free'
                    />
                    <Line
                      type='monotone'
                      dataKey='premium'
                      stroke='var(--color-premium)'
                      name='Premium'
                    />
                    <Line
                      type='monotone'
                      dataKey='freeTrial'
                      stroke='var(--color-freeTrial)'
                      name='Free Trial'
                    />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}
