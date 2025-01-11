import axios from "@/lib/axios";

export default async function createAdjudicacao(fields : FormData){
    try {          
        
        const response = await axios.post('/api/concursos/adjudicar', fields)

        if(response.status === 201){
            console.log("created")
        }
    } catch (error : any) {
        console.log(error)
        throw new Error(error)
    }
}