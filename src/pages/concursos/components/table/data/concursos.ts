import getConcursos from "@/services/concursos/get-concursos";
import { Concurso, ConcursoFilters, ErrorProps } from "@/types/types";
import { Dispatch, SetStateAction } from "react";
import { ConcursoSchema } from "../schemas/schema";

export interface Fields {
  currentPage: number;
  nextPageUrl: string;
  lastPage: number;
  perPage: number;
}

interface ReturnType{
  parsedRes: ConcursoSchema[];
  fields: Fields
}

 const concursos = async ({ setError, page = 1, perPage = 10, search }: { setError: Dispatch<SetStateAction<ErrorProps>>, page: number, perPage: number,   search?: ConcursoFilters }): Promise<ReturnType>=> {
    const returnFields = "id,titulo,empresa,valorGarantiaBancaria,moedaGarantia,categoria,dataPublicacao,dataTermino,valorCaderno,referencia,lote,type";

    console.log(search)
    const res = await getConcursos(
      {
        useCache: false,
        returnFields,
        limit: perPage,
        page,
        ...search
      },
      {
        fetchError: "Erro ao buscar concursos",
        nullError: "nenhum concurso encontrado",
        setError,
      }
    );


    const data : Partial<Concurso[]> = res.data;

    const parsedRes : ConcursoSchema[] = data
    .filter((val): val is Concurso => val !== undefined) 
    .map((val: Partial<Concurso>)=>{
      const split = returnFields.split(',');
      
      const obj : any = {}

      for (const item of split) {
        if(item === 'categoria'){
          obj[item] = val.categoria?.name
          continue;
        }
        obj[item] = val[item as keyof Partial<Concurso>];
      }

      return obj as ConcursoSchema;      
    })
  
    // Ensure type compatibility with Concurso[]
    const f : Fields = {
      currentPage: res.current_page,
      lastPage: res.last_page,
      nextPageUrl: res.next_page_url,
      perPage: res.per_page
    }
    return {parsedRes, fields: f};
  };

  
export default concursos;

