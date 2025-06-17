import { ColumnDef } from '@tanstack/react-table'

import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { DataTableColumnHeader } from '../../../../components/table/data-table-column-header'
import { DataTableRowActions } from './/data-table-row-actions'

import { labels } from './data/data'
import { ConcursoSchema } from './schemas/schema'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
// import { Concurso } from '@/types/types'

export const columns: ColumnDef<ConcursoSchema>[] = [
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
    cell: ({ row }) => <div className='w-[80px]'>{row.getValue('id')}</div>,
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'estado',
    header: ({ column }) => (
      <>
        <TooltipProvider>
          <Tooltip delayDuration={100}>
            <TooltipTrigger>
              <DataTableColumnHeader column={column} title='Estado' />
            </TooltipTrigger>
            <TooltipContent className='flex items-center gap-2'>
              <div>
                <Badge variant='secondary'>A</Badge>
                {' - '}Adjudicado
              </div>
              <div>
                <Badge variant='secondary'>C</Badge>
                {' - '}Cancelado
              </div>
              <div>
                <Badge variant='secondary'>P</Badge>
                {' - '}Publicado
              </div>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </>
    ),
    cell: ({ row }) => (
      <div className='w-[80px]'>
        <TooltipProvider>
          <Tooltip delayDuration={100}>
            <TooltipTrigger>
              <Badge variant='outline'>{row.getValue('estado')}</Badge>
            </TooltipTrigger>
            <TooltipContent>
              {row.getValue('estado') === 'A'
                ? 'Adjudicado'
                : row.getValue('estado') === 'C'
                  ? 'Cancelado'
                  : 'Publicado'}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'titulo',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Título' />
    ),
    cell: ({ row }) => {
      const label = labels.find((label) => label.value === row.original?.type)

      return (
        <div className='flex space-x-2'>
          {label && <Badge variant='outline'>{label.label}</Badge>}
          <span className='max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]'>
            {row.getValue('titulo')}
          </span>
        </div>
      )
    },
  },
  {
    accessorKey: 'empresa',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Empresa' />
    ),
    cell: ({ row }) => (
      <div className='flex space-x-2'>
        <span className='max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]'>
          {row.getValue('empresa')}
        </span>
      </div>
    ),
  },
  {
    accessorKey: 'referencia',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Referência' />
    ),
    cell: ({ row }) => (
      <div className='flex space-x-2'>
        <span className='max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]'>
          {row.getValue('referencia')}
        </span>
      </div>
    ),
  },
  {
    accessorKey: 'lote',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Lote' />
    ),
    cell: ({ row }) => (
      <div className='flex space-x-2'>
        <span className='max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]'>
          {row.getValue('lote')}
        </span>
      </div>
    ),
  },
  {
    accessorKey: 'categoria',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Categoria' />
    ),
    cell: ({ row }) => (
      <div className='flex space-x-2'>
        <span className='max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]'>
          {row.getValue('categoria')}
        </span>
      </div>
    ),
  },
  {
    accessorKey: 'dataPublicacao',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Data Publicação' />
    ),
    cell: ({ row }) => (
      <div className='flex space-x-2'>
        <span className='max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]'>
          {row.getValue('dataPublicacao')}
        </span>
      </div>
    ),
  },
  {
    accessorKey: 'dataTermino',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Data Término' />
    ),
    cell: ({ row }) => (
      <div className='flex space-x-2'>
        <span className='max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]'>
          {row.getValue('dataTermino')}
        </span>
      </div>
    ),
  },
  {
    accessorKey: 'valorGarantiaBancaria',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Valor Garantia Bancária' />
    ),
    cell: ({ row }) => (
      <div className='flex space-x-2'>
        <span className='max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]'>
          {row.getValue('valorGarantiaBancaria')}
        </span>
      </div>
    ),
  },
  {
    accessorKey: 'moedaGarantia',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Moeda da Garantia' />
    ),
    cell: ({ row }) => (
      <div className='flex space-x-2'>
        <span className='max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]'>
          {row.getValue('moedaGarantia')}
        </span>
      </div>
    ),
  },
  {
    accessorKey: 'valorCaderno',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title='Valor Caderno de Encargos'
      />
    ),
    cell: ({ row }) => (
      <div className='flex space-x-2'>
        <span className='max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]'>
          {row.getValue('valorCaderno')}
        </span>
      </div>
    ),
  },
  {
    id: 'actions',
    cell: ({ row }) => <DataTableRowActions row={row} />,
  },
]
