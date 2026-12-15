export default function Avatar() {
  return (
    <span
      className="inline-flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-full bg-background"
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="h-full w-full text-text-primary">
        <circle cx="12" cy="12" r="12" fill="currentColor" opacity="0.12" />
        <circle cx="12" cy="9" r="3.2" fill="currentColor" />
        <path d="M5.5 20c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5" fill="currentColor" />
      </svg>
    </span>
  )
}
