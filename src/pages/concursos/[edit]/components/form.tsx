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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { FormDataEditConcurso } from '@/schemas/concursos-schema'
import getCategorias from '@/services/concursos/get-categorias'
import { UseFormReturn } from 'react-hook-form'
import { TextEditor } from '@/components/custom/text-editor'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Button } from '@/components/custom/button'
import { CalendarIcon, ChevronDown, InfoIcon, SaveIcon } from 'lucide-react'
import { format } from 'date-fns'
import { Calendar } from '@/components/ui/calendar'
import { cn } from '@/lib/utils'
import Loader from '@/components/loader'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'

function FormFields({
  form,
  onSubmit,
}: {
  form: UseFormReturn<FormDataEditConcurso>
  onSubmit: (data: FormDataEditConcurso) => void
}) {
  return (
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
                    {getCategorias(100, 'concurso').map((val) => (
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
                      selected={
                        typeof field.value === 'string'
                          ? new Date(field.value)
                          : field.value
                      }
                      onSelect={field.onChange}
                      disabled={(date) => date < new Date('2023-01-01')}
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
            name='dataTermino'
            render={({ field }) => (
              <FormItem className='flex flex-col'>
                <FormLabel>Data de Término</FormLabel>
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
                      selected={
                        typeof field.value === 'string'
                          ? new Date(field.value)
                          : field.value
                      }
                      onSelect={field.onChange}
                      disabled={(date) => date < new Date('2023-01-01')}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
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
          name='estado'
          render={({ field }) => (
            <FormItem className='space-y-3'>
              <FormLabel>Estado do concurso</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className='flex flex-col space-y-1'
                >
                  <FormItem className='flex items-center space-x-3 space-y-0'>
                    <FormControl>
                      <RadioGroupItem value='adjudicado' />
                    </FormControl>
                    <FormLabel className='font-normal'>Adjudicado</FormLabel>
                  </FormItem>
                  <FormItem className='flex items-center space-x-3 space-y-0'>
                    <FormControl>
                      <RadioGroupItem value='cancelado' />
                    </FormControl>
                    <FormLabel className='font-normal'>Cancelado</FormLabel>
                  </FormItem>
                  <FormItem className='flex items-center space-x-3 space-y-0'>
                    <FormControl>
                      <RadioGroupItem value='existente' />
                    </FormControl>
                    <FormLabel className='font-normal'>Existente</FormLabel>
                  </FormItem>
                </RadioGroup>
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
                      Quando declarado como novo, vai aparecer no topo de todas
                      as pesquisas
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
            {form.formState.isLoading ? (
              <Loader />
            ) : (
              <>
                <SaveIcon />
                Salvar Concurso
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
  )
}

export default FormFields
