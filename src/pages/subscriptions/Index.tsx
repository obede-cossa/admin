import { Layout } from '@/components/custom/layout'
import { Search } from '@/components/search'
import ThemeSwitch from '@/components/theme-switch'
import { UserNav } from '@/components/user-nav'
import SubscriptionTable from './components/table/subscription-table'
import { sampleSubscriptions } from './components/table/data/data'
import { columns } from './components/table/columns'
import { AlterValueDialogProvider } from './components/alter-canfreetrial-dialog'
import SubscriptionAnalytics from './components/analytics'

function Index() {
  return (
    <Layout>
      <Layout.Header sticky>
        <Search />
        <div className='ml-auto flex items-center space-x-4'>
          <ThemeSwitch />
          <UserNav />
        </div>
      </Layout.Header>

      <Layout.Body>
        <div className='mb-2 flex items-center justify-between space-y-2'>
          <div>
            <h2 className='text-2xl font-bold tracking-tight'>Subscrições</h2>
            <p className='text-muted-foreground'>
              Gerencie as subscrições
            </p>
          </div>
        </div>

        <div className="my-2">
            <SubscriptionAnalytics/>
        </div>

        <AlterValueDialogProvider>
            <SubscriptionTable
                columns={columns}
                data={sampleSubscriptions}
            />
        </AlterValueDialogProvider>
        
      </Layout.Body>
    </Layout>
  )
}

export default Index
