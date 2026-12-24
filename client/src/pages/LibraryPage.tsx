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
    return <Spinner />
  }
  if (status === 'error') {
    return (
      <ErrorState
        message={error ?? 'تعذر تحميل المكتبة.'}
        onRetry={retry}
      />
    )
  }
  if (!data || data.data.length === 0) {
    return (
      <main className="space-y-md p-md">
        <h1 className="text-heading">المكتبة</h1>
        <EmptyState title="مكتبتك فارغة." />
        <Link to="/">تصفح المنتجات</Link>
      </main>
    )
  }

  return (
    <main className="space-y-md p-md">
      <h1 className="text-heading">المكتبة</h1>
      <ul className="grid gap-md sm:grid-cols-2">
        {data.data.map(({ product, purchasedAt }) => (
          <li
            className="space-y-sm rounded-card border border-border bg-surface p-md"
            key={product.id}
          >
            <h2 className="text-subheading">{product.title}</h2>
            <p>
              تم الشراء في{' '}
              <time dateTime={purchasedAt}>{purchasedAt}</time>
            </p>
            <DownloadButton productId={product.id} />
          </li>
        ))}
      </ul>
    </main>
  )
}
