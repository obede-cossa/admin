import axios from "@/lib/axios";

export interface OverviewAnalytics {
    total_users: number;
    total_companies: number;
    total_concursos: number;
    total_adjudicacoes: number;
    new_users_today: number;
}

export default async function getOverviewAnalytics() : Promise<OverviewAnalytics> {
    try {
        const response = await axios.get("/api/dashboard-stats");
        return response.data as OverviewAnalytics;
    } catch (error) {
        throw error;
    }
}