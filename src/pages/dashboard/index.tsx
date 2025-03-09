import { Layout } from '@/components/custom/layout'
import { Button } from '@/components/custom/button'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Search } from '@/components/search'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import ThemeSwitch from '@/components/theme-switch'
// import { TopNav } from '@/components/top-nav'
import { UserNav } from '@/components/user-nav'
import { useEffect, useState } from 'react'
import getOverviewAnalytics, { OverviewAnalytics } from '@/services/dashboardview/analytics'
import { AxiosError } from 'axios'
import Loader from '@/components/loader'
import { Factory, SquareX, StampIcon, UsersIcon } from 'lucide-react'

export default function Dashboard() {

  const [overviewData, setOverviewData] = useState<OverviewAnalytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const formatter = new Intl.NumberFormat('en-US', {
    // maximumFractionDigits: 2,
    // minimumFractionDigits: 2,
  });
  
  useEffect(()=>{
      async function get(){
          try {      
              setError(null);          
              const data = await getOverviewAnalytics();
              setOverviewData(data);
          } catch (error : unknown) {
              if(error instanceof AxiosError)
                  setError(error.response?.data.message);    
              else
                  setError("Um erro ocorreu ao buscar os dados. Tente refrescar a página");      
          } finally { 
              setLoading(false);
          }
      }
      get();
  }, [])

  return (
    <Layout>
      {/* ===== Top Heading ===== */}
      <Layout.Header>
        {/* <TopNav links={topNav} /> */}
        <div className='ml-auto flex items-center space-x-4'>
          <Search />
          <ThemeSwitch />
          <UserNav />
        </div>
      </Layout.Header>

      {/* ===== Main ===== */}
      <Layout.Body>
        <div className='mb-2 flex items-center justify-between space-y-2'>
          <h1 className='text-2xl font-bold tracking-tight'>Dashboard</h1>
          <div className='flex items-center space-x-2'>
            <Button>Download</Button>
          </div>
        </div>
        <Tabs
          orientation='vertical'
          defaultValue='overview'
          className='space-y-4'
        >
          <div className='w-full overflow-x-auto pb-2'>
            <TabsList>
              <TabsTrigger value='overview'>Overview</TabsTrigger>
              <TabsTrigger value='reports'>Reports</TabsTrigger>
              <TabsTrigger value='notifications'>Notifications</TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value='overview' className='space-y-4'>
            {loading && <Loader/>}
            {error && <p className="text-red-500">{error}</p>}
            {overviewData && 
              <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
                <Card>
                  <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                    <CardTitle className='text-sm font-medium'>
                      Total Usuários
                    </CardTitle>
                    <UsersIcon 
                      className='h-4 w-4 text-muted-foreground'
                    />
                  </CardHeader>
                  <CardContent>
                    <div className='text-2xl font-bold'>{formatter.format(overviewData?.total_users)}</div>
                    <p className='text-xs text-muted-foreground'>
                      {/* +20.1% from last month */}
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                    <CardTitle className='text-sm font-medium'>
                      Concursos
                    </CardTitle>
                    <StampIcon
                      className='h-4 w-4 text-muted-foreground'
                    />
                  </CardHeader>
                  <CardContent>
                    <div className='text-2xl font-bold'>{formatter.format(overviewData?.total_concursos)}</div>
                    <p className='text-xs text-muted-foreground'>
                      {/* +180.1% from last month */}
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                    <CardTitle className='text-sm font-medium'>Total Adjudicações</CardTitle>
                    <SquareX
                      className='h-4 w-4 text-muted-foreground'
                    />
                  </CardHeader>
                  <CardContent>
                    <div className='text-2xl font-bold'>{formatter.format(overviewData?.total_adjudicacoes)}</div>
                    <p className='text-xs text-muted-foreground'>
                      {/* +19% from last month */}
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                    <CardTitle className='text-sm font-medium'>
                      Total Empresas
                    </CardTitle>
                    <Factory
                      className='h-4 w-4 text-muted-foreground'
                    />
                  </CardHeader>
                  <CardContent>
                    <div className='text-2xl font-bold'>{formatter.format(overviewData?.total_companies)}</div>

                    <p className='text-xs text-muted-foreground'>
                      {/* +201 since last hour */}
                    </p>
                  </CardContent>
                </Card>
              </div>
            }
            {/* <div className='grid grid-cols-1 gap-4 lg:grid-cols-7'>
              <Card className='col-span-1 lg:col-span-4'>
                <CardHeader>
                  <CardTitle>Overview</CardTitle>
                </CardHeader>
                <CardContent className='pl-2'>
                  <Overview />
                </CardContent>
              </Card>
              <Card className='col-span-1 lg:col-span-3'>
                <CardHeader>
                  <CardTitle>Recent Sales</CardTitle>
                  <CardDescription>
                    You made 265 sales this month.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <RecentSales />
                </CardContent>
              </Card>
            </div> */}
          </TabsContent>
        </Tabs>
      </Layout.Body>
    </Layout>
  )
}

// const topNav = [
//   {
//     title: 'Overview',
//     href: 'dashboard/overview',
//     isActive: true,
//   },
//   {
//     title: 'Customers',
//     href: 'dashboard/customers',
//     isActive: false,
//   },
//   {
//     title: 'Products',
//     href: 'dashboard/products',
//     isActive: false,
//   },
//   {
//     title: 'Settings',
//     href: 'dashboard/settings',
//     isActive: false,
//   },
// ]
