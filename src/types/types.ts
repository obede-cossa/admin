export interface Interval {
    dateStart: string;
    dateEnd: string;
}

// Filters for the `getConcursos` function parameters
export interface ConcursoFilters {
    limit?: number;
    hasGarantiaBancaria?: boolean;
    minValorGarantia?: number;
    maxValorGarantia?: number;
    categoria?: string;
    empresa?: string;
    isAdjudicado?: boolean;
    interval?: Interval | null;
    valorCadernoEncargo?: number;
    title?: string;
    useCache?: boolean;
    page?: number;
    titulo?: string;
    conteudo?: string;
    type?: string;
    id?: string;
    referencia?: string;
}

// Response type for individual Concurso object
export interface Concurso {
    id?: string;
    empresa?: string;
    titulo?: string;
    conteudo?: string;
    dataPublicacao?: Date; // or Date if you prefer
    dataTermino?: Date;     // or Date if you prefer
    valorCaderno?: number;
    idEmpresa?: string;
    img?: string;
    garantiaBancaria?: number;
    hasGarantiaBancaria?: boolean;
    valorGarantiaBancaria?: number;
    created_at?: Date;      // or Date if you prefer
    updated_at?: Date;      // or Date if you prefer
    createdBy?: string;
    updatedBy?: string;
    referencia?: string;
    isCanceled?: boolean;
    isAdjudicado?: boolean;
    concorrentesElegiveis?: string; // Change type as needed (could be string, array, etc.)
    moedaGarantia?: string;
    tipoProduto?: string;
    lote?: string;
    novo?: boolean | number;
    isLimited?: boolean | number;
    categoria_id?: string; // Change type as needed (could be number)
    categoria?: Categoria;
    tipoConcurso?: "Público" | "Privado"
}

// Response type for individual Concurso preview Object
export interface ConcursoPreview{
    id?: string;
    empresa?: string;
    titulo?: string;
    conteudo?: string; // Maximo 100 caracteres
    dataPublicacao?: Date; 
    dataTermino?: Date;  
    hasGarantiaBancaria?: boolean;
    valorGarantiaBancaria?: number;
    categoria?: Categoria;
    isCanceled?: boolean;
    isAdjudicado?: boolean;
    novo?: boolean;
    moedaGarantia?: string;
}

interface Categoria{
    name: string
    id: string
}

// Type for fetch errors
export interface ErrorProps{
 hasError: boolean
 message: string
}

//Types for concursosGrid
export interface ConcursosGrid2x3Props {
    options: ConcursoFilters;
    fetchError: string;
    nullError: string;
    children?: React.ReactNode;
    containerClass?: string;
    bodyClass?: string
    hideShowMore?: boolean
}


//types for noticias
export interface Noticia {
    id?: number
    idEmpresa?: string
    titulo?: string
    conteudo?: string
    dataPublicacao?: Date
    dataAprovacao?: Date
    aprovedBy?: string
    createdBy?: string
    updatedBy?: string
    tipo?: 1 | 2 | 3
    aproved?: boolean
    categoriaId?: string
    created_at?: Date
    updated_at?: Date
    img_url?: string
    categoria?: Categoria
}