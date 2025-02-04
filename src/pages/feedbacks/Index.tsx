import { Layout } from '@/components/custom/layout'
import { Search } from '@/components/search'
import ThemeSwitch from '@/components/theme-switch'
import { UserNav } from '@/components/user-nav'
import FeedbackList from './components/feedback-list'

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
            <h2 className='text-2xl font-bold tracking-tight'>Feedbacks</h2>
            <p className='text-muted-foreground'>
              Visualize todos feedbacks
            </p>
          </div>
        </div>

        <div>
          <FeedbackList/>
        </div>
      </Layout.Body>
    </Layout>
  )
}

export default Index
