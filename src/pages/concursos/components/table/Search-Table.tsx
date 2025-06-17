import { Dispatch, SetStateAction, useCallback, useState } from 'react'
import {
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/custom/button'
import { Input } from '@/components/ui/input'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { columns } from './columns'
import { ErrorProps } from '@/types/types'
import { debounce } from 'lodash'
import concursos from './data/concursos'
import { ConcursoSchema } from './schemas/schema'
import { LoaderIcon } from 'lucide-react'
// Define the Zod schema

// Type inference from Zod schema
export function SearchTable() {
  // Sample data (replace with your actual data source)
  const [data, setData]: [
    ConcursoSchema[],
    Dispatch<SetStateAction<ConcursoSchema[]>>,
  ] = useState<ConcursoSchema[]>([])

  const [searchFilter, setSearchFilter] = useState<string>('referencia')
  const [loading, setLoading] = useState(false)
  const [error, setError]: [ErrorProps, Dispatch<SetStateAction<ErrorProps>>] =
    useState<ErrorProps>({ hasError: false, message: '' })

  const search = (value: string, filter: string) => {
    setError({ hasError: false, message: '' })
    debouncedSearch(value, filter)
  }

  const debouncedSearch = useCallback(
    debounce(async (value: string, filter: string) => {
      const queryParams: Record<string, any> = { limit: 100 }

      // Only add the filter if it's provided
      if (filter) {
        queryParams[filter] = value
      }

      try {
        setLoading(true)
        const res = await concursos({
          search: queryParams,
          setError,
          page: 1,
          perPage: 100,
        })

        setData(res.parsedRes.filter((a) => a !== undefined))
      } catch (error) {
        console.error('Search error:', error)
        // Optionally handle error (clear data, show error message, etc.)
        setData([])
      } finally {
        setLoading(false)
      }
    }, 500), // 500ms delay
    [] // Empty dependency array means this is created only once
  )

  // Table columns configuration

  // Table state management
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = useState({})

  // Create table instance
  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  })

  return (
    <div className='m-0 w-full p-0'>
      {/* Filtering Input */}
      <div className='flex items-center py-4'>
        <div className='flex items-center'>
          <Input
            placeholder='Pesquisar'
            // value={(table.getColumn("empresa")?.getFilterValue() as string) ?? ""}
            onChange={(event) => {
              const value = event.target.value
              search(value, searchFilter)
            }}
            className='max-w-md'
          />
          <Select
            defaultValue='referencia'
            onValueChange={(e) => setSearchFilter(e)}
          >
            <SelectTrigger className='max-w-xs'>
              <SelectValue placeholder='Tipo de pesquisa' />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='titulo'>Título</SelectItem>
              <SelectItem value='conteudo'>Detalhes</SelectItem>
              <SelectItem value='type'>Tipo de Concurso</SelectItem>
              <SelectItem value='empresa'>Empresa</SelectItem>
              <SelectItem value='categoria'>Categoria</SelectItem>
              <SelectItem value='referencia'>Referência</SelectItem>
              <SelectItem value='id'>ID</SelectItem>
            </SelectContent>
          </Select>
        </div>
        {/* Column Visibility Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant='outline' className='ml-auto'>
              Colunas
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align='end'>
            {table
              .getAllColumns()
              .filter((column) => column.getCanHide())
              .map((column) => {
                return (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    className='capitalize'
                    checked={column.getIsVisible()}
                    onCheckedChange={(value) =>
                      column.toggleVisibility(!!value)
                    }
                  >
                    {column.id}
                  </DropdownMenuCheckboxItem>
                )
              })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Table */}
      {!error.hasError && (
        <>
          <div className='rounded-md border'>
            <Table>
              <TableHeader>
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => {
                      return (
                        <TableHead key={header.id}>
                          {header.isPlaceholder
                            ? null
                            : flexRender(
                                header.column.columnDef.header,
                                header.getContext()
                              )}
                        </TableHead>
                      )
                    })}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {loading && (
                  <TableRow>
                    <TableCell colSpan={100} className='pl-6'>
                      <LoaderIcon className='animate-spin' />
                    </TableCell>
                  </TableRow>
                )}
                {!loading && table.getRowModel().rows?.length ? (
                  table.getRowModel().rows.map((row) => (
                    <TableRow
                      key={row.id}
                      data-state={row.getIsSelected() && 'selected'}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id}>
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={columns.length}
                      className='h-24 text-center'
                    >
                      Sem resultados.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          <div className='flex items-center justify-end space-x-2 py-4'>
            <div className='flex-1 text-sm text-muted-foreground'>
              {table.getFilteredSelectedRowModel().rows.length} de{' '}
              {table.getFilteredRowModel().rows.length} linha(s) selecionada(s).
            </div>
            <div className='space-x-2'>
              <Button
                variant='outline'
                size='sm'
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
              >
                Anterior
              </Button>
              <Button
                variant='outline'
                size='sm'
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
              >
                Próximo
              </Button>
            </div>
          </div>
        </>
      )}

      {error.hasError && (
        <div className='py-4 text-center text-red-500'>
          <p>Ocorreu um erro ao buscar os dados.</p>
          <p>{error.message}</p>
        </div>
      )}
    </div>
  )
}

export default SearchTable
