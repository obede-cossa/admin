import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'
import { Button } from '@/components/custom/button'
import { Calendar } from '@/components/ui/calendar'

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
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { useNavigate, useParams } from 'react-router-dom'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import createAdjudicacao from '@/services/concursos/create-adjudicação'
import { toast } from '@/components/ui/use-toast'
import { AxiosError } from 'axios'
import Loader from '@/components/loader'
import { formatDate } from '@/utils/DateUtils'
import { TextEditor } from '@/components/custom/text-editor'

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

export default function AdjudicacaoForm() {
  const { id } = useParams()

  const navigate = useNavigate()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      motivoAdjudicacao: '',
      empresaAdjudicada: '',
      valorPropostaAdjudicado: 0,
      moedaAdjudicado: '',
      concurso_id: id,
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const formData = new FormData()
      Object.entries(values).forEach(([key, value]) => {
        formData.append(
          key,
          value instanceof Date ? formatDate(value) : value.toString()
        )
      })

      await createAdjudicacao(formData)
      toast({
        title: 'Sucesso',
        description: 'Concurso adjudicado com sucesso!',
      })

      form.reset()
      navigate('/concurso/' + id)
    } catch (error: unknown) {
      if (error instanceof AxiosError) {
        toast({
          title: 'Erro',
          description: error.response?.data?.message,
        })

        form.setError('root', {
          message: error.response?.data?.message,
        })
      }
      toast({
        title: 'Erro',
        description: 'Um erro inseperado ocorreu. Por favor, tente novamente!',
      })
      console.error('Failed to create adjudicacao:', error)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Adjudicar</CardTitle>
        <CardDescription>Preencha os detalhes da adjudicação.</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className='h-[calc(90vh)] pb-10 pr-4'>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-8'>
              <FormField
                control={form.control}
                name='motivoAdjudicacao'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Motivo/Detalhes:</FormLabel>

                    <FormControl>
                      <TextEditor
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        ref={field.ref}
                        value={field.value}
                      />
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
                    <FormLabel>Data</FormLabel>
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
                    <FormLabel>Empresa</FormLabel>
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
                    <FormLabel>Valor Proposta</FormLabel>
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
                    <FormLabel>Moeda</FormLabel>
                    <FormControl>
                      <Input placeholder='Enter currency' {...field} />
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
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      disabled={form.formState.isLoading}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder='Selecione a Moeda de Garantia' />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value='mzn'>MZN</SelectItem>
                        <SelectItem value='usd'>USD</SelectItem>
                        <SelectItem value='eur'>EUR</SelectItem>
                        <SelectItem value='zar'>ZAR</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <input type='hidden' {...form.register('concurso_id')} />
            </form>
            <CardFooter className='mt-4'>
              <CardDescription>
                {form.formState.errors.root?.message}
              </CardDescription>
              <Button type='submit' onClick={form.handleSubmit(onSubmit)}>
                {form.formState.isSubmitting ? <Loader /> : 'Submeter'}
              </Button>
            </CardFooter>
          </Form>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
