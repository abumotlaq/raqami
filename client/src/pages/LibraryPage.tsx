
import { useCallback } from 'react'
import { Link } from 'react-router-dom'
import { DownloadButton } from '../components/library/DownloadButton'
import { EmptyState } from '../components/ui/EmptyState'
import { ErrorState } from '../components/ui/ErrorState'
import { Spinner } from '../components/ui/Spinner'
import { useApiResource } from '../hooks/useApiResource'
import { getLibrary } from '../services/api'
import type { LibraryResponse } from '../types/api'

export function LibraryPage() {
  const loadLibrary = useCallback(() => getLibrary(), [])
  const { data, status, error, retry } =
    useApiResource<LibraryResponse>(loadLibrary)

  if (status === 'loading') {
    return <Spinner label="Loading your library..." />
  }

  if (status === 'error') {
    return (
      <main className="raqami-shell mx-auto w-full max-w-6xl px-4 py-10 md:px-6">
        <ErrorState
          message={error ?? 'Unable to load your library.'}
          onRetry={retry}
        />
      </main>
    )
  }

  if (!data || data.data.length === 0) {
    return (
      <main className="raqami-shell mx-auto w-full max-w-6xl px-4 py-10 md:px-6">
        <h1 className="text-[32px] font-semibold">My library</h1>

        <div className="mt-7">
          <EmptyState title="Your library is empty." />

          <Link
            className="mt-4 inline-block text-sm text-cyan transition hover:opacity-80"
            to="/"
          >
            Browse products
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="raqami-shell mx-auto w-full max-w-6xl px-4 py-10 md:px-6">
      <div>
        <h1 className="text-[32px] font-semibold">My library</h1>
        <p className="mt-2 text-sm text-muted">
          Access and download your purchased products.
        </p>
      </div>

      <ul className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {data.data.map(({ product, purchasedAt }) => (
          <li
            className="overflow-hidden rounded-2xl border border-white/10 bg-[#17171c] shadow-[0_14px_34px_rgba(0,0,0,.2)]"
            key={product.id}
          >
            <img
              className="h-48 w-full object-cover"
              src={product.imageUrl}
              alt={product.title}
              loading="lazy"
            />

            <div className="p-5">
              <h2 className="text-lg font-semibold">
                {product.title}
              </h2>

              <p className="mt-2 text-xs text-muted">
                Purchased on{' '}
                <time dateTime={purchasedAt}>
                  {new Date(purchasedAt).toLocaleDateString('en-US')}
                </time>
              </p>

              <div className="mt-5">
                <DownloadButton productId={product.id} />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </main>
  )
}
