/**
 * 
 * @description  Componente que vai ser responsavel por ligar os clientes à tabela
 */

import { DataTable } from "@/components/table/data-table"
import { columns } from "./components/columns"
import { Dispatch, SetStateAction, useCallback, useEffect, useState } from "react"
import { ErrorProps, Fields } from "@/types/types"
import {TableToolbar} from "./components/table-toolbar"
import { UsersSchema } from "@/schemas/users-schema"
import getUsersList from "@/services/users/get-users"
import Loader from "@/components/loader"
import { Alert, AlertTitle } from "@/components/ui/alert"

function TodosUsers() {

  const [error, setError]: [ErrorProps, Dispatch<SetStateAction<ErrorProps>>] =
    useState<ErrorProps>({ hasError: false, message: '' })
  
  const [data, setData] = useState<UsersSchema[]>([])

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
        const response = await getUsersList({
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
    <div className='-mx-4 flex-1 overflow-auto px-4 py-1 lg:flex-row lg:space-x-12 lg:space-y-0'>
      {loading && <Loader/>}
      {!loading && 
        <DataTable
        toolbar={TableToolbar}
        data={data}
        columns={columns}
        pageDetails={pageDetails}
        setPageDetails={setPageDetails}
        />
      }
      {error.hasError && <Alert>
        <AlertTitle>
          {error.message}
        </AlertTitle>
        </Alert>}
    </div>
  )
}

export default TodosUsers