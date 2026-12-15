export function Skeleton({ width = 'w-full', height = 'h-2' }) {
  return <span className={`block rounded-full bg-surface ${width} ${height}`} aria-hidden="true" />
}

export function MiniChip({ children, active = false }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-hairline px-2 py-0.5 text-badge ${
        active ? 'bg-accent-tint text-accent' : 'bg-background text-text-secondary'
      }`}
    >
      {children}
    </span>
  )
}

export function CheckIcon({ className = '' }) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={`h-3 w-3 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2.5 6.5l2.2 2.2L9.5 4" />
    </svg>
  )
}

export function CursorIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 text-accent" fill="currentColor" aria-hidden="true">
      <path d="M5 3l14 8-6.4 1.7L9.6 19 5 3z" />
    </svg>
  )
}
