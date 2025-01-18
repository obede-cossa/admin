import axios from "@/lib/axios";
import { getFromCache, storeInCache } from "@/store/cache";
import { formatDate } from "@/utils/DateUtils";
import { AxiosError } from "axios";
import { Concurso, ConcursoFilters, ErrorProps } from "@/types/types";
import { SetStateAction } from "react";
import axiosRetryRequest from "@/lib/axiosRetry";
import { FormDataConcurso } from "@/schemas/concursos-schema";

// Define TypeScript interfaces and types for better clarity and type-checking

// Interval interface for date filtering

// Define the fields we want by default
const DEFAULT_RETURN_FIELDS = ['id', 'img', 'titulo', 'empresa', 'hasGarantiaBancaria', "valorGarantiaBancaria", "moedaGarantia", 'categoria', 'novo', 'isAdjudicado', 'isCanceled'];

interface ErrorDef{
    setError: React.Dispatch<SetStateAction<ErrorProps>>
    fetchError: string 
    nullError: string 
}

// Main function to fetch concursos data
export default async function getConcursos({
    limit = 6,
    hasGarantiaBancaria,
    minValorGarantia,
    maxValorGarantia,
    categoria,
    empresa,
    isAdjudicado,
    interval = { dateStart: formatDate(new Date("2023/01/01")), dateEnd: formatDate(new Date()) },
    valorCadernoEncargo,
    title,
    useCache = true,
    page = 1,
    titulo,
    conteudo,
    type,
    id,
    referencia,
    returnFields = DEFAULT_RETURN_FIELDS.join(',')
}: ConcursoFilters & { returnFields?: string }, err : ErrorDef) {

    axiosRetryRequest(); 

    const CACHE_DURATION = 2 * 60 * 1000; // Cache duration: 5 minutes
    const cacheKey = `/api/concursos/index_${JSON.stringify({
        limit,
        page,
        hasGarantiaBancaria,
        minValorGarantia,
        maxValorGarantia,    
        categoria,
        empresa,
        isAdjudicado,
        interval,
        valorCadernoEncargo,
        title,
        titulo,
        conteudo,
        type,    
        id,
        referencia,
        returnFields

    })}`;
    console.log(cacheKey)
    // Try to get data from cache only if useCache is true
    let cachedData = null;
    if (useCache) {
        cachedData = getFromCache(cacheKey, CACHE_DURATION);
    }

    if (cachedData) {
        console.log("Returned from cache:", cachedData);
        return cachedData; // Return cached data if valid
    }

    try {
        // Build params object and conditionally add only non-null, non-undefined fields
        const params: Record<string, any> = {
        };

        if (limit !== null && limit !== undefined) params.limit = limit;
        if (hasGarantiaBancaria !== null && hasGarantiaBancaria !== undefined) params.hasGarantiaBancaria = hasGarantiaBancaria;
        if (categoria) params.categoria = categoria;
        if (empresa) params.empresa = empresa;
        if (isAdjudicado !== null && isAdjudicado !== undefined) params.isAdjudicado = isAdjudicado;
        if (interval?.dateStart) params["interval[dateStart]"] = interval?.dateStart;
        if (interval?.dateEnd) params["interval[dateEnd]"] = interval?.dateEnd;
        if (valorCadernoEncargo !== null && valorCadernoEncargo !== undefined) params.valorCadernoEncargo = valorCadernoEncargo;
        if (titulo) params.titulo = titulo;
        if (page) params.page = page;
        if (minValorGarantia) params.minValorGarantia = minValorGarantia;
        if (maxValorGarantia) params.maxValorGarantia = maxValorGarantia; 
        if(conteudo) params.conteudo = conteudo;
        if(type) params.type = type;
        if(id) params.id = id;
        if(referencia) params.referencia = referencia;

        // Make the Axios GET request with the params object
        const response = await axios.get("/api/concursos/index", { params });
        const data = response.data?.data;

        // Map the response data based on requested fields
        const concursos: Partial<Concurso>[] = data.map((value: any) => {
            const concurso: Partial<Concurso> = {};

            // Dynamically populate the concurso object with only the requested fields
            for (const field of returnFields.split(',')) {
                concurso[field as keyof Concurso] = value[field];
            }

            return concurso;
        });

        // Store the fetched data in cache if useCache is true
        
        response.data.data = concursos;
        if (useCache) {
            storeInCache(cacheKey, response.data);
        }

        return response.data;
    }catch (error: unknown) {
        if (error instanceof AxiosError) {
            console.log("Axios Error Status:", error.response?.status);
            console.error("Error details:", error.message); // Log detailed Axios error
    
            // Handle the error based on the response status
            switch (error.response?.status) {
                case 404:
                    err.setError({ hasError: true, message: "Nenhum concurso encontrado para o critério definido. Tente ajustar os filtros" });
                    break;
                default:
                    err.setError({ hasError: true, message: err.fetchError });
            }
        } else {
            console.log("An unknown error occurred");
            console.error("Error details:", error);
            err.setError({ hasError: true, message: err.fetchError });
        }
    } finally{
        axiosRetryRequest({retries: 0}); 
    }

    return []
}

interface GetConcurso{
    id: string
    useCache?: boolean
}

export async function getConcurso({id, useCache = true}:GetConcurso, err : ErrorDef):Promise<Concurso | FormDataConcurso>{

    axiosRetryRequest(); 
    const CACHE_DURATION = 5 * 60 * 1000; // Cache duration: 5 minutes
    const CACHE_KEY = `/api/concursos/details/${id}`

    let cachedData = null;
    if (useCache) {
        cachedData = getFromCache(CACHE_KEY, CACHE_DURATION);
    }

    if (cachedData) {
        console.log("Returned from cache:", cachedData);
        return cachedData; // Return cached data if valid
    }

    try {
        const response = await axios.get(`/api/concursos/details/${id}`);
        const data : Concurso = response.data;

        // Store the fetched data in cache if useCache is true
        if (useCache) {
            storeInCache(CACHE_KEY, data);
        }

        return data;

    } catch (error : unknown) {
        if (error instanceof AxiosError) {
            console.log("Axios Error Status:", error.response?.status);
            console.error("Error details:", error); // Log detailed Axios error
    
            // Handle the error based on the response status
            switch (error.response?.status) {
                case 404:
                    err.setError({ hasError: true, message: "Nenhum concurso encontrado para o critério definido." });
                    break;
                default:
                    err.setError({ hasError: true, message: err.fetchError });
            }
        } else {
            console.log("An unknown error occurred");
            console.error("Error details:", error);
            err.setError({ hasError: true, message: err.fetchError });
        }
    }finally{
        axiosRetryRequest({retries: 0}); 
    }
    return {}
} 