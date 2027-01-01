import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useProducts } from '../../src/hooks/useProducts'
import { Spinner } from '../../src/components/ui/Spinner'
import { ErrorState } from '../../src/components/ui/ErrorState'
import { EmptyState } from '../../src/components/ui/EmptyState'
import { Pagination } from '../../src/components/ui/Pagination'
import { getCategoryLabel } from '../components/categoryLabels'

const categories = [
  { label: 'E-books', apiValue: 'كتب إلكترونية', icon: 'book' },
  { label: 'Design Templates', apiValue: 'قوالب تصميم', icon: 'design' },
  { label: 'Code & Scripts', apiValue: 'أكواد برمجية', icon: 'code' },
  { label: 'Sound Effects', apiValue: 'مؤثرات صوتية', icon: 'audio' },
] as const

type CategoryIconName = 'book' | 'design' | 'code' | 'audio'

function CategoryIcon({ name }: { name: CategoryIconName }) {
  return (
    <svg
      aria-hidden="true"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
    >
      {name === 'book' ? (
        <>
          <path d="M12 7v14" />
          <path d="M3 18V5a1 1 0 0 1 1-1h4a4 4 0 0 1 4 4v13a4 4 0 0 0-4-4H4a1 1 0 0 0-1 1Z" />
          <path d="M21 18V5a1 1 0 0 0-1-1h-4a4 4 0 0 0-4 4v13a4 4 0 0 1 4-4h4a1 1 0 0 1 1 1Z" />
        </>
      ) : null}
      {name === 'design' ? (
        <>
          <path d="M12 3a9 9 0 1 0 0 18h1.2a2 2 0 0 0 1.6-3.2 1.7 1.7 0 0 1 1.4-2.8H18a3 3 0 0 0 3-3c0-5-4-9-9-9Z" />
          <circle cx="7.5" cy="10" r=".8" />
          <circle cx="10" cy="6.5" r=".8" />
          <circle cx="14" cy="6.5" r=".8" />
        </>
      ) : null}
      {name === 'code' ? (
        <>
          <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" />
        </>
      ) : null}
      {name === 'audio' ? (
        <>
          <path d="M4 10v4m4-8v12m4-16v20m4-15v10m4-7v4" />
        </>
      ) : null}
    </svg>
  )
}

interface ProductCardProps {
  product: {
    id: string
    title: string
    category: string
    price: string
    imageUrl: string
  }
}

function ProductCard({ product }: ProductCardProps) {
  return (
    <li className="group min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#17171c] shadow-[0_14px_34px_rgba(0,0,0,.26)]">
      <Link
        className="block h-full min-w-0"
        to={`/products/${encodeURIComponent(product.id)}`}
      >
        <div className="aspect-[16/10] w-full overflow-hidden bg-brand/10">
          <img
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.025]"
            src={product.imageUrl}
            alt={product.title}
            loading="lazy"
          />
        </div>

        <div className="min-w-0 p-4 md:p-5">
          <h3 className="line-clamp-2 min-h-12 text-lg font-semibold leading-6">
            {product.title}
          </h3>
          <p className="mt-2 text-sm text-cyan">
            {getCategoryLabel(product.category)}
          </p>

          <div className="mt-4 flex min-w-0 items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
            <span className="text-sm text-muted">Digital download</span>
            <strong className="shrink-0 text-lg">
              ${Number(product.price).toFixed(2)}
            </strong>
          </div>
        </div>
      </Link>
    </li>
  )
}

export function HomePage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(12)

  const { data, status, error, retry } = useProducts({
    search: search || undefined,
    category: category || undefined,
    page,
    per_page: perPage,
  })

  function updateCategory(value: string) {
    setCategory(value)
    setPage(1)
  }

  return (
    <main className="raqami-shell block w-full min-w-0 overflow-hidden pb-12">
      <section className="mx-auto w-full max-w-6xl min-w-0 px-4 pt-5 md:px-6">
        {/* Hero */}
        <div className="relative isolate min-h-[300px] w-full min-w-0 overflow-hidden rounded-[24px] border border-brand/20 bg-[#17171c] md:min-h-[380px]">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "linear-gradient(90deg,rgba(18,18,18,.82),rgba(18,18,18,.30)),url('https://images.unsplash.com/photo-1593642532400-2682810df593?auto=format&fit=crop&w=1600&q=85')",
            }}
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(0,229,255,.12),transparent_28%),radial-gradient(circle_at_20%_80%,rgba(124,58,237,.18),transparent_32%)]"
          />

          <div className="relative z-10 flex min-h-[300px] w-full min-w-0 items-center px-6 py-10 md:min-h-[380px] md:px-12">
            <div className="w-full min-w-0 max-w-[46rem] flex-none">
              <span className="mb-4 inline-flex w-fit max-w-full rounded-full border border-cyan/25 bg-cyan/10 px-3 py-1 text-xs font-semibold text-cyan">
                Digital marketplace
              </span>

              <h1 className="block w-full max-w-none whitespace-normal break-normal text-[32px] font-semibold leading-[1.15] [overflow-wrap:normal] md:text-[44px]">
                Everything digital, ready to download
              </h1>

              <p className="mt-4 block w-full max-w-[40rem] whitespace-normal break-normal text-base leading-7 text-muted [overflow-wrap:normal]">
                Explore professionally crafted books, templates, code projects,
                and sound effects.
              </p>

              <div className="mt-7 flex w-full min-w-0 flex-wrap items-center gap-3">
                <a
                  className="inline-flex max-w-full items-center justify-center rounded-xl bg-brand px-5 py-3 text-sm font-semibold shadow-[0_12px_28px_rgba(124,58,237,.28)]"
                  href="#products"
                >
                  Browse products
                </a>
                <a
                  className="inline-flex max-w-full items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm"
                  href="#categories"
                >
                  View categories
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="relative z-10 mx-auto -mt-8 grid w-full max-w-4xl min-w-0 grid-cols-1 gap-3 px-2 sm:grid-cols-3">
          {[
            ['Instant download', 'Receive access immediately after purchase'],
            ['Secure checkout', 'Keep your cart and order history organized'],
            ['Curated products', 'Browse focused digital product categories'],
          ].map(([title, text]) => (
            <article
              key={title}
              className="min-w-0 rounded-2xl border border-white/10 bg-[#17171c] px-4 py-4 text-center shadow-[0_14px_30px_rgba(0,0,0,.30)]"
            >
              <h2 className="text-sm font-semibold">{title}</h2>
              <p className="mt-1 text-xs leading-5 text-muted">{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section
        id="categories"
        className="mx-auto w-full max-w-6xl min-w-0 px-4 pt-14 md:px-6"
      >
        <h2 className="mb-5 text-[32px] font-semibold">Categories</h2>

        <div className="grid w-full min-w-0 grid-cols-2 gap-3 md:grid-cols-4">
          {categories.map((item) => (
            <button
              key={item.apiValue}
              type="button"
              onClick={() =>
                updateCategory(category === item.apiValue ? '' : item.apiValue)
              }
              className={`flex min-h-32 min-w-0 flex-col items-center justify-center rounded-2xl border px-4 text-center transition md:min-h-40 ${
                category === item.apiValue
                  ? 'border-brand bg-brand/20'
                  : 'border-white/10 bg-[#17171c] hover:border-brand/50'
              }`}
              aria-pressed={category === item.apiValue}
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-cyan/20 bg-[#111217] text-sm font-semibold text-cyan">
                <CategoryIcon name={item.icon} />
              </span>
              <span className="mt-3 text-base font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Products */}
      <section
        id="products"
        className="mx-auto w-full max-w-6xl min-w-0 px-4 pt-14 md:px-6"
      >
        <div className="mb-5 flex min-w-0 flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan">
              Marketplace
            </p>
            <h2 className="text-[32px] font-semibold">Featured products</h2>
          </div>

          <label className="flex w-full min-w-0 items-center rounded-xl border border-white/10 bg-[#17171c] px-4 sm:w-72 sm:shrink-0">
            <span className="shrink-0 text-muted" aria-hidden="true">
              ⌕
            </span>
            <span className="sr-only">Search products</span>
            <input
              className="w-full min-w-0 bg-transparent px-3 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none"
              type="search"
              placeholder="Search products"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value)
                setPage(1)
              }}
            />
          </label>
        </div>

        {status === 'loading' ? (
          <div className="py-12">
            <Spinner label="Loading products..." />
          </div>
        ) : null}

        {status === 'error' ? (
          <ErrorState
            message={error ?? 'Unable to load products.'}
            onRetry={retry}
          />
        ) : null}

        {status === 'success' && data?.data.length === 0 ? (
          <EmptyState
            title="No products match these filters."
            actionLabel="Clear filters"
            onAction={() => {
              setSearch('')
              setCategory('')
              setPage(1)
            }}
          />
        ) : null}

        {status === 'success' && data && data.data.length > 0 ? (
          <>
            <ul className="grid w-full min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {data.data.map((product) => (
                <ProductCard key={product.id} product={product} />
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
          </>
        ) : null}
      </section>

      {/* Today's highlights */}
      <section className="mx-auto w-full max-w-6xl min-w-0 px-4 pt-14 md:px-6">
        <h2 className="mb-5 text-[32px] font-semibold">Today's highlights</h2>

        <div className="grid w-full min-w-0 grid-cols-1 gap-4 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <article className="flex min-h-64 min-w-0 w-full flex-col items-start rounded-2xl border border-brand/20 bg-[linear-gradient(135deg,#17171c,#21183a)] p-6 md:p-8">
            <span className="text-xs font-semibold text-cyan">
              Digital collections
            </span>

            <h3 className="mt-4 w-full max-w-none text-2xl font-semibold leading-tight break-normal [overflow-wrap:normal]">
              Build faster with practical digital assets
            </h3>

            <p className="mt-4 w-full max-w-none text-sm leading-7 text-muted break-normal [overflow-wrap:normal]">
              Explore templates and resources designed to support professional
              digital projects.
            </p>

            <a
              className="mt-6 inline-flex max-w-full items-center rounded-xl border border-cyan/30 bg-cyan/10 px-5 py-2.5 text-sm text-cyan"
              href="#categories"
            >
              Explore categories
            </a>
          </article>

          <article className="flex min-h-64 min-w-0 w-full flex-col items-center rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_50%_25%,rgba(0,229,255,.14),transparent_35%),#17171c] p-6 text-center md:p-8">
            <span className="text-xs font-semibold text-cyan">
              Instant access
            </span>

            <div className="mx-auto mt-6 grid h-28 w-28 shrink-0 place-items-center rounded-full border-8 border-brand/30 bg-brand/10">
              <span className="text-2xl font-semibold">24/7</span>
            </div>

            <p className="mt-5 w-full max-w-none text-sm leading-6 text-muted break-normal [overflow-wrap:normal]">
              Download purchased products from your library.
            </p>
          </article>
        </div>
      </section>
    </main>
  )
}
