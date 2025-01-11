import axios from "@/lib/axios";

export default async function editConcurso(fields : FormData, id: string){
    try {          
        
        const state = fields.get("estado");

        fields.append('isAdjudicado', state === "adjudicado" ? "1" : "0")
        fields.append('isCanceled', state === "cancelado" ? "1" : "0")
        fields.append('categoria_id', `${fields.get('categoria')}`);
        fields.delete('categoria')
        fields.delete('estado')

        
        const formDataObj: { [key: string]: any } = {};
        fields.forEach((value, key) => {
            formDataObj[key] = value;
        });

        const response = await axios.put('/api/concursos/edit/'+id, formDataObj)

        if(response.status === 201){
            console.log("created")
        }
    } catch (error : any) {
        console.log(error)
        throw new Error(error)
    }
}