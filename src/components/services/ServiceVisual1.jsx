import { CursorIcon, Skeleton } from '../workflow/VisualBits'

export default function ServiceVisual1() {
  return (
    <div className="relative flex h-full items-center justify-center" aria-hidden="true">
      <div className="relative w-full max-w-[220px] rounded-xl border border-hairline bg-white p-3 shadow-soft">
        <span className="absolute inset-x-2 top-1/2 border-t border-dotted border-hairline" />
        <span className="absolute inset-y-2 left-1/2 border-l border-dotted border-hairline" />

        <div className="relative space-y-2">
          <Skeleton width="w-3/4" />
          <span className="inline-flex rounded-full bg-accent px-2 py-1 text-badge font-semibold text-text-primary">
            Button
          </span>
          <div className="space-y-1 rounded-lg bg-surface p-2">
            <Skeleton width="w-2/3" height="h-1.5" />
            <Skeleton width="w-1/2" height="h-1.5" />
          </div>
        </div>
      </div>

      <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-accent-tint px-2 py-0.5 text-badge font-semibold text-accent">
        <span className="[&>svg]:h-3 [&>svg]:w-3">
          <CursorIcon />
        </span>
        Design
      </span>
    </div>
  )
}
