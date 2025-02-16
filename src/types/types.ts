import { UserType } from "@/store/zustand";

export type Access = 'free' | 'freeTrial' | 'month' | 'semester' | 'year' | 'admin'; 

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
    isAdjudicado?: boolean | number;
    concorrentesElegiveis?: string; // Change type as needed (could be string, array, etc.)
    moedaGarantia?: string;
    tipoProduto?: string;
    lote?: string;
    novo?: boolean | number;
    isLimited?: boolean | number;
    categoria_id?: string; // Change type as needed (could be number)
    categoria?: Categoria;
    tipoConcurso?: "Público" | "Privado"
    adjudicacao?: Adjudicacao
}

export interface Adjudicacao {
    dataAdjudicacao: Date | string
    empresaAdjudicada: string
    moedaAdjudicado: string
    motivoAdjudicacao: string
    valorPropostaAdjudicado:string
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


export interface Fields {
  currentPage: number;
  nextPageUrl: string;
  lastPage: number;
  perPage: number;
}

//Subscritpion types
export interface Subscription {
    id?: string
    user_id: string;
    user_name: string;
    user_email: string;
    user_type: UserType;
    plan: Access;
    start_date: Date | string;
    end_date: Date | string;
    is_active: boolean;
    can_free_trial: boolean;
    amount: number;
    payment_method: string;
    phone_number: number | string;
}

export interface Payment {
    id: string;
    subscription_id: string;
    amount: number;
    payment_method: string;
    phone_number: number | string;
}

export interface Feedback {
    id: number
    email: string | null
    rating: number
    content: string
    source: string
    date: string
    status: FeedbackStatus
}

export type FeedbackStatus = "new" | "viewed" | "in_progress" | "solved" | "rejected";
  
export interface PaginatedResponse<T> {
    current_page: number;
    data: T[];
    first_page_url: string;
    from: number;
    last_page: number;
    last_page_url: string;
    links: {
        url: string | null;
        label: string;
        active: boolean;
    }[];
    next_page_url: string | null;
    path: string;
    per_page: number;
    prev_page_url: string | null;
    to: number;
    total: number;
}