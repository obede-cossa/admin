import axios from '@/lib/axios';
import axiosRetryRequest from '@/lib/axiosRetry';

export type Subscription = {
    plan: "free_trial" | string;
    start_date: string; // Format: YYYY-MM-DD
    end_date: string; // Format: YYYY-MM-DD
    is_active: boolean;
    can_free_trial: boolean;
    latest_payment: {
      payment_date: string; // Format: YYYY-MM-DD
      amount: string; // Assuming it's a string representation of a number
      phone_number: string;
      payment_method: string;
    };
    id: string | null;
    amount: number | null;
  };

  
async function getSubscriptionId({id} : {id: string}) : Promise<Subscription>{
    try {
        axiosRetryRequest(); 

        const response = await axios.get(import.meta.env.VITE_BACKEND_PATH + "/api/subscriptions/info/" + id);

        // parse to the right types
        response.data.data =  {
                ...response.data.data,
                id: String(response.data.data.id),
                is_active: Boolean(response.data.data.is_active),
                can_free_trial: Boolean(response.data.data.can_free_trial),
                // amount: Number(response.data.data.amount),
            }
        

        return response.data.data as Subscription;

    } catch (error) {
        console.error('Error fetching subscriptions list:', error);
        throw error;
    }finally{
        axiosRetryRequest({retries: 0}); 
    }
}

export default getSubscriptionId;