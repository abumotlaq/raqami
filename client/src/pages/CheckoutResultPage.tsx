import { Link, useNavigate, useParams } from 'react-router-dom'
import { EmptyState } from '../components/ui/EmptyState'
import { ErrorState } from '../components/ui/ErrorState'
import { Spinner } from '../components/ui/Spinner'
import { useOrderResult } from '../hooks/useOrderResult'

export function CheckoutResultPage() {
  const { orderId = '' } = useParams()
  const navigate = useNavigate()
  const { data, status, error, isPolling, retry } = useOrderResult(
    orderId,
  )

  if (status === 'loading') {
    return (
      <main className="raqami-shell grid flex-1 place-items-center px-4">
        <div className="text-center"><h1 className="mb-4 text-[32px] font-semibold">Processing order</h1><Spinner label="Checking order status" /></div>
      </main>
    )
  }
  if (status === 'error') {
    return (
      <main className="raqami-shell mx-auto w-full max-w-6xl px-4 py-10 md:px-6">
        <ErrorState message={error ?? 'Unable to load this order.'} onRetry={retry} />
      </main>
    )
  }
  if (!data) {
    return (
      <main className="raqami-shell mx-auto w-full max-w-6xl px-4 py-10 md:px-6">
        <EmptyState title="This order is unavailable." actionLabel="View orders" onAction={() => navigate('/orders')} />
      </main>
    )
  }
  if (data.status === 'pending') {
    return (
      <main className="raqami-shell grid flex-1 place-items-center px-4 py-14">
        <section className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#17171c] p-8 text-center">
          <h1 className="text-[32px] font-semibold">Order pending</h1>
          <p className="mt-3 text-sm text-muted">Waiting for the order status to update.</p>
          {isPolling ? <div className="mt-5"><Spinner label="Checking order status" /></div> : null}
          <p className="mt-5 text-sm">Order #{data.id}</p>
          <p className="mt-2 text-lg">${Number(data.total).toFixed(2)}</p>
          <Link className="mt-7 inline-block w-full rounded-xl bg-brand px-5 py-3 text-sm font-semibold" to="/library">Go to library</Link>
        </section>
      </main>
    )
  }

  return (
    <main className="raqami-shell grid flex-1 place-items-center px-4 py-14">
      <section className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#17171c] p-8 text-center">
      <span className={`mx-auto grid h-16 w-16 place-items-center rounded-full text-2xl ${data.status === 'paid' ? 'bg-cyan/15 text-cyan' : 'bg-red-500/15 text-red-300'}`}>{data.status === 'paid' ? '✓' : '!'}</span>
      <h1 className="mt-5 text-[32px] font-semibold">
        {data.status === 'paid' ? 'Purchase complete' : 'Purchase failed'}
      </h1>
      <p className="mt-3 text-sm text-muted">Order #{data.id}</p>
      <p className="mt-2 text-lg">${Number(data.total).toFixed(2)}</p>
      <time className="mt-2 block text-xs text-muted" dateTime={data.createdAt}>{new Date(data.createdAt).toLocaleString('en-US')}</time>
      <Link className="mt-7 inline-block w-full rounded-xl bg-brand px-5 py-3 text-sm font-semibold" to="/library">Go to library</Link>
      </section>
    </main>
  )
}
