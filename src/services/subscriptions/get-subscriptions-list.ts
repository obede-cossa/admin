import axios from '@/lib/axios';
import axiosRetryRequest from '@/lib/axiosRetry';
import { PaginatedResponse, Subscription } from '@/types/types';

async function getSubscriptionsList() : Promise<PaginatedResponse<Subscription>>{
    try {
        axiosRetryRequest(); 

        const response = await axios.get(import.meta.env.VITE_BACKEND_PATH + "/api/subscriptions/info");

        response.data.data = response.data.data.map((curr : Subscription)=>{
            return {
                ...curr,
                id: String(curr.id),
                is_active: Boolean(curr.is_active),
                can_free_trial: Boolean(curr.can_free_trial),
                amount: Number(curr.amount),
            }
        })

        return response.data as PaginatedResponse<Subscription>;

    } catch (error) {
        console.error('Error fetching subscriptions list:', error);
        throw error;
    }finally{
        axiosRetryRequest({retries: 0}); 
    }
}

export default getSubscriptionsList;