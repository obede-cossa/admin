import axiosLib from 'axios'
import Cookies from 'js-cookie'

const axios = axiosLib.create({
  baseURL: import.meta.env.VITE_BACKEND_PATH || 'http://localhost:8000',
  headers: {
    'X-Requested-With': 'XMLHttpRequest',
    Accept: 'application/json',
  },
})

axios.defaults.withCredentials = true // allow sending cookies
axios.defaults.withXSRFToken = true //
axios.interceptors.request.use(async (config) => {
  if ((config.method || '').toLowerCase() !== 'get') {
    await axios.get('/sanctum/csrf-cookie').then()
    config.headers['X-XSRF-TOKEN'] = Cookies.get('XSRF-TOKEN')
    config.headers['mozconnections_session'] = Cookies.get(
      'mozconnections_session'
    )
  }

  return config
})

export default axios
