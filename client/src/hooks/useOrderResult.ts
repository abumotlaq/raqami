import { useCallback, useEffect, useState } from 'react'
import { getErrorMessage, getOrder } from '../services/api'
import type { Order } from '../types/api'
import type { DataStatus } from './useProducts'
import { useCart } from '../context/CartContext'

export interface OrderResultResource {
  data: Order | null
  status: DataStatus
  error: string | null
  isPolling: boolean
  retry: () => void
}

interface OrderResultState {
  requestKey: string
  data: Order | null
  status: DataStatus
  error: string | null
}

export function useOrderResult(
  orderId: string,
): OrderResultResource {
  const [retryCount, setRetryCount] = useState(0)
  const requestKey = JSON.stringify([orderId, retryCount])
  const [resource, setResource] = useState<OrderResultState | null>(null)
  const currentResource =
    resource?.requestKey === requestKey ? resource : null
  const data = currentResource?.data ?? null
  const status = currentResource?.status ?? 'loading'
  const error = currentResource?.error ?? null
  const [pollingRequestKey, setPollingRequestKey] = useState<string | null>(
    null,
  )
  const isPolling = pollingRequestKey === requestKey
  const { refreshCart } = useCart()

  useEffect(() => {
    let active = true

    void getOrder(orderId)
      .then((order) => {
        if (!active) return
        setResource({
          requestKey,
          data: order,
          status: 'success',
          error: null,
        })
        if (order.status === 'paid') {
          void refreshCart().catch(() => undefined)
        }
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
  }, [orderId, requestKey, refreshCart])

  useEffect(() => {
    if (status !== 'success' || data?.status !== 'pending') return

    let active = true
    let inFlight = false
    let timer: number | null = null

    const poll = () => {
      if (!active || inFlight) return
      inFlight = true
      setPollingRequestKey(requestKey)
      void getOrder(orderId)
        .then((order) => {
          if (!active) return
          setResource((current) =>
            current?.requestKey === requestKey
              ? { ...current, data: order, error: null }
              : current,
          )
          setPollingRequestKey((current) =>
            current === requestKey ? null : current,
          )
          inFlight = false
          if (order.status === 'paid') {
            void refreshCart().catch(() => undefined)
          } else if (order.status === 'pending') {
            timer = window.setTimeout(poll, 3000)
          }
        })
        .catch((requestError: unknown) => {
          if (!active) return
          setResource((current) =>
            current?.requestKey === requestKey
              ? { ...current, error: getErrorMessage(requestError) }
              : current,
          )
          setPollingRequestKey((current) =>
            current === requestKey ? null : current,
          )
          inFlight = false
          timer = window.setTimeout(poll, 3000)
        })
    }

    timer = window.setTimeout(poll, 3000)

    return () => {
      active = false
      if (timer !== null) window.clearTimeout(timer)
    }
  }, [data?.status, orderId, refreshCart, requestKey, status])

  const retry = useCallback(() => {
    setRetryCount((current) => current + 1)
  }, [])

  return { data, status, error, isPolling, retry }
}
