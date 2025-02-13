import { DotsHorizontalIcon } from '@radix-ui/react-icons'
import { Row } from '@tanstack/react-table'

import { Button } from '@/components/custom/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Link } from 'react-router-dom'
import deleteConcurso from '@/services/concursos/delete-concurso'
import { toast } from '@/components/ui/use-toast'

interface DataTableRowActionsProps<TData> {
  row: Row<TData>
}

export function DataTableRowActions<TData>({
  row,
}: DataTableRowActionsProps<TData>) {
  async function deleteAction() {
    try {
      const res = await deleteConcurso(row.getValue('id'))

      toast({
        title: 'Apagado',
        description: res.message,
      })

      window.location.reload()
    } catch (error) {
      console.log(error)
      toast({
        title: 'Erro',
        description: 'Erro ao apagar o concurso. Tente novamente',
      })
    }
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant='ghost'
          className='flex h-8 w-8 p-0 data-[state=open]:bg-muted'
        >
          <DotsHorizontalIcon className='h-4 w-4' />
          <span className='sr-only'>Open menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end' className='w-[160px]'>
        <DropdownMenuItem asChild>
          <Link to={'/concurso/' + row.getValue('id')}>Visualizar</Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link to={'/concurso/edit/' + row.getValue('id')}>Edit</Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        {row.getValue('estado') !== 'A' && (
          <DropdownMenuItem asChild>
            <Link to={'/concurso/adjudicar/' + row.getValue('id')}>
              Adjudicar
            </Link>
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link to={'/concurso/cancelar/' + row.getValue('id')}>Cancelar</Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={deleteAction}>
          Delete
          <DropdownMenuShortcut>⌘⌫</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
