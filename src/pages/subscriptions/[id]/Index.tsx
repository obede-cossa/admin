import { Layout } from '@/components/custom/layout'
import { Search } from '@/components/search'
import ThemeSwitch from '@/components/theme-switch'
import { UserNav } from '@/components/user-nav'
import getSubscriptionId, {type Subscription} from '@/services/subscriptions/get-subscription-id'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { SubscriptionCard } from './components/subscription-card'

function Index() {
  const [data, setData] = useState<Subscription | null>(null);
  const { id } = useParams();

  useEffect(() => { 

    async function fetchData() {
      try {
        const response = await getSubscriptionId({id : id || '-1'});
        setData(response);
      } catch (error) {
        console.log(error);
      }
    }

    fetchData();

  }, []); 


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
        
      <div className='mb-2 flex items-center justify-between space-y-2 '>
        <div>
          <h2 className='text-2xl font-bold tracking-tight'>
            Subscrições da entidade{' '}
            <span className='underline'>{id}</span>
          </h2>
        </div>
      </div>

      <div> 
        <h2>Subscrição corrente</h2>
        <SubscriptionCard subscription={data}/>
      </div>
      </Layout.Body>
    </Layout>
  )
}

export default Index
