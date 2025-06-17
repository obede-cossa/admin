import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'
import { Button } from '@/components/custom/button'
import { Calendar } from '@/components/ui/calendar'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { cn } from '@/lib/utils'
import { CalendarIcon } from 'lucide-react'
import { format } from 'date-fns'
// import { createAdjudicacao } from '../app/actions'
import { ScrollArea } from '@/components/ui/scroll-area'

const formSchema = z.object({
  motivoAdjudicacao: z.string().min(1, 'Motivo is required'),
  dataAdjudicacao: z.date({
    required_error: 'Data Adjudicacao is required',
  }),
  empresaAdjudicada: z.string().min(1, 'Empresa Adjudicada is required'),
  valorPropostaAdjudicado: z.number().positive('Value must be positive'),
  moedaAdjudicado: z.string().min(1, 'Moeda is required'),
  concurso_id: z.string(),
})

type AdjudicacaoFormProps = {
  concurso_id: string
}

export function AdjudicacaoForm({ concurso_id }: AdjudicacaoFormProps) {
  const [open, setOpen] = useState(false)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      motivoAdjudicacao: '',
      empresaAdjudicada: '',
      valorPropostaAdjudicado: 0,
      moedaAdjudicado: '',
      concurso_id: concurso_id,
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      console.log(values)
      setOpen(false)
      form.reset()
    } catch (error) {
      console.error('Failed to create adjudicacao:', error)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className='max-h-[90vh] overflow-hidden sm:max-w-[425px]'>
        <DialogHeader>
          <DialogTitle>Create Adjudicacao</DialogTitle>
          <DialogDescription>
            Fill in the details for the new adjudicacao.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <ScrollArea className='h-[calc(90vh-180px)] pr-4'>
            <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-8'>
              <FormField
                control={form.control}
                name='motivoAdjudicacao'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Motivo Adjudicacao</FormLabel>
                    <FormControl>
                      <Input placeholder='Enter motivo' {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='dataAdjudicacao'
                render={({ field }) => (
                  <FormItem className='flex flex-col'>
                    <FormLabel>Data Adjudicacao</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={'outline'}
                            className={cn(
                              'w-[240px] pl-3 text-left font-normal',
                              !field.value && 'text-muted-foreground'
                            )}
                          >
                            {field.value ? (
                              format(field.value, 'PPP')
                            ) : (
                              <span>Pick a date</span>
                            )}
                            <CalendarIcon className='ml-auto h-4 w-4 opacity-50' />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className='w-auto p-0' align='start'>
                        <Calendar
                          mode='single'
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) =>
                            date > new Date() || date < new Date('1900-01-01')
                          }
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='empresaAdjudicada'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Empresa Adjudicada</FormLabel>
                    <FormControl>
                      <Input placeholder='Enter empresa' {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='valorPropostaAdjudicado'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Valor Proposta Adjudicado</FormLabel>
                    <FormControl>
                      <Input
                        type='number'
                        placeholder='Enter value'
                        {...field}
                        onChange={(e) =>
                          field.onChange(parseFloat(e.target.value))
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='moedaAdjudicado'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Moeda Adjudicado</FormLabel>
                    <FormControl>
                      <Input placeholder='Enter currency' {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <input type='hidden' {...form.register('concurso_id')} />
            </form>
          </ScrollArea>
          <DialogFooter className='mt-4'>
            <Button type='submit' onClick={form.handleSubmit(onSubmit)}>
              Submit
            </Button>
          </DialogFooter>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
