import { Cross2Icon } from '@radix-ui/react-icons'
import { Table } from '@tanstack/react-table'

import { Button } from '@/components/custom/button'
import { Input } from '@/components/ui/input'
import { DataTableViewOptions } from '@/components/table/data-table-view-options'
import { DataTableFacetedFilter } from '@/components/table/data-table-faceted-filter'
import { subscriptionTypes, userTypes } from './data/data'

// import { priorities, statuses } from '../data/data'
// import { DataTableFacetedFilter } from './data-table-faceted-filter'

interface SubscriptionTableToolbarProps<TData> {
  table: Table<TData>
}

export function SubscriptionTableToolbar<TData>({
  table,
}: SubscriptionTableToolbarProps<TData>) {
  const isFiltered = table.getState().columnFilters.length > 0

  return (
    <div className='flex items-center justify-between'>
      <div className='flex flex-1 flex-col-reverse items-start gap-y-2 sm:flex-row sm:items-center sm:space-x-2'>
        <Input
          placeholder='Filtrar por email'
          value={
            (table.getColumn('user_email')?.getFilterValue() as string) ?? ''
          }
          onChange={(event) =>
            table.getColumn('user_email')?.setFilterValue(event.target.value)
          }
          className='h-8 w-[150px] lg:w-[250px]'
        />
        <div className='flex gap-x-2'>
          {table.getColumn('plan') && (
            <DataTableFacetedFilter
              column={table.getColumn('plan')}
              title='Plano'
              options={subscriptionTypes}
            />
          )}
          {table.getColumn('user_type') && (
            <DataTableFacetedFilter
              column={table.getColumn('user_type')}
              title='Tipo'
              options={userTypes}
            />
          )}
        </div>
        {isFiltered && (
          <Button
            variant='ghost'
            onClick={() => table.resetColumnFilters()}
            className='h-8 px-2 lg:px-3'
          >
            Reset
            <Cross2Icon className='ml-2 h-4 w-4' />
          </Button>
        )}
      </div>
      <DataTableViewOptions table={table} />
    </div>
  )
}
