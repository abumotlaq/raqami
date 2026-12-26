type ErrorStateProps = {
  message: string
  onRetry?: () => void
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <section
      className="rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-100"
      role="alert"
    >
      <p>{message}</p>

      {onRetry ? (
        <button
          className="mt-3 rounded-lg border border-red-300/30 px-3 py-2 text-xs"
          type="button"
          onClick={onRetry}
        >
          Try again
        </button>
      ) : null}
    </section>
  )
}