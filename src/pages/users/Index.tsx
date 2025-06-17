import { Layout } from '@/components/custom/layout'
import { Search } from '@/components/search'
import ThemeSwitch from '@/components/theme-switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { UserNav } from '@/components/user-nav'
import { useSearchParams } from 'react-router-dom'
import Analytics from './components/analytics'
import TodosUsers from './(todos users)/TodosUsers'

function Index() {
  const [searchParams, setSearchParams] = useSearchParams(new URLSearchParams())
  const defaultTab = searchParams.get('current_tab') || 'analytics'

  function changeTab(val: string) {
    setSearchParams((prev) => {
      prev.set('current_tab', val)
      return prev
    })
  }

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
            <h2 className='text-2xl font-bold tracking-tight'>Usuários</h2>
            <p className='text-muted-foreground'>
              Toda informação de todos usuários
            </p>
          </div>
        </div>

        <Tabs
          orientation='vertical'
          defaultValue={defaultTab}
          className='space-y-4'
        >
          <div className='w-full overflow-x-auto pb-2'>
            <TabsList>
              <TabsTrigger
                onClick={() => changeTab('analytics')}
                value='analytics'
              >
                Analíticas
              </TabsTrigger>
              <TabsTrigger onClick={() => changeTab('all')} value='all'>
                Gerir Usuários
              </TabsTrigger>
              <TabsTrigger onClick={() => changeTab('create')} value='create'>
                Criar Usuário
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value='analytics'>
            <Analytics />
          </TabsContent>

          <TabsContent value='all'>
            {/* <Todos/> */}
            <TodosUsers />
          </TabsContent>

          <TabsContent value='create'>{/* <Create/> */}</TabsContent>
        </Tabs>
      </Layout.Body>
    </Layout>
  )
}

export default Index
