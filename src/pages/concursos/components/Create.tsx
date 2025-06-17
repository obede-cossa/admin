/**
 Fields
 * Empresa - Input Select 
 * titulo - input
 * conteudo - Markdown text editor
 * img - File Selector / write link (both)
 * hasGarantiaBancaria - if true - valorGarantiaBancaria : input number
 * concorrentesElegiveis - textarea
 * tipoProduto - input
 * isLimited - checkbox or switch
 * categoria - dropdown
 * dataPublicacao - DatePicker
 * dataTermino - DatePicker > dataPublicacao
 * valorCaderno - input number
 * referencia - input
 * lote - input
 */

// import { format } from 'date-fns'
import { Button } from '@/components/custom/button'
import { TextEditor } from '@/components/custom/text-editor'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Textarea } from '@/components/ui/textarea'
import { concursosSchema, FormDataConcurso } from '@/schemas/concursos-schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { ChevronDown, InfoIcon, PlusCircleIcon } from 'lucide-react'
import { useForm } from 'react-hook-form'
// import ImageInserter from './custom/ImageInserter'
import Loader from '@/components/loader'
import { useEffect, useState } from 'react'
import createConcurso from '@/services/concursos/create-concurso'
import { formatDate } from '@/utils/DateUtils'
import getCategorias, { Categoria } from '@/services/concursos/get-categorias'
import { toast } from '@/components/ui/use-toast'

function Create() {
  const form = useForm<FormDataConcurso>({
    resolver: zodResolver(concursosSchema),
    defaultValues: {
      titulo: 'Concurso Empresarial',
      empresa: 'Empresa A',
    },
  })
  const [categorias, setCategorias] = useState<Categoria[]>([])

  useEffect(() => {
    setCategorias(getCategorias(30, 'concurso'))
  }, [])

  useEffect(() => {
    console.log(form.formState.errors)
  }, [form.formState])

  async function onSubmit() {
    try {
      const formData = new FormData()

      const fields = form.getValues()
      // Append all fields to FormData
      const keys = Object.keys(fields) as (keyof FormDataConcurso)[]

      keys.forEach((key) => {
        formData.append(key, fields[key] as string | Blob)
      })

      formData.append(
        'hasGarantiaBancaria',
        Number(fields.valorGarantiaBancaria) > 0 ? '1' : '0'
      )

      parseBooleanToFormData(formData, 'isLimited')
      parseBooleanToFormData(formData, 'novo')

      parseToDateFormData(formData, 'dataPublicacao')
      parseToDateFormData(formData, 'dataTermino')

      await createConcurso(formData)

      toast({
        title: 'Criado!',
        description: 'Concurso criado com sucesso!',
        variant: 'default',
      })

      form.reset()
    } catch (error: any) {
      form.setError('root', {
        message: error.message,
      })
      toast({
        title: 'Erro!',
        description: 'Um erro ocorreu: ' + error.message,
        variant: 'destructive',
      })
    }
  }
  return (
    <div className='mx-auto max-w-3xl'>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          encType='multipart/form-data'
        >
          <FormField
            control={form.control}
            name='titulo'
            render={({ field }) => (
              <FormItem className='my-2 md:w-full'>
                <FormLabel className='text-lg'>Titulo:</FormLabel>
                <FormControl>
                  <Input
                    placeholder='Concurso de ....'
                    type='text'
                    className=''
                    {...field}
                    disabled={form.formState.isLoading}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='empresa'
            render={({ field }) => (
              <FormItem className='my-2 md:w-full'>
                <FormLabel className='text-lg' htmlFor='empresa'>
                  Empresa
                </FormLabel>
                <Input
                  placeholder='....'
                  type='text'
                  {...field}
                  disabled={form.formState.isLoading}
                />
                <FormMessage />
              </FormItem>
            )}
          />

          <Separator className='my-4' />

          <div className='flex flex-wrap items-center justify-between'>
            <FormField
              control={form.control}
              name='type'
              render={({ field }) => (
                <FormItem className='my-2 max-w-64 md:w-full'>
                  <FormLabel className='' htmlFor='tipoConcurso'>
                    Tipo De Concurso
                  </FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    disabled={form.formState.isLoading}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder='Selecione o tipo de concurso' />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value='Público'>Público</SelectItem>
                      <SelectItem value='Privado'>Privado</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Separator orientation='vertical' />

            <FormField
              control={form.control}
              name='categoria'
              render={({ field }) => (
                <FormItem className='my-2 max-w-64 md:w-full'>
                  <FormLabel className='' htmlFor='categoria'>
                    Categoria
                  </FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    disabled={form.formState.isLoading}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder='Selecione a categoria do concurso' />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {categorias.map((val) => (
                        <SelectItem key={val.name} value={`${val.id}`}>
                          {val.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormItem>
              )}
            />

            <Separator orientation='vertical' />

            <FormField
              control={form.control}
              name='tipoProduto'
              render={({ field }) => (
                <FormItem className='my-2 max-w-64 md:w-full'>
                  <FormLabel className=''>Objecto do Concurso:</FormLabel>
                  <FormControl>
                    <Input
                      placeholder=''
                      type='text'
                      className=''
                      {...field}
                      disabled={form.formState.isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name='isLimited'
              render={({ field }) => (
                <FormItem className='my-2 max-w-64 md:w-full'>
                  <FormControl>
                    <div className='flex items-start gap-2'>
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          disabled={form.formState.isLoading}
                        />
                      </FormControl>
                      <div className='grid grow gap-2'>
                        <FormLabel htmlFor='checkbox-10'>É limitado </FormLabel>
                        <p
                          id='checkbox-08-description'
                          className='text-xs text-muted-foreground'
                        >
                          Concursos limitados têm ...
                        </p>
                      </div>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <Separator />

          <Separator />

          <div className='my-8'>
            <h3 className='text-lg font-bold'>Detalhes: </h3>
            <FormField
              control={form.control}
              name='conteudo'
              render={({ field }) => (
                <FormItem>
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
          </div>

          <FormField
            control={form.control}
            name='concorrentesElegiveis'
            render={({ field }) => (
              <FormItem className='my-2 md:w-full'>
                <Label htmlFor='concorrentesElegiveis' className='text-lg'>
                  Concorrentes Elegiveis
                </Label>
                <FormControl>
                  <Textarea
                    id='concorrentesElegiveis'
                    className='border-transparent bg-muted shadow-none'
                    placeholder='Indica os concorrentes elegíveis'
                    disabled={form.formState.isLoading}
                    {...field}
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          <Separator />

          <div className='my-8 flex flex-wrap items-center justify-evenly'>
            <FormField
              control={form.control}
              name='dataPublicacao'
              render={({ field }) => (
                <FormItem className='flex flex-col'>
                  <FormLabel>Data de Publicação</FormLabel>
                  <Input type='datetime-local' {...field} />

                  {/* <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant={"outline"}
                        className={cn(
                          "w-[240px] pl-3 text-left font-normal",
                          !field.value && "text-muted-foreground"
                        )}
                      >
                        {field.value ? (
                          format(field.value, "PPP")
                        ) : (
                          <span>Pick a date</span>
                        )}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={field.onChange}
                      disabled={(date) =>
                        date < new Date("2023-01-01")
                      }
                      initialFocus
                    />
                  </PopoverContent>
                </Popover> */}
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name='dataTermino'
              render={({ field }) => (
                <FormItem className='flex flex-col'>
                  <FormLabel>Data de Término</FormLabel>
                  <Input type='datetime-local' {...field} />
                  {/* <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant={"outline"}
                        className={cn(
                          "w-[240px] pl-3 text-left font-normal",
                          !field.value && "text-muted-foreground"
                        )}
                      >
                        {field.value ? (
                          format(field.value, "PPP")
                        ) : (
                          <span>Pick a date</span>
                        )}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={field.onChange}
                      disabled={(date) =>
                       date < new Date("2023-01-01")
                      }
                      initialFocus
                    />
                  </PopoverContent>
                </Popover> */}
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <Separator />

          <div className='flex items-center justify-between'>
            <FormField
              control={form.control}
              name='referencia'
              render={({ field }) => (
                <FormItem className='my-2 md:w-full'>
                  <FormLabel className='text-lg'>Referência:</FormLabel>
                  <FormControl>
                    <Input
                      placeholder='Ex: 1x-slaw'
                      type='text'
                      disabled={form.formState.isLoading}
                      className=''
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name='lote'
              render={({ field }) => (
                <FormItem className='my-2 md:w-full'>
                  <FormLabel className='text-lg'>Lote:</FormLabel>
                  <FormControl>
                    <Input
                      placeholder='Ex: 1'
                      type='number'
                      disabled={form.formState.isLoading}
                      className=''
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name='valorGarantiaBancaria'
            render={({ field }) => (
              <FormItem className='my-4 md:w-full'>
                <FormLabel className='text-lg'>Garantia Bancária</FormLabel>
                <FormControl>
                  <div className='flex rounded-lg shadow-sm shadow-black/5'>
                    <Input
                      {...field}
                      id='input-18'
                      className='-me-px rounded-e-none shadow-none focus-visible:z-10'
                      placeholder='Valor da garantia bancária'
                      type='text'
                      disabled={form.formState.isLoading}
                    />
                    <div className='relative inline-flex'>
                      <select
                        className='peer inline-flex h-full appearance-none items-center rounded-none rounded-e-lg border border-input bg-background pe-8 ps-3 text-sm text-muted-foreground transition-shadow hover:bg-accent hover:text-accent-foreground focus:z-10 focus-visible:border-ring focus-visible:text-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/20 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50'
                        aria-label='Moeda de Garantia'
                        onChange={(e) => {
                          form.setValue('moedaGarantia', e.target.value)
                        }}
                        disabled={form.formState.isLoading}
                      >
                        <option value='mzn'>MZN</option>
                        <option value='usd'>USD</option>
                        <option value='mt'>MT</option>
                      </select>
                      <span className='pointer-events-none absolute inset-y-0 end-0 z-10 flex h-full w-9 items-center justify-center text-muted-foreground/80 peer-disabled:opacity-50'>
                        <ChevronDown
                          size={16}
                          strokeWidth={2}
                          aria-hidden='true'
                          role='img'
                        />
                      </span>
                    </div>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='valorCaderno'
            render={({ field }) => (
              <FormItem className='my-4 md:w-full'>
                <FormLabel className='text-lg'>
                  Valor do Caderno de Encargos:
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder=''
                    type='number'
                    className=''
                    {...field}
                    disabled={form.formState.isLoading}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='novo'
            render={({ field }) => (
              <FormItem className='my-4 w-full rounded-lg bg-slate-800 p-8'>
                <FormControl>
                  <div className='flex items-start gap-2'>
                    <FormControl>
                      <Checkbox
                        id='checkbox-10'
                        checked={field.value}
                        onCheckedChange={(e) => {
                          console.log(e)
                          field.onChange(e)
                        }}
                        disabled={form.formState.isLoading}
                      />
                    </FormControl>
                    <div className='grid grow gap-2'>
                      <FormLabel htmlFor='checkbox-10'>
                        Declarar como Novo{' '}
                      </FormLabel>
                      <p
                        id='checkbox-08-description'
                        className='text-xs text-muted-foreground'
                      >
                        Quando declarado como novo, vai aparecer no topo de
                        todas as pesquisas
                      </p>
                    </div>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className='my-8 flex flex-col items-end gap-4'>
            <Button type='submit' size='lg' className='flex items-center gap-4'>
              {form.formState.isSubmitting ? (
                <Loader />
              ) : (
                <>
                  <PlusCircleIcon />
                  Criar Concurso
                </>
              )}
            </Button>

            {form.formState.errors.root && (
              <div className='flex w-full items-center justify-center gap-2 py-1 text-center font-bold text-red-700'>
                {form.formState.errors.root?.message} <InfoIcon />
              </div>
            )}
          </div>
        </form>
      </Form>
    </div>
  )
}

export function parseToDateFormData(formData: FormData, key: string) {
  const rawValue = formData.get(key)
  if (typeof rawValue === 'string') {
    const dateValue = new Date(rawValue)
    formData.set(key, formatDate(dateValue))
  } else {
    formData.set(key, formatDate(new Date())) // Fallback if the value is not a string
  }
}

export function parseBooleanToFormData(formData: FormData, key: string) {
  if (!formData.get(key)) return formData.set(key, '0')

  return formData.set(key, '1')
}

export default Create
