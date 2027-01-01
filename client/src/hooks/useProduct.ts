import { useEffect, useState } from 'react'
import { getErrorMessage, getProduct } from '../services/api'
import type { Product } from '../types/api'
import type { DataStatus } from './useProducts'

export interface UseProductResult {
  data: Product | null
  status: DataStatus
  error: string | null
  retry: () => void
}

interface ProductResourceState {
  requestKey: string
  data: Product | null
  status: DataStatus
  error: string | null
}

export function useProduct(id: string): UseProductResult {
  const [retryCount, setRetryCount] = useState(0)
  const requestKey = JSON.stringify([id, retryCount])
  const [resource, setResource] = useState<ProductResourceState | null>(null)
  const currentResource =
    resource?.requestKey === requestKey ? resource : null

  useEffect(() => {
    let active = true

    void getProduct(id)
      .then((product) => {
        if (!active) return
        setResource({
          requestKey,
          data: product,
          status: 'success',
          error: null,
        })
      })
      .catch((requestError: unknown) => {
        if (!active) return
        setResource({
          requestKey,
          data: null,
          status: 'error',
          error: getErrorMessage(requestError),
        })
      })

    return () => {
      active = false
    }
  }, [id, requestKey])

  return {
    data: currentResource?.data ?? null,
    status: currentResource?.status ?? 'loading',
    error: currentResource?.error ?? null,
    retry: () => setRetryCount((current) => current + 1),
  }
}
