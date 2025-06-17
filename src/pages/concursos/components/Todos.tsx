import { DataTable } from "../../../components/table/data-table"
import { columns } from "./table/columns"
import concursos from "./table/data/concursos"
import { ErrorProps, Fields } from "@/types/types"
import { Dispatch, SetStateAction, useEffect, useState, useCallback } from "react"
import { ConcursoSchema } from "./table/schemas/schema"
import SearchTable from "./table/Search-Table"
import { DataTableToolbar } from "./table/data-table-toolbar"

function Todos() {
  const [error, setError]: [ErrorProps, Dispatch<SetStateAction<ErrorProps>>] =
    useState<ErrorProps>({ hasError: false, message: '' })
  const [data, setData]: [
    ConcursoSchema[],
    Dispatch<SetStateAction<ConcursoSchema[]>>,
  ] = useState<ConcursoSchema[]>([])

  const [pageDetails, setPageDetails] = useState<Fields>({
    currentPage: 1,
    lastPage: 0,
    nextPageUrl: '',
    perPage: 10,
  })

  // Memoize the get function to prevent unnecessary recreations
  const get = useCallback(async () => {
    try {
      const concursosResult = await concursos({
        setError,
        page: pageDetails.currentPage,
        perPage: pageDetails.perPage
      })

      setData(concursosResult.parsedRes.filter((a) => a !== undefined))
      // Use functional updates to ensure you're working with the latest state
      // setData(prev => {
      //   const newItems = concursosResult.parsedRes.filter((a) => a !== undefined);
      //   // Avoid adding duplicates
      //   const uniqueNewItems = newItems.filter(
      //     newItem => !prev.some(existingItem => existingItem.id === newItem.id)
      //   );
      //   return [...prev, ...uniqueNewItems];
      // });

      setPageDetails(prevDetails => {
        const newDetails = { ...prevDetails, ...concursosResult.fields };
        
        // Only update if there are actual changes
        const hasChanges = 
          newDetails.currentPage !== prevDetails.currentPage ||
          newDetails.lastPage !== prevDetails.lastPage ||
          newDetails.nextPageUrl !== prevDetails.nextPageUrl ||
          newDetails.perPage !== prevDetails.perPage;

        return hasChanges ? newDetails : prevDetails;
      });
      
    } catch (err) {
      console.error(err, error)
      setError({ hasError: true, message: 'Failed to fetch data' })
    }
  }, [pageDetails.currentPage, pageDetails.perPage]);

  // Use a separate useEffect to handle data fetching
  useEffect(() => {
    get()
  }, [get]) // Depend on the memoized get function

  return (
    <>
      <div className='-mx-4 flex-1 overflow-auto px-4 py-1 lg:flex-row lg:space-x-12 lg:space-y-0'>
        <DataTable
          toolbar={DataTableToolbar}
          data={data}
          columns={columns}
          pageDetails={pageDetails}
          setPageDetails={setPageDetails}
        />
      </div>
      <div className="mt-4">
        <h2 className="text-lg font-bold">Pesquisa</h2>
      </div>
      <div className='-mx-4 flex-1 overflow-auto px-4 py-1 lg:flex-row lg:space-x-12 lg:space-y-0'>
        <SearchTable/>
      </div>
    </>
  )
}

export default Todos