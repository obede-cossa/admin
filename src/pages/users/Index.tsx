import { Layout } from "@/components/custom/layout"
import { Search } from "@/components/search"
import ThemeSwitch from "@/components/theme-switch"
import { UserNav } from "@/components/user-nav"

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

          </Layout.Body>
        </Layout>
  )
}

export default Index