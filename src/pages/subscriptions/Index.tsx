import { Layout } from '@/components/custom/layout'
import { Search } from '@/components/search'
import ThemeSwitch from '@/components/theme-switch'
import { UserNav } from '@/components/user-nav'
import SubscriptionTable from './components/table/subscription-table'
// import { sampleSubscriptions } from './components/table/data/data'
import { columns } from './components/table/columns'
import { AlterValueDialogProvider } from './components/alter-canfreetrial-dialog'
import SubscriptionAnalytics from './components/analytics'
import { Dispatch, SetStateAction, useCallback, useEffect, useState } from 'react'
import getSubscriptionsList from '@/services/subscriptions/get-subscriptions-list'
import { ErrorProps, Fields, Subscription } from '@/types/types'
import { Skeleton } from '@/components/ui/skeleton'

function Index() {

  const [error, setError]: [ErrorProps, Dispatch<SetStateAction<ErrorProps>>] =
    useState<ErrorProps>({ hasError: false, message: '' })
  
  const [data, setData] = useState<Subscription[]>([])
  const [pageDetails, setPageDetails] = useState<Fields>({
    currentPage: 1,
    lastPage: 0,
    nextPageUrl: '',
    perPage: 10,
  })

  const [loading, setLoading] = useState(false)


  const getData = useCallback(async ()=>{
      try {        
        setLoading(true)
        const response = await getSubscriptionsList({
            page: pageDetails.currentPage,
            perPage: pageDetails.perPage
          })

        //Set Data
        setData(response.data);

        // set page details
        setPageDetails(prevDetails => {

          const newDetails : Fields = { ...prevDetails, ...{
            currentPage: response.current_page!,
            lastPage: response.last_page!,
            nextPageUrl: response.next_page_url!,
            perPage: response.per_page!
          } };
          
          // Only update if there are actual changes
          const hasChanges = 
            newDetails.currentPage !== prevDetails.currentPage ||
            newDetails.lastPage !== prevDetails.lastPage ||
            newDetails.nextPageUrl !== prevDetails.nextPageUrl ||
            newDetails.perPage !== prevDetails.perPage;
  
          return hasChanges ? newDetails : prevDetails;
        });

      } catch (error) {
        console.log(error)
        setError({ hasError: true, message: 'Failed to fetch data' })
      }finally{
        setLoading(false)
      }
  },[pageDetails.currentPage, pageDetails.perPage]);

  useEffect(()=>{
    getData()
  }, [getData])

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

        {loading && 
          <Skeleton className='w-full h-60'/>
        }

        {error.hasError && <p className='text-destructive'>{error.message}</p>}

        {!loading && !error.hasError && <>
          <AlterValueDialogProvider>
              <SubscriptionTable
                  columns={columns}
                  data={data}
                  pageDetails={pageDetails}
                  setPageDetails={setPageDetails}
              />
          </AlterValueDialogProvider>
        </>}
        
      </Layout.Body>
    </Layout>
  )
}

export default Index
