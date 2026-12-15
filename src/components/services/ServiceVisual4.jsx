import { CursorIcon } from '../workflow/VisualBits'

export default function ServiceVisual4() {
  return (
    <div className="relative flex h-full items-center justify-center" aria-hidden="true">
      <span className="absolute bottom-3 h-8 w-32 rounded-full bg-accent-tint blur-xl" />

      <span className="relative inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-badge font-semibold text-text-primary shadow-soft">
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor">
          <path d="M8 1l1.6 4.4L14 7l-4.4 1.6L8 13l-1.6-4.4L2 7l4.4-1.6L8 1z" />
        </svg>
        Ask AI
      </span>

      <span className="absolute bottom-4 right-6 [&>svg]:h-4 [&>svg]:w-4">
        <CursorIcon />
      </span>
    </div>
  )
}
