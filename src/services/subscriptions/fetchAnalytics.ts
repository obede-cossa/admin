import axios from "@/lib/axios"
import type { SubscriptionData } from "@/types/analytics"

export async function fetchAnalyticsData(): Promise<SubscriptionData> {
  
  try {
    const data = await axios.get('/api/subscriptions/stats');
    // console.log(data)
    return data.data;
  } catch (error) {
    throw error;
  }

}

/**
 * {
      totalIndividual: 1500,
      totalEmpresa: 300,
      totalFree: 1000,
      totalPremium: 700,
      totalFreeTrial: 100,
      totalSubscriptions: 1800,
      totalMonetized: 35000,
      mostUsedPaymentMethod: "MPESA",
      subscriptionTrends: [
        { date: "2023-01", free: 800, premium: 500, freeTrial: 50 },
        { date: "2023-02", free: 850, premium: 550, freeTrial: 60 },
        { date: "2023-03", free: 900, premium: 600, freeTrial: 70 },
        { date: "2023-04", free: 950, premium: 650, freeTrial: 80 },
        { date: "2023-05", free: 1000, premium: 700, freeTrial: 600 },
      ],
    }
 */