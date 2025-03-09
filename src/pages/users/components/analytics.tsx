import getSessionAnalytics, { SessionAnalytics } from "@/services/users/analytics"
import { useEffect, useState } from "react"
import SessionAnalyticsChart from "./charts/session-analytics-chart";
import { AxiosError } from "axios";
import Loader from "@/components/loader";

function Analytics() {

    const [sessionData, setSessionData] = useState<SessionAnalytics[] | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(()=>{
        async function get(){
            try {      
                setError(null);          
                const data = await getSessionAnalytics();
                setSessionData(data);
            } catch (error : unknown) {
                if(error instanceof AxiosError)
                    setError(error.response?.data.message);    
                else
                    setError("Um erro ocorreu ao buscar os dados. Tente refrescar a página");      
            } finally { 
                setLoading(false);
            }
        }
        get();
    }, [])

    return (
        <div>
            {loading && <div><Loader/></div>}
            {sessionData && <SessionAnalyticsChart data={sessionData}/>}
            {error && <div className="text-red-500">{error}</div>}
        </div>
    )
}

export default Analytics