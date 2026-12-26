type EmptyStateProps = {
  title: string
  actionLabel?: string
  onAction?: () => void
}

export function EmptyState({
  title,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <section className="rounded-2xl border border-white/10 bg-[#17171c] px-6 py-12 text-center">
      <p className="text-muted">{title}</p>
      {actionLabel && onAction ? (
        <button className="mt-5 rounded-xl bg-brand px-5 py-3 text-sm font-semibold" type="button" onClick={onAction}>
          {actionLabel}
        </button>
      ) : null}
    </section>
  )
}
