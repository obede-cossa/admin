import { Row } from '@tanstack/react-table'
import { useState } from 'react'
import { FormValues, PlanForm } from './plan-change-form'
import { Button } from '@/components/custom/button'
import { Replace } from 'lucide-react'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { toast } from '@/components/ui/use-toast'

interface Props<TData> {
  row: Row<TData>
}

function AlterPlanDialog<TData>({ row }: Props<TData>) {
  const [isOpen, setIsOpen] = useState(false)

  const handleSubmit = (data: FormValues) => {
    console.log(data)
    setIsOpen(false)
    toast({
      title: 'Alteração realizada com sucesso',
      description: 'A alteração foi realizada com sucesso',
      duration: 5000,
    })
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant='ghost' size='icon' className='size-8'>
          <Replace className='size-4' />
        </Button>
      </DialogTrigger>
      <DialogContent className='size-fit'>
        <DialogHeader>
          <DialogTitle>Alterar Plano</DialogTitle>
          <DialogDescription>
            Alteração do plano de subscrição da entidade:{' '}
            <span className='underline'>{row.getValue('user_name')}</span>
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className='h-96 w-full rounded-md px-4'>
          <PlanForm
            onSubmit={handleSubmit}
            values={{
              end_date: row.getValue('end_date'),
              plan: row.getValue('plan'),
            }}
          />
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}

export default AlterPlanDialog
