import { CursorIcon, MiniChip, Skeleton } from './VisualBits'

export default function CardVisual2() {
  return (
    <div className="relative flex h-full flex-col gap-2" aria-hidden="true">
      <div className="absolute right-0 top-0 flex gap-1">
        <MiniChip>SEO</MiniChip>
        <MiniChip>AEO</MiniChip>
        <MiniChip>GEO</MiniChip>
      </div>

      <div className="flex items-center gap-2 border-b border-hairline pb-2">
        <span className="h-2 w-2 rounded-full bg-surface" />
        <Skeleton width="w-10" height="h-1.5" />
        <Skeleton width="w-8" height="h-1.5" />
      </div>

      <div className="space-y-1.5 pt-1">
        <Skeleton width="w-4/5" height="h-2.5" />
        <Skeleton width="w-3/5" height="h-1.5" />
        <Skeleton width="w-2/3" height="h-1.5" />
      </div>

      <div className="mt-auto flex items-end justify-between">
        <span className="rounded-full bg-accent px-3 py-1 text-badge font-semibold text-text-primary">
          Book a call
        </span>
        <CursorIcon />
      </div>
    </div>
  )
}
