import { Skeleton } from '../workflow/VisualBits'

export default function ServiceVisual2() {
  return (
    <div className="flex h-full flex-col gap-3" aria-hidden="true">
      <div className="rounded-xl border border-hairline bg-white p-3 shadow-soft">
        <div className="mb-2 flex gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-surface" />
          <span className="h-1.5 w-1.5 rounded-full bg-surface" />
          <span className="h-1.5 w-1.5 rounded-full bg-surface" />
        </div>
        <div className="space-y-1.5">
          <Skeleton width="w-2/3" height="h-1.5" />
          <Skeleton width="w-4/5" height="h-1.5" />
          <Skeleton width="w-1/2" height="h-1.5" />
          <Skeleton width="w-3/5" height="h-1.5" />
        </div>
      </div>

      <div className="mt-auto flex items-center gap-2">
        <span className="rounded-full bg-accent-tint px-2 py-0.5 text-badge font-semibold text-accent">
          Fast
        </span>
        <span className="h-1.5 flex-1 rounded-full bg-surface">
          <span className="block h-1.5 w-3/4 rounded-full bg-accent" />
        </span>
      </div>
    </div>
  )
}
