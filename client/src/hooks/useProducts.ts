import { useEffect, useState } from 'react'
import {
  getErrorMessage,
  getProducts as getProductsRequest,
} from '../services/api'
import type { Paginated, Product, ProductsQuery } from '../types/api'

export type DataStatus = 'loading' | 'success' | 'error'

export interface UseProductsResult {
  data: Paginated<Product> | null
  status: DataStatus
  error: string | null
  retry: () => void
}

interface ProductsResourceState {
  requestKey: string
  data: Paginated<Product> | null
  status: DataStatus
  error: string | null
}

export function useProducts(params: ProductsQuery = {}): UseProductsResult {
  const { search, category, page, per_page } = params
  const [retryCount, setRetryCount] = useState(0)
  const requestKey = JSON.stringify([
    search,
    category,
    page,
    per_page,
    retryCount,
  ])
  const [resource, setResource] = useState<ProductsResourceState | null>(null)
  const currentResource =
    resource?.requestKey === requestKey ? resource : null

  useEffect(() => {
    let active = true

    void getProductsRequest({ search, category, page, per_page })
      .then((result) => {
        if (!active) return
        setResource({
          requestKey,
          data: result,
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
  }, [search, category, page, per_page, requestKey])

  return {
    data: currentResource?.data ?? null,
    status: currentResource?.status ?? 'loading',
    error: currentResource?.error ?? null,
    retry: () => setRetryCount((current) => current + 1),
  }
}
