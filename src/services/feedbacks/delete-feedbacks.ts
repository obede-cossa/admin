import axios from "@/lib/axios";

export async function deleteFeedback({id} : {id: number}){
    try {
        const res = await axios.delete(`/api/feedback/${id}`);
        return res.data
    } catch (error) {
        throw error;
    }
}