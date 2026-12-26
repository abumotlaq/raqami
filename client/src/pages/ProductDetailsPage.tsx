
import { useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { EmptyState } from '../components/ui/EmptyState'
import { ErrorState } from '../components/ui/ErrorState'
import { Spinner } from '../components/ui/Spinner'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useProduct } from '../hooks/useProduct'
import { getErrorMessage } from '../services/api'
import { getCategoryLabel } from '../../../design/components/categoryLabels'

export function ProductDetailsPage() {
  const { id = '' } = useParams()
  const { data, status, error, retry } = useProduct(id)
  const { user } = useAuth()
  const { addItem } = useCart()
  const navigate = useNavigate()
  const location = useLocation()

  const [isAdding, setIsAdding] = useState(false)
  const [cartError, setCartError] = useState<string | null>(null)
  const [added, setAdded] = useState(false)

  async function handleAddToCart() {
    if (!user) {
      navigate('/login', {
        state: {
          from: `${location.pathname}${location.search}${location.hash}`,
        },
      })
      return
    }

    setCartError(null)
    setAdded(false)
    setIsAdding(true)

    try {
      await addItem(id)
      setAdded(true)
    } catch (requestError: unknown) {
      setCartError(getErrorMessage(requestError))
    } finally {
      setIsAdding(false)
    }
  }

  if (status === 'loading') {
    return (
      <main className="raqami-shell grid flex-1 place-items-center px-4">
        <Spinner label="Loading product..." />
      </main>
    )
  }

  if (status === 'error') {
    return (
      <main className="raqami-shell mx-auto w-full max-w-6xl flex-1 px-4 py-10 md:px-6">
        <ErrorState
          message={error ?? 'Unable to load this product.'}
          onRetry={retry}
        />
      </main>
    )
  }

  if (!data) {
    return (
      <main className="raqami-shell mx-auto w-full max-w-6xl flex-1 px-4 py-10 md:px-6">
        <EmptyState
          title="This product is unavailable."
          actionLabel="Browse products"
          onAction={() => navigate('/')}
        />
      </main>
    )
  }

  return (
    <main className="raqami-shell mx-auto w-full max-w-6xl flex-1 px-4 py-10 md:px-6">
      <Link
        className="mb-6 inline-block text-sm text-muted transition hover:text-cyan"
        to="/"
      >
        ← Back to products
      </Link>

      <section className="grid overflow-hidden rounded-2xl border border-white/10 bg-[#17171c] lg:grid-cols-[1.15fr_.85fr]">
        <div className="min-h-[320px] bg-brand/10">
          <img
            className="h-full max-h-[520px] w-full object-cover"
            src={data.imageUrl}
            alt={data.title}
          />
        </div>

        <div className="flex flex-col justify-center p-6 md:p-10">
          <span className="w-fit rounded-full border border-cyan/20 bg-cyan/10 px-3 py-1 text-xs text-cyan">
            {getCategoryLabel(data.category)}
          </span>

          <h1 className="mt-5 text-[32px] font-semibold leading-tight">
            {data.title}
          </h1>

          <p className="mt-5 leading-7 text-muted">
            {data.description}
          </p>

          <div className="mt-8 border-y border-white/10 py-5">
            <p className="text-xs text-muted">Price</p>
            <p className="mt-1 text-3xl font-semibold">
              ${Number(data.price).toFixed(2)}
            </p>
          </div>

          {cartError ? (
            <div className="mt-4">
              <ErrorState message={cartError} />
            </div>
          ) : null}

          {added ? (
            <p
              className="mt-4 rounded-xl border border-cyan/20 bg-cyan/10 px-4 py-3 text-sm text-cyan"
              role="status"
            >
              Added to cart successfully.
            </p>
          ) : null}

          <button
            className="mt-6 rounded-xl bg-brand px-6 py-4 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            type="button"
            disabled={isAdding}
            onClick={() => void handleAddToCart()}
          >
            {isAdding ? 'Adding to cart...' : 'Add to cart'}
          </button>

          {user ? (
            <Link
              className="mt-3 text-center text-sm text-cyan transition hover:underline"
              to="/cart"
            >
              View cart
            </Link>
          ) : null}
        </div>
      </section>
    </main>
  )
}
