import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'
import { Button } from '@/components/custom/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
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
import { toast } from '@/components/ui/use-toast'
import { AxiosError } from 'axios'
import Loader from '@/components/loader'
import { TextEditor } from '@/components/custom/text-editor'
import createCancelamento from '@/services/concursos/cancel-concurso'

const formSchema = z.object({
  motivoCancelamento: z.string().min(1, 'Motivo is required'),
  concurso_id: z.string(),
})

export default function CancelarForm() {
  const { id } = useParams()

  const navigate = useNavigate()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      concurso_id: id,
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const formData = new FormData()
      Object.entries(values).forEach(([key, value]) => {
        formData.append(key, value)
      })

      await createCancelamento(formData)
      toast({
        title: 'Sucesso',
        description: 'Concurso cancelado com sucesso!',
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
      console.error('Failed to create cancelamento:', error)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Cancelar</CardTitle>
        <CardDescription>Preencha os detalhes do cancelamento.</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className='h-[calc(90vh)] pb-10 pr-4'>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-8'>
              <FormField
                control={form.control}
                name='motivoCancelamento'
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
