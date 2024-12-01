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

// import TextEditor from "@/components/custom/text-editor"
import { InputDatePicker } from '@/components/custom/datepicker'
import {TextEditor} from '@/components/custom/text-editor'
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
import { concursosSchema } from '@/schemas/concursos-schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { ChevronDown } from 'lucide-react'
import { useForm } from 'react-hook-form'

const empresas = ['Empresa A', 'Empresa B', 'Empresa C']

function Create() {
  const form = useForm({
    resolver: zodResolver(concursosSchema),
  })

  function onSubmit() {}
  return (
    <div className='mx-auto max-w-3xl'>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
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
                <Label className='text-lg' htmlFor='empresa'>
                  Empresa
                </Label>
                <Select
                  {...field}
                  onValueChange={(value) =>
                    form.register('empresa').onChange({ target: { value } })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder='Select a company' />
                  </SelectTrigger>
                  <SelectContent>
                    {empresas.map((empresa) => (
                      <SelectItem key={empresa} value={empresa}>
                        {empresa}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormItem>
            )}
          />

          <Separator className='my-4' />

          <div className='flex flex-wrap items-center justify-between'>
            <FormField
              control={form.control}
              name='tipoConcurso'
              render={({ field }) => (
                <FormItem className='my-2 max-w-64 md:w-full'>
                  <Label className='' htmlFor='tipoConcurso'>
                    Tipo De Concurso
                  </Label>
                  <Select
                    {...field}
                    onValueChange={(value) =>
                      form
                        .register('tipoConcurso')
                        .onChange({ target: { value } })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder='Selecione o tipo de concurso' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='Público'>Público</SelectItem>
                      <SelectItem value='Privado'>Privado</SelectItem>
                    </SelectContent>
                  </Select>
                </FormItem>
              )}
            />
            <Separator orientation='vertical' />

            <FormField
              control={form.control}
              name='categoria'
              render={({ field }) => (
                <FormItem className='my-2 max-w-64 md:w-full'>
                  <Label className='' htmlFor='categoria'>
                    Categoria
                  </Label>
                  <Select
                    {...field}
                    onValueChange={(value) =>
                      form.register('categoria').onChange({ target: { value } })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder='Selecione a categoria do concurso' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='Público'>Saúde</SelectItem>
                      <SelectItem value='Privado'>Desporto</SelectItem>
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
                  <FormLabel className=''>Tipo de produto:</FormLabel>
                  <FormControl>
                    <Input placeholder='' type='text' className='' {...field} />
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
                    
                  <div className="flex items-start gap-2">
                    <Checkbox {...field} id="checkbox-10" aria-describedby="checkbox-10-description" />
                    <div className="grid grow gap-2">
                        <Label htmlFor="checkbox-10">
                        É limitado{" "}

                        </Label>
                        <p id="checkbox-08-description" className="text-xs text-muted-foreground">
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

          <div className='flex flex-col gap-8 p-6 md:flex-row'>
            <div className='h-96 w-96'>
              <img
                src='/images/placeholder.svg'
                alt='Image do Concurso'
                className='h-full w-full object-cover'
              />
            </div>
            <div>
              <FormField
                control={form.control}
                name='img'
                render={({ field }) => (
                  <FormItem className='my-2 max-w-64 md:w-full'>
                    <FormLabel className=''>Insira uma imagem:</FormLabel>
                    <FormControl>
                      <Input type='file' className='' {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Separator />

              <FormField
                control={form.control}
                name='img'
                render={({ field }) => (
                  <FormItem className='my-2 max-w-64 md:w-full'>
                    <FormLabel className=''>URL:</FormLabel>
                    <FormControl>
                      <Input type='text' className='' {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>

          <Separator />

          <div className='my-8'>
            <h3 className='text-lg font-bold'>Detalhes: </h3>
            <TextEditor />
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
                    placeholder='Leave a comment'
                    {...field}
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          <Separator />

          <div className='my-4 flex items-center justify-start gap-20'>
            <FormField
              control={form.control}
              name='dataPublicacao'
              render={({ field }) => (
                <FormItem className='my-2 max-w-64 md:w-full'>
                  <FormLabel className='text-lg'>Data da Publicação</FormLabel>
                  <FormControl>
                    <InputDatePicker {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name='dataTermino'
              render={({ field }) => (
                <FormItem className='my-2 max-w-64 md:w-full'>
                  <FormLabel className='text-lg'>Data do Termino</FormLabel>
                  <FormControl>
                    <InputDatePicker {...field} />
                  </FormControl>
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
              name='Lote'
              render={({ field }) => (
                <FormItem className='my-2 md:w-full'>
                  <FormLabel className='text-lg'>Lote:</FormLabel>
                  <FormControl>
                    <Input
                      placeholder='Ex: 1'
                      type='number'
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
            name='garantiaBancaria'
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
                    />
                    <div className='relative inline-flex'>
                      <select
                        className='peer inline-flex h-full appearance-none items-center rounded-none rounded-e-lg border border-input bg-background pe-8 ps-3 text-sm text-muted-foreground transition-shadow hover:bg-accent hover:text-accent-foreground focus:z-10 focus-visible:border-ring focus-visible:text-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/20 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50'
                        aria-label='Moeda de Garantia'
                      >
                        <option>MZN</option>
                        <option>USD</option>
                        <option>MT</option>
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
                <FormLabel className='text-lg'>Valor do Caderno de Encargos:</FormLabel>
                <FormControl>
                  <Input
                    placeholder=''
                    type='number'
                    className=''
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

        </form>
      </Form>
    </div>
  )
}

export default Create
