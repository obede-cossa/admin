import getConcursos from "@/services/concursos/get-concursos";
import { Concurso, ErrorProps } from "@/types/types";
import { Dispatch, SetStateAction } from "react";
import { ConcursoSchema } from "../schemas/schema";



 const concursos = async ({ setError, page = 1 }: { setError: Dispatch<SetStateAction<ErrorProps>>, page: number }): Promise<ConcursoSchema[]> => {
    const returnFields = "id,titulo,empresa,valorGarantiaBancaria,moedaGarantia,categoria,dataPublicacao,dataTermino,valorCaderno,referencia,lote";

    const res: Partial<Concurso[]> = await getConcursos(
      {
        useCache: false,
        returnFields,
        limit: 10,
        page
      },
      {
        fetchError: "Erro ao buscar concursos",
        nullError: "nenhum concurso encontrado",
        setError,
      }
    );

    const parsedRes : ConcursoSchema[] = res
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
      
      return obj;
    })
  
    // Ensure type compatibility with Concurso[]
    return parsedRes;
  };

  
export default concursos;

