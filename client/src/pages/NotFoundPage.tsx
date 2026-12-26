
import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <main className="raqami-shell grid flex-1 place-items-center px-4 py-16 text-center">
      <section>
        <span className="text-7xl font-bold text-brand/60">404</span>

        <h1 className="mt-5 text-[32px] font-semibold">
          Page not found
        </h1>

        <p className="mt-3 text-muted">
          The requested page could not be found.
        </p>

        <Link
          className="mt-7 inline-block rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          to="/"
        >
          Return home
        </Link>
      </section>
    </main>
  )
}
