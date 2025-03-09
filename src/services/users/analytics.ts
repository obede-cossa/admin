import axios from "@/lib/axios";

export interface SessionAnalytics {
    session_date: number;
    total_sessions: number;
}

export default async function getSessionAnalytics() : Promise<SessionAnalytics[]> {
    try {
        const response = await axios.get("/api/users/sessions");
        return response.data as SessionAnalytics[];
    } catch (error) {
        throw error;
    }
}