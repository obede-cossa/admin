import axios from '@/lib/axios';
import axiosRetryRequest from '@/lib/axiosRetry';
import { UsersSchema } from '@/schemas/users-schema';
import { Fields, PaginatedResponse } from '@/types/types';

async function getUsersList(pageDetails: Partial<Fields> & {page: number}) : Promise<PaginatedResponse<UsersSchema>>{
    try {
        axiosRetryRequest(); 

        const response = await axios.get(import.meta.env.VITE_BACKEND_PATH + "/api/dashboard-stats/users", {params: {page: pageDetails.page}});

        console.log(response)
        response.data.data = response.data.data.map((curr : UsersSchema)=>{
            return {
                ...curr,
                id: String(curr.id),
                fromLegacy: Boolean(curr.fromLegacy),
                active: Boolean(curr.active),
            }
        })

        return response.data as PaginatedResponse<UsersSchema>;

    } catch (error) {
        console.error('Error fetching users list:', error);
        throw error;
    }finally{
        axiosRetryRequest({retries: 0}); 
    }
}

export default getUsersList;