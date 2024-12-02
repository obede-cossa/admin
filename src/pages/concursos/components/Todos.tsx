import { DataTable } from "./table/data-table"
import { columns } from "./table/columns"
import concursos from "./table/data/concursos"
import { ErrorProps } from "@/types/types"
import { Dispatch, SetStateAction, useEffect, useState } from "react"
import { ConcursoSchema } from "./table/schemas/schema"

function Todos() {
  const [error, setError]: [ErrorProps, Dispatch<SetStateAction<ErrorProps>>] = useState<ErrorProps>({hasError: false, message: ""});
  const [data, setData]: [ConcursoSchema[], Dispatch<SetStateAction<ConcursoSchema[]>>] = useState<ConcursoSchema[]>([]);

  const [page, setPage] = useState(1)

  useEffect(()=>{
    async function get(){
      try {
        const concursosResult = await concursos({setError, page})
        setData(concursosResult.filter(a=> a != undefined));
      } catch (error) {
        console.log(error)
      }
    }
    get()
  },[])

  return (
    <>
      <div className='mb-2 flex items-center justify-between space-y-2'>
        <div>
          <h2 className='text-2xl font-bold tracking-tight'>Todos Concursos</h2>
        </div>
      </div>
      <div className='-mx-4 flex-1 overflow-auto px-4 py-1 lg:flex-row lg:space-x-12 lg:space-y-0'>
        <DataTable data={data} columns={columns} />
      </div>
      </>

  )
}

export default Todos