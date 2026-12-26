
import { Link, useNavigate, useParams } from 'react-router-dom'
import { EmptyState } from '../components/ui/EmptyState'
import { ErrorState } from '../components/ui/ErrorState'
import { Spinner } from '../components/ui/Spinner'
import { useOrderResult } from '../hooks/useOrderResult'

export function CheckoutResultPage() {
  const { orderId = '' } = useParams()
  const navigate = useNavigate()

  const { data, status, error, isPolling, retry } = useOrderResult(orderId)

  const resultCardStyle = {
    width: 'min(32rem, calc(100vw - 2rem))',
    maxWidth: '100%',
    boxSizing: 'border-box' as const,
  }

  if (status === 'loading') {
    return (
      <main className="raqami-shell box-border flex w-screen min-w-0 flex-1 flex-col items-center justify-center px-4">
        <div
          className="min-w-0 max-w-full text-center"
          style={resultCardStyle}
        >
          <h1 className="mb-4 text-[32px] font-semibold">
            Processing order
          </h1>
          <Spinner label="Checking order status..." />
        </div>
      </main>
    )
  }

  if (status === 'error') {
    return (
      <main className="raqami-shell mx-auto box-border flex w-full min-w-0 flex-1 flex-col items-center px-4 py-10 md:px-6">
        <div className="w-full min-w-0 max-w-6xl">
          <ErrorState
            message={error ?? 'Unable to load this order.'}
            onRetry={retry}
          />
        </div>
      </main>
    )
  }

  if (!data) {
    return (
      <main className="raqami-shell mx-auto box-border flex w-full min-w-0 flex-1 flex-col items-center px-4 py-10 md:px-6">
        <div className="w-full min-w-0 max-w-6xl">
          <EmptyState
            title="This order is unavailable."
            actionLabel="View orders"
            onAction={() => navigate('/orders')}
          />
        </div>
      </main>
    )
  }

  if (data.status === 'pending') {
    return (
      <main className="raqami-shell box-border flex w-screen min-w-0 flex-1 flex-col items-center justify-center px-4 py-14">
        <section
          className="box-border min-w-0 max-w-full rounded-2xl border border-white/10 bg-[#17171c] p-8 text-center"
          style={resultCardStyle}
        >
          <h1 className="text-[32px] font-semibold">
            Order pending
          </h1>

          <p className="mt-3 text-sm text-muted">
            Waiting for the order status to update.
          </p>

          <p className="mt-5 text-sm text-muted">
            Status: Pending
          </p>

          {isPolling ? (
            <div className="mt-5">
              <Spinner label="Checking order status..." />
            </div>
          ) : null}

          <p className="mt-5 text-sm">
            Order #{data.id}
          </p>

          <p className="mt-2 text-lg font-semibold">
            ${Number(data.total).toFixed(2)}
          </p>

          <Link
            className="mt-7 inline-flex w-full items-center justify-center rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            to="/library"
          >
            Go to library
          </Link>
        </section>
      </main>
    )
  }

  const isPaid = data.status === 'paid'

  return (
    <main className="raqami-shell box-border flex w-screen min-w-0 flex-1 flex-col items-center justify-center px-4 py-14">
      <section
        className="box-border min-w-0 max-w-full rounded-2xl border border-white/10 bg-[#17171c] p-8 text-center"
        style={resultCardStyle}
      >
        <span
          className={`mx-auto grid h-16 w-16 place-items-center rounded-full text-2xl font-semibold ${
            isPaid
              ? 'bg-cyan/15 text-cyan'
              : 'bg-red-500/15 text-red-300'
          }`}
          aria-label={isPaid ? 'Payment successful' : 'Payment failed'}
        >
          {isPaid ? '✓' : '!'}
        </span>

        <h1 className="mt-5 text-[32px] font-semibold">
          {isPaid ? 'Purchase complete' : 'Purchase failed'}
        </h1>

        <p className="mt-3 text-sm text-muted">
          Order #{data.id}
        </p>

        <p className="mt-2 text-lg font-semibold">
          ${Number(data.total).toFixed(2)}
        </p>

        <p className="mt-2 text-sm text-muted">
          Status: {isPaid ? 'Paid' : 'Failed'}
        </p>

        <time
          className="mt-2 block text-xs text-muted"
          dateTime={data.createdAt}
        >
          {new Date(data.createdAt).toLocaleString('en-US')}
        </time>

        <Link
          className="mt-7 inline-flex w-full items-center justify-center rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          to="/library"
        >
          Go to library
        </Link>
      </section>
    </main>
  )
}
