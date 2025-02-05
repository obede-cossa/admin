// import { Access } from '@/lib/Permissions';
import {create} from 'zustand';
import { persist } from 'zustand/middleware';

export type UserType = "individual" | "empresa" | 'admin'
export interface UserProps{
  id: string
  name: string
  email: string
  email_verified_at: Date
  phoneNumber: string
  created_at: Date
  updated_at: Date
  fromLegacy: boolean
  tipo: UserType;
  // profile: UserProfile | null;
  // company: EmpresaProfile | null;
  // subscription: UserSubscription | null
}

/*
export interface UserProfile{
  id?: number;
  biografia?: string | null;
  localizacao?: string | null;
  updated_at?: string;
  created_at?: string;
  website?: string | null;
  workarea?: string;
  nacionalidade: string | null;
  profile_picture?: string;
  anosExperiencia: string;
  currentWorkingCompany: string;
}

export interface EmpresaProfile {
  missao: string | null;
  visao: string | null;
  valores: string | null;
  nuit: string;
  address?: string;
  area_atuacao?: string;
  website?: string;
  nationality?: string;
  profile_picture?: string;
  pontuacao?: string
}

export interface UserSubscription{
  payment_date: Date;
  phoneNumber: string;
  via: 'mpesa' | 'emola' | "mozconnections_free_trial" | "none"
  type: Access;
  canFreeTrial: boolean;
  end_date: Date;
}
*/
const localStorageWrapper = {
  getItem: (name: string) => {
    const item = localStorage.getItem(name);
    return item ? JSON.parse(item) : null;
  },
  setItem: (name: string, value: unknown) => {
    localStorage.setItem(name, JSON.stringify(value));
  },
  removeItem: (name: string) => {
    localStorage.removeItem(name);
  },
};

interface UserStore {
  user: UserProps | null;
  setUser: (userData: UserProps) => void;
  clearUser: () => void;
}
// Hook de Zustand para gerenciar o estado do usuário
export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      user: null, // Estado inicial
      setUser: (userData : UserProps) => set({ user: userData }),
      clearUser: () => set({ user: null }),
    }),
    {
      name: 'user-storage', // Nome no storage
      storage: localStorageWrapper, // Use localStorage para persistir
    }
  )
);

export interface SubscriptionPlan {
  name: string
  price: string
  features: string[]
}


export const premiumPlan: SubscriptionPlan = {
  name: "Premium",
  price: "500 MT/mês",
  features: ["Acesso completo", "Notificações", "Recursos Avançados"]
}
