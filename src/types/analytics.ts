export interface SubscriptionData {
    totalIndividual: number
    totalEmpresa: number
    totalFree: number
    totalPremium: number
    totalFreeTrial: number
    totalSubscriptions: number
    totalMonetized: number
    mostUsedPaymentMethod: string
    subscriptionTrends: {
      date: string
      free: number
      expired: number
      freeTrial: number
      month: number
      semester: number
      year: number
    }[]
  }
  
