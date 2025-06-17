import axiosRetry from 'axios-retry'
import axios from './axios'

interface Options {
  retries?: number
  retryDelay?: (retryCount: number) => number
  retryCondition?: (error: any) => boolean
}

function axiosRetryRequest(options: Options = {}) {
  const {
    retries = 3,
    retryDelay = (retryCount) => retryCount * 1000,
    retryCondition = (error) => {
      // Retry only on network errors or 5xx errors
      return (
        axiosRetry.isNetworkError(error) || axiosRetry.isRetryableError(error)
      )
    },
  } = options

  axiosRetry(axios, {
    retries,
    retryDelay,
    retryCondition,
  })
}

export default axiosRetryRequest
