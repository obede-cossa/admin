import axios from "@/lib/axios";

export default async function createAdjudicacao(fields : FormData){
    try {          
        
        const response = await axios.post('/api/adjudicacoes/create', fields)
        console.log(response)
        
    } catch (error : any) {
        console.log(error)
        throw error
    }
}