import { useCallback, useEffect, useState } from 'react'
import { getErrorMessage } from '../services/api'
import type { DataStatus } from './useProducts'

export interface ApiResource<T> {
  data: T | null
  status: DataStatus
  error: string | null
  retry: () => void
}

interface ApiResourceState<T> {
  load: () => Promise<T>
  retryCount: number
  data: T | null
  status: DataStatus
  error: string | null
}

export function useApiResource<T>(
  load: () => Promise<T>,
): ApiResource<T> {
  const [retryCount, setRetryCount] = useState(0)
  const [resource, setResource] = useState<ApiResourceState<T> | null>(null)
  const currentResource =
    resource?.load === load && resource.retryCount === retryCount
      ? resource
      : null

  useEffect(() => {
    let active = true

    void load()
      .then((result) => {
        if (!active) return
        setResource({
          load,
          retryCount,
          data: result,
          status: 'success',
          error: null,
        })
      })
      .catch((requestError: unknown) => {
        if (!active) return
        setResource({
          load,
          retryCount,
          data: null,
          status: 'error',
          error: getErrorMessage(requestError),
        })
      })

    return () => {
      active = false
    }
  }, [load, retryCount])

  const retry = useCallback(() => {
    setRetryCount((current) => current + 1)
  }, [])

  return {
    data: currentResource ? currentResource.data : null,
    status: currentResource?.status ?? 'loading',
    error: currentResource?.error ?? null,
    retry,
  }
}
