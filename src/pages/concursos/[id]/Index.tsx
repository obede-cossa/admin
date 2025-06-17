import { Button } from '@/components/custom/button'
import { Concurso, ErrorProps } from '@/types/types'
import {
  formatCurrency,
  SupportedCurrency,
  ToMarkdownParser,
} from '@/utils/StringUtils'
import { ArrowRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dispatch, SetStateAction, useEffect, useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { getConcurso } from '@/services/concursos/get-concursos'
import Loader from '@/components/loader'
import AdjucacaoPreviewer from './components/adjudicacao-previewer'

function CompleteView() {
  const [activeTab, setActiveTab] = useState('details')
  const { id } = useParams()
  const [isLoading, setIsLoading]: [
    boolean,
    Dispatch<SetStateAction<boolean>>,
  ] = useState<boolean>(true)
  const [data, setData]: [Concurso, Dispatch<SetStateAction<Concurso>>] =
    useState<Concurso>({})
  const [error, setError]: [ErrorProps, Dispatch<SetStateAction<ErrorProps>>] =
    useState<ErrorProps>({ hasError: false, message: '' })

  async function get() {
    setIsLoading(true)
    if (data?.id) return setIsLoading(false)
    try {
      const res = await getConcurso(
        { id: id || '-1' },
        {
          setError,
          fetchError: 'Erro ao buscar o concurso',
          nullError: 'Nenhum concurso encontrado',
        }
      )
      setData(res as Concurso)
    } catch (error: unknown) {
      console.error('Failed to fetch concursos', error)
      setError({ hasError: true, message: 'Erro ao buscar o concurso' })
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    get()
  }, [])

  return (
    <div className='h-full w-full overflow-y-auto'>
      {isLoading && !error.hasError && <Loader />}

      {error.hasError && <h1>Erro ao buscar concurso</h1>}

      {data && !error.hasError && !isLoading && (
        <>
          <div className='container mx-auto px-4 py-8'>
            {data.isAdjudicado === 1 && (
              <AdjucacaoPreviewer
                data={data.adjudicacao!}
                title={data.titulo!}
              />
            )}

            <div className='grid grid-cols-1 gap-8 lg:grid-cols-2'>
              <Card className='col-span-1 lg:col-span-2'>
                <CardHeader>
                  <CardTitle className='text-3xl font-bold'>
                    {data.titulo}
                  </CardTitle>
                  <div className='mt-4 flex flex-wrap items-center justify-between gap-2'>
                    <Badge variant='secondary'>
                      {data.novo ? 'Novo' : 'Existente'}
                    </Badge>
                    <div className='flex gap-2'>
                      <Button asChild variant='outline'>
                        <Link
                          to={
                            import.meta.env.VITE_CONCURSOS_PATH +
                            '/concurso/' +
                            data.id
                          }
                        >
                          <ArrowRight className='mr-2 h-4 w-4' />
                          Abrir no sistema
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              <Card>
                <CardContent className='p-6'>
                  <div className='aspect-square overflow-hidden rounded-lg bg-gray-100'>
                    <img
                      src={
                        (data.img &&
                          import.meta.env.VITE_BACKEND_PATH + data.img) ||
                        '/images/placeholder.svg?height=600&width=600'
                      }
                      alt='Imagem do Concurso'
                      className='h-full w-full object-cover object-center'
                    />
                  </div>
                </CardContent>
              </Card>

              <div className='space-y-6'>
                <Card>
                  <CardHeader>
                    <CardTitle>Informações Gerais</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <dl className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                      <div>
                        <dt className='font-semibold text-gray-700'>Empresa</dt>
                        <dd className='mt-1'>
                          <Link
                            to='#'
                            className='text-blue-600 hover:underline'
                          >
                            {data.empresa}
                          </Link>
                        </dd>
                      </div>
                      <div>
                        <dt className='font-semibold text-gray-700'>
                          Referência
                        </dt>
                        <dd className='mt-1 text-accent'>
                          {data.referencia || 'N/A'}
                        </dd>
                      </div>
                      <div>
                        <dt className='font-semibold text-gray-700'>
                          Tipo de Produto
                        </dt>
                        <dd className='mt-1 text-accent'>
                          {data.tipoProduto || 'N/A'}
                        </dd>
                      </div>
                      <div>
                        <dt className='font-semibold text-gray-700'>Lote</dt>
                        <dd className='mt-1 text-accent'>
                          {data.lote || 'N/A'}
                        </dd>
                      </div>
                    </dl>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Prazos</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className='flex justify-between'>
                      <dl className='text-center'>
                        {/* <AlarmClock className="h-8 w-8 mx-auto mb-2" /> */}
                        <dt className='font-medium text-gray-500'>
                          Data de Publicação
                        </dt>
                        <dd className='mt-1'>
                          {new Date(data.dataPublicacao || '').toUTCString()}
                        </dd>
                      </dl>
                      <dl className='text-center'>
                        {/* <AlarmClockMinus className="h-8 w-8 mx-auto mb-2" /> */}
                        <dt className='font-medium text-gray-500'>
                          Data de Término
                        </dt>
                        <dd className='mt-1'>
                          {new Date(data.dataTermino || '').toUTCString()}
                        </dd>
                      </dl>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Detalhes Financeiros</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <dl className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                      <div>
                        <dt className='font-medium text-gray-500'>
                          Valor do Caderno
                        </dt>
                        <dd className='mt-1'>
                          {formatCurrency(data.valorCaderno || 0, 'MZN')}
                        </dd>
                      </div>
                      <div>
                        <dt className='font-medium text-gray-500'>
                          Garantia Bancária
                        </dt>
                        <dd className='mt-1'>
                          {data.hasGarantiaBancaria
                            ? `${formatCurrency(data.valorGarantiaBancaria || 0, (data.moedaGarantia as SupportedCurrency) || 'MZN')}`
                            : 'Não requerida'}
                        </dd>
                      </div>
                    </dl>
                  </CardContent>
                </Card>
                {/* 
          <Card>
            <CardHeader>
              <CardTitle>Categoria</CardTitle>
            </CardHeader>
            <CardContent>
              <Link to={`/concursos/categorias/${data.categoria?.name}`} className="flex items-center">
                <ArrowDownWideNarrow className="h-6 w-6 text-yellow-500 mr-2" />
                <span>{data.categoria?.name || 'N/A'}</span>
              </Link>
            </CardContent>
          </Card> */}

                <Card>
                  <CardHeader>
                    <CardTitle>Estado do Concurso</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <dl className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                      <div>
                        <dt className='font-medium text-gray-500'>Cancelado</dt>
                        <dd className='mt-1'>
                          {data.isCanceled ? 'Sim' : 'Não'}
                        </dd>
                      </div>
                      <div>
                        <dt className='font-medium text-gray-500'>
                          Adjudicado
                        </dt>
                        <dd className='mt-1'>
                          {data.isAdjudicado ? 'Sim' : 'Não'}
                        </dd>
                      </div>
                      <div>
                        <dt className='font-medium text-gray-500'>Limitado</dt>
                        <dd className='mt-1'>
                          {data.isLimited ? 'Sim' : 'Não'}
                        </dd>
                      </div>
                    </dl>
                  </CardContent>
                </Card>
              </div>

              <Card className='col-span-1 lg:col-span-2'>
                <CardHeader>
                  <CardTitle>Conteúdo e Elegibilidade</CardTitle>
                </CardHeader>
                <CardContent>
                  <Tabs value={activeTab} onValueChange={setActiveTab}>
                    <TabsList>
                      <TabsTrigger value='details'>
                        Detalhes do Concurso
                      </TabsTrigger>
                      <TabsTrigger value='eligibility'>
                        Elegibilidade
                      </TabsTrigger>
                    </TabsList>
                    <TabsContent value='details'>
                      <article className='prose prose-stone prose-invert max-w-none prose-pre:bg-transparent prose-pre:text-primary'>
                        <ToMarkdownParser>{data.conteudo}</ToMarkdownParser>
                      </article>
                    </TabsContent>
                    <TabsContent value='eligibility'>
                      <p>
                        {data.concorrentesElegiveis ||
                          'Informação não disponível'}
                      </p>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default CompleteView
