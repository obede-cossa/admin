import { ReactNode, useEffect, useState } from 'react'
import fetchUser from '@/services/auth/fetch-user'
import setCsrfToken from '@/services/auth/csrf-token'
import Loader from './loader'

function Session({ children }: { children: ReactNode }) {
  const [render, setRender] = useState(false)
  //Função para buscar os dados do user no backend
  async function fetchUserData() {
    try {
      await fetchUser()
    } catch (error: any) {
      //(Provavelmente será unauthorized que indica que Não esta autorizado para fazer fetch dos dados do user)
      window.location.href = import.meta.env.VITE_HUB_PATH + '/login'
      throw error;
    }
  }

  useEffect(() => {
    //definir csrfToken primeiro antes de qualquer request para o backend

    setCsrfToken()
      .then(async () => {
        try {
            await fetchUserData()
            setRender(true)
        } catch (error) {
            setRender(false)            
        }
      })
      .catch(() => {
        setRender(false)
      })
  }, [])

  if (!render) return <Loader />

  return children
}

export default Session
