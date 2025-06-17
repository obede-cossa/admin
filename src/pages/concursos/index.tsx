import { Layout } from '@/components/custom/layout'
import { Search } from '@/components/search'
import ThemeSwitch from '@/components/theme-switch'
import { TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { UserNav } from '@/components/user-nav'
import { Tabs } from '@radix-ui/react-tabs'
import Analytics from './components/Analytics'
import Todos from './components/Todos'
import Create from './components/Create'
import { useSearchParams } from 'react-router-dom'

function ConcursosPage() {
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
            <h2 className='text-2xl font-bold tracking-tight'>Concursos</h2>
            <p className='text-muted-foreground'>
              Crie, leia, atualize ou remova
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
                Todos Concursos
              </TabsTrigger>
              <TabsTrigger onClick={() => changeTab('create')} value='create'>
                Criar Concurso
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value='analytics'>
            <Analytics />
          </TabsContent>

          <TabsContent value='all'>
            <Todos />
          </TabsContent>

          <TabsContent value='create'>
            <Create />
          </TabsContent>
        </Tabs>
      </Layout.Body>
    </Layout>
  )
}

export default ConcursosPage
