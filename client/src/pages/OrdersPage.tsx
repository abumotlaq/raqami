import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import { EmptyState } from '../components/ui/EmptyState'
import { ErrorState } from '../components/ui/ErrorState'
import { Pagination } from '../components/ui/Pagination'
import { Spinner } from '../components/ui/Spinner'
import { useApiResource } from '../hooks/useApiResource'
import { getOrders } from '../services/api'
import type { Order, Paginated } from '../types/api'

export function OrdersPage() {
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(12)
  const loadOrders = useCallback(
    () => getOrders({ page, per_page: perPage }),
    [page, perPage],
  )
  const { data, status, error, retry } =
    useApiResource<Paginated<Order>>(loadOrders)

  if (status === 'loading') {
    return <Spinner />
  }
  if (status === 'error') {
    return (
      <ErrorState
        message={error ?? 'Unable to load orders.'}
        onRetry={retry}
      />
    )
  }
  if (!data || data.data.length === 0) {
    return (
      <main className="raqami-shell mx-auto w-full max-w-6xl px-4 py-10 md:px-6">
        <h1 className="text-[32px] font-semibold">My orders</h1>
        <div className="mt-7">
        <EmptyState title="No orders are available." />
        <Link className="mt-4 inline-block text-sm text-cyan" to="/">Browse products</Link>
        {data ? (
          <Pagination
            meta={data.meta}
            onPageChange={setPage}
            onPerPageChange={(value) => {
              setPerPage(value)
              setPage(1)
            }}
          />
        ) : null}
        </div>
      </main>
    )
  }

  return (
    <main className="raqami-shell mx-auto w-full max-w-6xl px-4 py-10 md:px-6">
      <h1 className="text-[32px] font-semibold">My orders</h1>
      <ul className="mt-7 grid gap-4">
        {data.data.map((order) => (
          <li
            className="rounded-2xl border border-white/10 bg-[#17171c] p-5"
            key={order.id}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-semibold">Order #{order.id}</h2>
              <span className="rounded-full border border-cyan/20 bg-cyan/10 px-3 py-1 text-xs text-cyan">{order.status}</span>
            </div>
            <p className="mt-3 text-sm text-muted">Total: <span className="text-white">${Number(order.total).toFixed(2)}</span></p>
            <time className="mt-1 block text-xs text-muted" dateTime={order.createdAt}>{new Date(order.createdAt).toLocaleString('en-US')}</time>
            <ul className="grid gap-sm">
              {order.items.map((item) => (
                <li key={item.productId}>
                  {item.title} — {Number(item.unitPrice).toFixed(2)}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <Pagination
        meta={data.meta}
        onPageChange={setPage}
        onPerPageChange={(value) => {
          setPerPage(value)
          setPage(1)
        }}
      />
    </main>
  )
}
