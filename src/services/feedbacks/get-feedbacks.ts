import axios from "@/lib/axios";
import axiosRetryRequest from "@/lib/axiosRetry";

export default async function getFeedbacks(){
    try {
        axiosRetryRequest();

        const res = await axios.get('/api/feedback')
        return res.data;        
    }finally{
        axiosRetryRequest({retries: 0}); 
    }
}