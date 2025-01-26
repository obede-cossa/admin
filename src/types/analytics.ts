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
      premium: number
      freeTrial: number
    }[]
  }
  
  