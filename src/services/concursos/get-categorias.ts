export interface Categoria {
  icon: string
  name: string
  link: string
  type: string
  img?: string
  id: number
}

const categorias: Categoria[] = [
  {
    id: 1,
    icon: 'Briefcase',
    name: 'Saúde',
    link: '/concursos/categorias/saude',
    type: 'concurso',
    img: 'public healthcare in Mozambique.png',
  },
  {
    id: 2,
    icon: 'School',
    name: 'Educação',
    link: '/concursos/categorias/educacao',
    type: 'concurso',
    img: 'education in Mozambique.png',
  },
  {
    id: 3,
    icon: 'HardHat',
    name: 'Engenharia',
    link: '/concursos/categorias/engenharia',
    type: 'concurso',
  },
  {
    id: 4,
    icon: 'Cpu',
    name: 'Tecnologia da Informação',
    link: '/concursos/categorias/tecnologia-da-informacao',
    type: 'concurso',
  },
  {
    id: 5,
    icon: 'DollarSign',
    name: 'Finanças',
    link: '/concursos/categorias/financas',
    type: 'concurso',
  },
  {
    id: 6,
    icon: 'Shield',
    name: 'Segurança Pública',
    link: '/concursos/categorias/seguranca-publica',
    type: 'concurso',
  },
  {
    id: 7,
    icon: 'Bean',
    name: 'Agricultura',
    link: '/concursos/categorias/agricultura',
    type: 'concurso',
    img: 'Agriculture in Mozambique.png',
  },
  {
    id: 8,
    icon: 'TreePine',
    name: 'Serviços Ambientais',
    link: '/concursos/categorias/servicos-ambientais',
    type: 'concurso',
  },
  {
    id: 9,
    icon: 'Book',
    name: 'Serviços Jurídicos',
    link: '/concursos/categorias/servicos-juridicos',
    type: 'concurso',
  },
  {
    id: 10,
    icon: 'Home',
    name: 'Administração Pública',
    link: '/concursos/categorias/administracao-publica',
    type: 'concurso',
    img: 'public administration in Mozambique.png',
  },
  {
    id: 11,
    icon: 'Factory',
    name: 'Indústria',
    link: '/concursos/categorias/industria',
    type: 'concurso',
  },
  {
    id: 12,
    icon: 'ShoppingBag',
    name: 'retalho',
    link: '/concursos/categorias/retalho',
    type: 'concurso',
  },
  {
    id: 13,
    icon: 'Hotel',
    name: 'Hotelaria',
    link: '/concursos/categorias/hotelaria',
    type: 'concurso',
  },
  {
    id: 14,
    icon: 'PhoneCall',
    name: 'Telecomunicações',
    link: '/concursos/categorias/telecomunicacoes',
    type: 'concurso',
  },
  {
    id: 15,
    icon: 'Building',
    name: 'Construção',
    link: '/concursos/categorias/construcao',
    type: 'concurso',
    img: 'construction on the capital of Mozambique.png',
  },
  {
    id: 16,
    icon: 'CreditCard',
    name: 'Bancário e Financeiro',
    link: '/concursos/categorias/bancario-e-financeiro',
    type: 'concurso',
  },
  {
    id: 17,
    icon: 'Truck',
    name: 'Transporte',
    link: '/concursos/categorias/transporte',
    type: 'concurso',
    img: 'Toyota Hiace and Coaster cars in Mozambique.png',
  },
  {
    id: 18,
    icon: 'Plane',
    name: 'Turismo',
    link: '/concursos/categorias/turismo',
    type: 'concurso',
    img: 'Tourism in Mozambique.png',
  },
  {
    id: 19,
    icon: 'Home',
    name: 'Imobiliário',
    link: '/concursos/categorias/imobiliario',
    type: 'concurso',
  },
  {
    id: 20,
    icon: 'Megaphone',
    name: 'Marketing e Publicidade',
    link: '/concursos/categorias/marketing-e-publicidade',
    type: 'concurso',
  },
  {
    id: 21,
    icon: 'Utensils',
    name: 'Catering',
    link: '/concursos/categorias/catering',
    type: 'concurso',
  },
  {
    id: 22,
    icon: 'Bolt',
    name: 'Serviços Técnicos',
    link: '/concursos/categorias/servicos-tecnicos',
    type: 'concurso',
  },
  //outros
  {
    id: 26,
    icon: 'Home',
    name: 'Outros',
    link: '/concursos/categorias/outros',
    type: 'concurso',
  },
]

export default function getCategorias(
  limit: number,
  type: string
): Categoria[] {
  const arr: Categoria[] = categorias.filter((a) => a.type === type)
  const result: Categoria[] = []

  // Limit the array based on the `limit` argument
  const maxItems = Math.min(limit, arr.length) // Cap the limit
  for (let i = 0; i < maxItems; i++) {
    result.push(arr[i])
  }

  return result
}

export function getCategoria(name: string): Categoria | null {
  return categorias.find((s) => s.name === name) as Categoria | null
}
