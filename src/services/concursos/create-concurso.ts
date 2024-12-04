import axios from "@/lib/axios";

export default async function createConcurso(fields : FormData){
    try {          
        

        fields.append('isAdjudicado', "0")
        fields.append('isCanceled', "0")
        fields.append('categoria_id', `${fields.get('categoria')}`);
        fields.delete('categoria')

        console.log(fields.get("img"))
        const response = await axios.post('/api/concursos/create', fields, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        })

        if(response.status === 201){
            console.log("created")
        }
    } catch (error : any) {
        console.log(error)
        throw new Error(error)
    }
}