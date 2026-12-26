
import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import { EmptyState } from '../components/ui/EmptyState'
import { ErrorState } from '../components/ui/ErrorState'
import { Pagination } from '../components/ui/Pagination'
import { Spinner } from '../components/ui/Spinner'
import { useApiResource } from '../hooks/useApiResource'
import { getAdminOrders } from '../services/api'
import type { AdminOrder, Paginated } from '../types/api'

export function AdminOrdersPage() {
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(12)

  const loadOrders = useCallback(
    () => getAdminOrders({ page, per_page: perPage }),
    [page, perPage],
  )

  const { data, status, error, retry } =
    useApiResource<Paginated<AdminOrder>>(loadOrders)

  if (status === 'loading') {
    return <Spinner />
  }

  if (status === 'error') {
    return (
      <ErrorState
        message={error ?? 'Unable to load admin orders.'}
        onRetry={retry}
      />
    )
  }

  if (!data || data.data.length === 0) {
    return (
      <main className="raqami-shell mx-auto w-full max-w-6xl px-4 py-10 md:px-6">
        <h1 className="text-[32px] font-semibold">Manage orders</h1>

        <div className="mt-7">
          <EmptyState title="No orders are available." />

          <Link
            className="mt-4 inline-block text-sm text-cyan"
            to="/admin/products"
          >
            Manage products
          </Link>

          {data ? (
            <div className="mt-7">
              <Pagination
                meta={data.meta}
                onPageChange={setPage}
                onPerPageChange={(value) => {
                  setPerPage(value)
                  setPage(1)
                }}
              />
            </div>
          ) : null}
        </div>
      </main>
    )
  }

  return (
    <main className="raqami-shell mx-auto w-full max-w-6xl px-4 py-10 md:px-6">
      <h1 className="text-[32px] font-semibold">Manage orders</h1>

      <div className="mt-7 overflow-x-auto rounded-2xl border border-white/10 bg-[#17171c]">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead>
            <tr>
              <th className="border-b border-border p-sm">Order</th>
              <th className="border-b border-border p-sm">Status</th>
              <th className="border-b border-border p-sm">Total</th>
              <th className="border-b border-border p-sm">Customer</th>
              <th className="border-b border-border p-sm">Items</th>
            </tr>
          </thead>

          <tbody>
            {data.data.map((order) => (
              <tr key={order.id}>
                <td className="border-b border-border p-sm">
                  {order.id}
                </td>

                <td className="border-b border-border p-sm">
                  {order.status === 'paid'
                    ? 'Paid'
                    : order.status === 'failed'
                      ? 'Failed'
                      : 'Pending'}
                </td>

                <td className="border-b border-border p-sm">
                  {Number(order.total).toFixed(2)}
                </td>

                <td className="border-b border-border p-sm">
                  <p>{order.user.name}</p>
                  <p className="text-sm text-muted">{order.user.email}</p>
                </td>

                <td className="border-b border-border p-sm">
                  <ul className="grid gap-xs">
                    {order.items.map((item) => (
                      <li key={item.productId}>
                        {item.title} — {Number(item.unitPrice).toFixed(2)}
                      </li>
                    ))}
                  </ul>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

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
