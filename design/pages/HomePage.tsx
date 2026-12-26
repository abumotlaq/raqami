import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useProducts } from '../../client/src/hooks/useProducts'
import { Spinner } from '../../client/src/components/ui/Spinner'
import { ErrorState } from '../../client/src/components/ui/ErrorState'
import { EmptyState } from '../../client/src/components/ui/EmptyState'
import { Pagination } from '../../client/src/components/ui/Pagination'
import { getCategoryLabel } from '../components/categoryLabels'

const categories = [
  { label: 'E-books', apiValue: 'كتب إلكترونية', mark: 'EB' },
  { label: 'Design Templates', apiValue: 'قوالب تصميم', mark: 'DT' },
  { label: 'Code & Scripts', apiValue: 'أكواد برمجية', mark: 'CS' },
  { label: 'Sound Effects', apiValue: 'مؤثرات صوتية', mark: 'FX' },
]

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
      <Link className="block h-full" to={`/products/${encodeURIComponent(product.id)}`}>
        <div className="aspect-[16/10] overflow-hidden bg-brand/10">
          <img
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.025]"
            src={product.imageUrl}
            alt={product.title}
            loading="lazy"
          />
        </div>
        <div className="p-4 md:p-5">
          <h3 className="line-clamp-2 min-h-12 text-lg font-semibold leading-6">{product.title}</h3>
          <p className="mt-2 text-sm text-[#00E5FF]">{getCategoryLabel(product.category)}</p>
          <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-4">
            <span className="text-sm text-muted">Digital download</span>
            <strong className="text-lg">${Number(product.price).toFixed(2)}</strong>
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
    <main className="raqami-shell overflow-hidden pb-12">
      <section className="mx-auto max-w-6xl px-4 pt-5 md:px-6">
        <div className="relative min-h-[280px] overflow-hidden rounded-[24px] border border-brand/20 bg-[#17171c] md:min-h-[360px]">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "linear-gradient(90deg,rgba(18,18,18,.78),rgba(18,18,18,.28)),url('https://images.unsplash.com/photo-1593642532400-2682810df593?auto=format&fit=crop&w=1600&q=85')",
            }}
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(0,229,255,.12),transparent_28%),radial-gradient(circle_at_20%_80%,rgba(124,58,237,.18),transparent_32%)]" />
          <div className="relative flex min-h-[280px] max-w-xl flex-col justify-center px-6 py-10 md:min-h-[360px] md:px-12">
            <span className="mb-4 w-fit rounded-full border border-cyan/25 bg-cyan/10 px-3 py-1 text-xs font-semibold text-cyan">
              Digital marketplace
            </span>
            <h1 className="text-[32px] font-semibold leading-tight md:text-[44px]">
              Everything digital, ready to download
            </h1>
            <p className="mt-4 max-w-lg text-base leading-7 text-muted">
              Explore professionally crafted books, templates, code projects, and sound effects.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a className="rounded-xl bg-brand px-5 py-3 text-sm font-semibold shadow-[0_12px_28px_rgba(124,58,237,.28)]" href="#products">
                Browse products
              </a>
              <a className="rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm" href="#categories">
                View categories
              </a>
            </div>
          </div>
        </div>

        <div className="relative z-10 mx-auto -mt-8 grid max-w-4xl grid-cols-1 gap-3 px-2 sm:grid-cols-3">
          {[
            ['Instant download', 'Receive access immediately after purchase'],
            ['Secure checkout', 'Keep your cart and order history organized'],
            ['Curated products', 'Browse focused digital product categories'],
          ].map(([title, text]) => (
            <article key={title} className="rounded-2xl border border-white/10 bg-[#17171c] px-4 py-4 text-center shadow-[0_14px_30px_rgba(0,0,0,.30)]">
              <h2 className="text-sm font-semibold">{title}</h2>
              <p className="mt-1 text-xs leading-5 text-muted">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-6xl px-4 pt-14 md:px-6">
        <h2 className="mb-5 text-[32px] font-semibold">Categories</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {categories.map((item) => (
            <button
              key={item.apiValue}
              type="button"
              onClick={() => updateCategory(category === item.apiValue ? '' : item.apiValue)}
              className={`flex min-h-32 flex-col items-center justify-center rounded-2xl border px-4 text-center transition md:min-h-40 ${
                category === item.apiValue
                  ? 'border-brand bg-brand/20'
                  : 'border-white/10 bg-[#17171c] hover:border-brand/50'
              }`}
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl border border-cyan/20 bg-[#111217] text-sm font-semibold text-cyan">
                {item.mark}
              </span>
              <span className="mt-3 text-base font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section id="products" className="mx-auto max-w-6xl px-4 pt-14 md:px-6">
        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan">Marketplace</p>
            <h2 className="text-[32px] font-semibold">Featured products</h2>
          </div>
          <label className="flex w-full items-center rounded-xl border border-white/10 bg-[#17171c] px-4 sm:w-72">
            <span className="text-muted" aria-hidden="true">⌕</span>
            <span className="sr-only">Search products</span>
            <input
              className="w-full bg-transparent px-3 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none"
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

        {status === 'loading' ? <div className="py-12"><Spinner label="Loading products" /></div> : null}
        {status === 'error' ? <ErrorState message={error ?? 'Unable to load products.'} onRetry={retry} /> : null}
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
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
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

      <section className="mx-auto max-w-6xl px-4 pt-14 md:px-6">
        <h2 className="mb-5 text-[32px] font-semibold">Today's highlights</h2>
        <div className="grid gap-4 md:grid-cols-[1.35fr_1fr]">
          <article className="min-h-64 rounded-2xl border border-brand/20 bg-[linear-gradient(135deg,#17171c,#21183a)] p-6 md:p-8">
            <span className="text-xs font-semibold text-cyan">Digital collections</span>
            <h3 className="mt-4 max-w-md text-2xl font-semibold leading-tight">Build faster with practical digital assets</h3>
            <p className="mt-4 max-w-lg text-sm leading-7 text-muted">Explore templates and resources designed to support professional digital projects.</p>
            <a className="mt-6 inline-block rounded-xl border border-cyan/30 bg-cyan/10 px-5 py-2.5 text-sm text-cyan" href="#categories">
              Explore categories
            </a>
          </article>
          <article className="min-h-64 rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_50%_25%,rgba(0,229,255,.14),transparent_35%),#17171c] p-6 text-center md:p-8">
            <span className="text-xs font-semibold text-cyan">Instant access</span>
            <div className="mx-auto mt-6 grid h-28 w-28 place-items-center rounded-full border-8 border-brand/30 bg-brand/10">
              <span className="text-2xl font-semibold">24/7</span>
            </div>
            <p className="mt-5 text-sm text-muted">Download purchased products from your library.</p>
          </article>
        </div>
      </section>
    </main>
  )
}
