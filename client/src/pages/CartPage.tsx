
import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { EmptyState } from '../components/ui/EmptyState'
import { ErrorState } from '../components/ui/ErrorState'
import { Spinner } from '../components/ui/Spinner'
import { useCart } from '../context/CartContext'
import { ApiResponseError, createOrder, getErrorMessage } from '../services/api'
import type { ApiErrorCode } from '../types/api'

export function CartPage() {
  const { state, refreshCart, removeItem } = useCart()
  const navigate = useNavigate()
  const checkoutInProgress = useRef(false)

  const [isProcessing, setIsProcessing] = useState(false)
  const [checkoutMessage, setCheckoutMessage] = useState<string | null>(null)
  const [checkoutCode, setCheckoutCode] = useState<ApiErrorCode | null>(null)

  async function handleCheckout() {
    if (!state.cart?.items.length || checkoutInProgress.current) return

    checkoutInProgress.current = true
    setCheckoutMessage(null)
    setCheckoutCode(null)
    setIsProcessing(true)

    try {
      const order = await createOrder()

      if (order.status === 'paid') {
        await refreshCart().catch(() => undefined)
      }

      navigate(`/checkout/result/${encodeURIComponent(order.id)}`)
    } catch (requestError: unknown) {
      setCheckoutMessage(getErrorMessage(requestError))

      if (requestError instanceof ApiResponseError) {
        setCheckoutCode(requestError.code)
      }
    } finally {
      checkoutInProgress.current = false
      setIsProcessing(false)
    }
  }

  if (state.status === 'idle' || state.status === 'loading') {
    return (
      <main className="raqami-shell grid flex-1 place-items-center px-4">
        <Spinner label="Loading cart..." />
      </main>
    )
  }

  if (state.status === 'error') {
    return (
      <main className="raqami-shell mx-auto w-full max-w-6xl px-4 py-10 md:px-6">
        <ErrorState
          message={state.loadError ?? 'Unable to load the cart.'}
          onRetry={() => void refreshCart().catch(() => undefined)}
        />
      </main>
    )
  }

  if (!state.cart || state.cart.items.length === 0) {
    return (
      <main className="raqami-shell mx-auto w-full max-w-6xl px-4 py-10 md:px-6">
        <h1 className="text-[32px] font-semibold">Shopping cart</h1>

        {state.mutationError ? (
          <div className="mt-5">
            <ErrorState message={state.mutationError} />
          </div>
        ) : null}

        <div className="mt-7">
          <EmptyState
            title="Your cart is empty."
            actionLabel="Browse products"
            onAction={() => navigate('/')}
          />
        </div>
      </main>
    )
  }

  return (
    <main className="raqami-shell mx-auto w-full max-w-6xl px-4 py-10 md:px-6">
      <h1 className="text-[32px] font-semibold">Shopping cart</h1>

      {state.mutationError ? (
        <div className="mt-5">
          <ErrorState message={state.mutationError} />
        </div>
      ) : null}

      <div className="mt-7 grid gap-5 lg:grid-cols-[1fr_340px]">
        <div>
          {checkoutMessage ? (
            <div className="mb-4">
              <ErrorState
                message={
                  checkoutCode === 'PAYMENT_FAILED'
                    ? 'Payment failed. Your cart has not changed, so you can try again.'
                    : checkoutMessage
                }
                onRetry={
                  checkoutCode === 'PAYMENT_FAILED'
                    ? () => void handleCheckout()
                    : undefined
                }
              />
            </div>
          ) : null}

          <ul className="grid gap-4">
            {state.cart.items.map(({ product, quantity }) => (
              <li
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#17171c] p-5"
                key={product.id}
              >
                <div>
                  <h2 className="text-lg font-semibold">{product.title}</h2>

                  <p className="mt-1 text-sm text-cyan">
                    ${Number(product.price).toFixed(2)}
                  </p>

                  <p className="mt-1 text-xs text-muted">
                    Quantity: {quantity}
                  </p>
                </div>

                <button
                  className="rounded-xl border border-white/10 px-4 py-2 text-sm text-muted transition hover:border-red-400/40 hover:text-red-100"
                  type="button"
                  disabled={isProcessing}
                  onClick={() =>
                    void removeItem(product.id).catch(() => undefined)
                  }
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </div>

        <aside className="h-fit rounded-2xl border border-white/10 bg-[#17171c] p-6">
          <h2 className="text-lg font-semibold">Order summary</h2>

          <div className="mt-5 flex items-center justify-between border-b border-white/10 pb-5">
            <span className="text-sm text-muted">Total</span>
            <strong className="text-xl">
              ${Number(state.cart.total).toFixed(2)}
            </strong>
          </div>

          <button
            className="mt-5 w-full rounded-xl bg-brand px-5 py-3.5 text-sm font-semibold text-white transition hover:opacity-90"
            type="button"
            disabled={isProcessing}
            onClick={() => void handleCheckout()}
          >
            {isProcessing ? 'Processing...' : 'Proceed to checkout'}
          </button>

          {isProcessing ? (
            <div className="mt-4">
              <Spinner label="Processing checkout..." />
            </div>
          ) : null}
        </aside>
      </div>
    </main>
  )
}
