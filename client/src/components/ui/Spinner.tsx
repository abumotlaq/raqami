type SpinnerProps = {
  label?: string
}

export function Spinner({ label = 'جارٍ التحميل' }: SpinnerProps) {
  return (
    <span role="status" aria-live="polite">
      {label}
    </span>
  )
}
