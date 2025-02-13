import axios from "@/lib/axios";

export default async function createCancelamento(fields : FormData){
    try {          
        
        const response = await axios.post('/api/cancelamentos/create', fields)
        console.log(response)
        
    } catch (error : any) {
        console.log(error)
        throw error
    }
}