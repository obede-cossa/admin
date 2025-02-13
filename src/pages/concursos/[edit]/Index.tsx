import { concursosEditSchema, FormDataEditConcurso } from "@/schemas/concursos-schema";
import { getConcurso } from "@/services/concursos/get-concursos";
import { Concurso, ErrorProps } from "@/types/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import FormFields from "./components/form";
import Loader from "@/components/loader";
import { toast } from "@/components/ui/use-toast";
import editConcurso from "@/services/concursos/edit-concurso";
import { parseBooleanToFormData, parseToDateFormData } from "../components/Create";

function Index() {
  const { edit } = useParams();

  const [defaultValues, setDefaultValues] = useState<FormDataEditConcurso | null>(null)
  const [isLoading, setIsLoading] : [boolean, Dispatch<SetStateAction<boolean>>] = useState<boolean>(true);  
  const [error, setError]: [ErrorProps, Dispatch<SetStateAction<ErrorProps>>] = useState<ErrorProps>({ hasError: false, message: "" });

  const form = useForm<FormDataEditConcurso>({
    resolver: zodResolver(concursosEditSchema),
    defaultValues : {
      ...defaultValues
    }
  })
    async function get() {
      setIsLoading(true)
      if (!edit) return setIsLoading(false);
      try {
        const res = await getConcurso(
          { id: edit || "-1"},
          {
            setError,
            fetchError: "Erro ao buscar o concurso",
            nullError: "Nenhum concurso encontrado",
          }
        );

        const concurso = res as Concurso
        setDefaultValues(res as FormDataEditConcurso);
        
        Object.entries(res).forEach(([key, value]) => {
          form.setValue(key as keyof FormDataEditConcurso, value ?? "");
        });

        form.setValue('novo', concurso.novo === 1);
        form.setValue('isLimited', concurso.isLimited === 1);
        form.setValue('concurso_id', String(concurso.id))

        form.setValue('categoria', String(concurso.categoria_id) || "-1")
        form.setValue('estado', (()=>{
          if(concurso.isAdjudicado) return "adjudicado"
          if(concurso.isCanceled) return "cancelado"
          return "existente"
        })())


      } catch (error: unknown) {

        console.error("Failed to fetch concursos", error);
        setError({ hasError: true, message: "Erro ao buscar o concurso" });

      }finally{
        setIsLoading(false)
      }
    }

    useEffect(() => {
      get();
    }, []);

    async function onSubmit(data : FormDataEditConcurso){
      try {
        
          const formData = new FormData();

          const keys = Object.keys(data) as (keyof FormDataEditConcurso)[];
    
          keys.forEach((key) => {
            formData.append(key, data[key] as string | Blob );
          });
    
          formData.append('hasGarantiaBancaria', Number(data.valorGarantiaBancaria) > 0 ? "1" : "0")
          
    
          parseBooleanToFormData(formData, 'isLimited')
          parseBooleanToFormData(formData, 'novo')
    
          
          parseToDateFormData(formData, 'dataPublicacao')
          parseToDateFormData(formData, 'dataTermino')  
          
              
          await editConcurso(formData, edit!)
          toast({
            title: "Editado!",
            description: "Concurso editado com sucesso!",
            variant: "default"
          })

        
      } catch (error) {
        console.log(error)
        toast({
          title: 'Erro',
          description: "Erro ao editar o concurso. Tente novamente"
        })
      }
    }
    
  return (
    <div className="w-full h-full overflow-y-auto">

{/* A edição é relativa ao tipo de concurso (adjudicado, normal, cancelado) */}
        {isLoading && !error.hasError && <Loader/>}

        {!isLoading && !error.hasError &&         
            <FormFields
            form={form}
            onSubmit={onSubmit}
            />
        }

    </div>
  )
}

export default Index