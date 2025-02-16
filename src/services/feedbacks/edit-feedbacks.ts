import axios from "@/lib/axios";
import { FeedbackStatus } from "@/types/types";

export async function editFeedbackStatus({status, id} : {status: FeedbackStatus, id: number}){
    try {
        const res = await axios.put(`/api/feedback/${id}`, {status});
        return res.data
    } catch (error) {
        throw error;
    }
}