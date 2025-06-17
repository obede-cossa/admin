import AnalyticsCard from '@/components/analytics-card'
import MultipleBarChart from './multibar-chart'

function Analytics() {
  return (
    <div className='grid h-full w-full grid-cols-1 grid-rows-2 gap-2 md:grid-cols-2 md:grid-rows-1 lg:grid-cols-3'>
      <div className='col-span-1 flex flex-col gap-2'>
        <AnalyticsCard
          title='Total de Concursos'
          description='Concursos disponíveis'
          amount='1000'
          trend={{ value: 100, isPositive: true }}
        />

        <AnalyticsCard
          title='Publicados'
          description='Concursos publicados diariamente'
          amount='12'
          trend={{ value: 3, isPositive: true }}
        />

        <AnalyticsCard
          title='Total de Concursos'
          description='Concursos disponíveis'
          amount='10'
          trend={{ value: 10, isPositive: true }}
        />
      </div>
      <div className='col-span-2'>
        <h2 className='text-right font-bold'>
          Performance {new Date().getUTCFullYear()}
        </h2>
        <MultipleBarChart
          data={[
            {
              month: 'Janeiro',
              publicados: 100,
              adjudicados: 50,
              cancelados: 10,
            },
            {
              month: 'Fevereiro',
              publicados: 80,
              adjudicados: 40,
              cancelados: 5,
            },
            { month: 'Março', publicados: 90, adjudicados: 45, cancelados: 8 },
            { month: 'Abril', publicados: 70, adjudicados: 35, cancelados: 6 },
            { month: 'Maio', publicados: 60, adjudicados: 30, cancelados: 4 },
            {
              month: 'Junho',
              publicados: 110,
              adjudicados: 55,
              cancelados: 12,
            },
            { month: 'Julho', publicados: 95, adjudicados: 47, cancelados: 9 },
            { month: 'Agosto', publicados: 85, adjudicados: 42, cancelados: 7 },
            {
              month: 'Setembro',
              publicados: 75,
              adjudicados: 37,
              cancelados: 6,
            },
            {
              month: 'Outubro',
              publicados: 65,
              adjudicados: 32,
              cancelados: 5,
            },
            {
              month: 'Novembro',
              publicados: 105,
              adjudicados: 52,
              cancelados: 11,
            },
            {
              month: 'Dezembro',
              publicados: 115,
              adjudicados: 57,
              cancelados: 13,
            },
          ]}
        />
      </div>
    </div>
  )
}

export default Analytics
