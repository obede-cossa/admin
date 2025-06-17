import { ColumnDef } from '@tanstack/react-table'

import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { DataTableColumnHeader } from '@/components/table/data-table-column-header'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { UsersSchema } from '@/schemas/users-schema'
import { formatDate } from '@/utils/DateUtils'
// import { Concurso } from '@/types/types'
/**
 * ID | NOME | EMAIL | NUMERO DE TELEFONE | TIPO | VERIFICADO? (IF TRUE, HOVER TO SEE THE DATE ) |  LEGACY | ACTIONS
 */
export const columns: ColumnDef<UsersSchema>[] = [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && 'indeterminate')
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label='Select all'
        className='translate-y-[2px]'
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label='Select row'
        className='translate-y-[2px]'
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'id',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Id' />
    ),
    cell: ({ row }) => (
      <div className='w-[80px] truncate'>{row.getValue('id')}</div>
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'name',
    header: ({ column }) => (
      <>
        <DataTableColumnHeader column={column} title='Nome' />
      </>
    ),
    cell: ({ row }) => (
      <div>
        <span className='max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]'>
          {row.getValue('name')}
        </span>
      </div>
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'email',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Email' />
    ),
    cell: ({ row }) => (
      <div className='flex space-x-2'>{row.getValue('email')}</div>
    ),
  },
  {
    accessorKey: 'phoneNumber',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Número de Telefone' />
    ),
    cell: ({ row }) => (
      <div className='flex space-x-2'>
        <span className='max-w-24 truncate font-medium sm:max-w-72 md:max-w-[24rem]'>
          {row.getValue('phoneNumber')}
        </span>
      </div>
    ),
  },
  {
    accessorKey: 'tipo',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Tipo' />
    ),
    cell: ({ row }) => (
      <div className='flex space-x-2'>
        <Badge variant='outline'>
          {String(row.getValue('tipo')).toUpperCase()}
        </Badge>
      </div>
    ),
  },
  {
    accessorKey: 'email_verified_at',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Email Verificado?' />
    ),
    cell: ({ row }) => (
      <div className='flex space-x-2'>
        {row.getValue('email_verified_at') ? (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger>SIM</TooltipTrigger>
              <TooltipContent>
                O email foi verificado aos{' '}
                {formatDate(new Date(row.getValue('email_verified_at')))}
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        ) : (
          <span>NÃO</span>
        )}
      </div>
    ),
  },
  {
    accessorKey: 'fromLegacy',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Vem do antigo sistema?' />
    ),
    cell: ({ row }) => (
      <div className='flex space-x-2'>
        {row.getValue('fromLegacy') ? 'Sim' : 'Não'}
      </div>
    ),
  },
  {
    id: 'actions',
    cell: () => <></>,
  },
]
