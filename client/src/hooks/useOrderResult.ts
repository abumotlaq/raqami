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

export function useOrderResult(
  orderId: string,
): OrderResultResource {
  const [retryCount, setRetryCount] = useState(0)
  const [data, setData] = useState<Order | null>(null)
  const [status, setStatus] = useState<DataStatus>('loading')
  const [error, setError] = useState<string | null>(null)
  const [isPolling, setIsPolling] = useState(false)
  const { refreshCart } = useCart()

  useEffect(() => {
    let active = true
    setStatus('loading')
    setError(null)

    void getOrder(orderId)
      .then((order) => {
        if (!active) return
        setData(order)
        setStatus('success')
        if (order.status === 'paid') {
          void refreshCart().catch(() => undefined)
        }
      })
      .catch((requestError: unknown) => {
        if (!active) return
        setData(null)
        setError(getErrorMessage(requestError))
        setStatus('error')
      })

    return () => {
      active = false
    }
  }, [orderId, retryCount, refreshCart])

  useEffect(() => {
    if (status !== 'success' || data?.status !== 'pending') return

    let active = true
    let inFlight = false
    let timer: number | null = null

    const poll = () => {
      if (!active || inFlight) return
      inFlight = true
      setIsPolling(true)
      void getOrder(orderId)
        .then((order) => {
          if (!active) return
          setData(order)
          setError(null)
          setIsPolling(false)
          inFlight = false
          if (order.status === 'paid') {
            void refreshCart().catch(() => undefined)
          } else if (order.status === 'pending') {
            timer = window.setTimeout(poll, 3000)
          }
        })
        .catch((requestError: unknown) => {
          if (!active) return
          setError(getErrorMessage(requestError))
          setIsPolling(false)
          inFlight = false
          timer = window.setTimeout(poll, 3000)
        })
    }

    timer = window.setTimeout(poll, 3000)

    return () => {
      active = false
      if (timer !== null) window.clearTimeout(timer)
    }
  }, [data?.status, orderId, refreshCart, status])

  const retry = useCallback(() => {
    setRetryCount((current) => current + 1)
  }, [])

  return { data, status, error, isPolling, retry }
}
