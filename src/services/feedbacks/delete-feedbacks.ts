import axios from "@/lib/axios";

export async function deleteFeedback({id} : {id: number}){
    const res = await axios.delete(`/api/feedback/${id}`);
    return res.data
}