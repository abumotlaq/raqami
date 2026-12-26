
import { useState } from 'react'
import type { PaginationMeta } from '../../types/api'

interface PaginationProps {
  meta: PaginationMeta
  onPageChange: (page: number) => void
  onPerPageChange: (perPage: number) => void
}

interface PerPageInputProps {
  perPage: number
  onPerPageChange: (perPage: number) => void
}

function PerPageInput({
  perPage,
  onPerPageChange,
}: PerPageInputProps) {
  const [value, setValue] = useState(String(perPage))

  function updatePerPage(nextValue: string) {
    setValue(nextValue)

    const parsed = Number(nextValue)

    if (Number.isInteger(parsed) && parsed >= 1 && parsed <= 100) {
      onPerPageChange(parsed)
    }
  }

  return (
    <label className="flex items-center gap-2 text-sm text-muted">
      Items per page
      <input
        aria-label="Items per page"
        className="w-20 rounded-xl border border-white/10 bg-[#17171c] px-3 py-2 text-white"
        type="number"
        min={1}
        max={100}
        value={value}
        onChange={(event) => updatePerPage(event.target.value)}
      />
    </label>
  )
}

export function Pagination({
  meta,
  onPageChange,
  onPerPageChange,
}: PaginationProps) {
  return (
    <nav
      aria-label="Pagination"
      className="mt-8 flex flex-wrap items-center justify-center gap-3"
    >
      <button
        type="button"
        className="rounded-xl border border-white/10 bg-[#17171c] px-4 py-2 text-sm disabled:opacity-40"
        disabled={meta.currentPage <= 1}
        onClick={() => onPageChange(meta.currentPage - 1)}
      >
        Previous
      </button>

      <span className="text-sm text-muted">
        Page {meta.currentPage} of {meta.lastPage} ({meta.total} items)
      </span>

      <button
        type="button"
        className="rounded-xl border border-white/10 bg-[#17171c] px-4 py-2 text-sm disabled:opacity-40"
        disabled={meta.currentPage >= meta.lastPage}
        onClick={() => onPageChange(meta.currentPage + 1)}
      >
        Next
      </button>

      <PerPageInput
        key={meta.perPage}
        perPage={meta.perPage}
        onPerPageChange={onPerPageChange}
      />
    </nav>
  )
}
