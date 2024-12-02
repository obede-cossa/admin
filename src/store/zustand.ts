import {create} from 'zustand';
import { persist } from 'zustand/middleware';

export interface UserProps{
  id: string
  name: string
  email: string
  email_verified_at: Date
  phoneNumber: number
  created_at: Date
  updated_at: Date
  fromLegacy: boolean
}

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
