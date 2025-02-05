import axios from "@/lib/axios"
import { useUserStore } from "@/store/zustand"

export default async function logout({email} : {email: string})
{
    
    const { setState } = useUserStore;

    try {
        const response = await axios.post(`${import.meta.env.VITE_BACKEND_PATH}/logout`, {email})

        if(response.status !== 204){
            console.log(response.data)
        }

        setState({ user: null });


    } catch (error : any) {
        console.log(error)
        throw error;
    }
}