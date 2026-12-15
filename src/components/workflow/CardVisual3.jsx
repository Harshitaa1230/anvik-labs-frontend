import { Skeleton } from './VisualBits'

export default function CardVisual3() {
  return (
    <div className="relative grid h-full grid-cols-2 gap-3" aria-hidden="true">
      <div className="relative flex flex-col gap-2 rounded-lg border border-dotted border-hairline p-2">
        <span className="text-badge text-text-secondary">Design</span>
        <Skeleton height="h-8" />
        <span className="rounded-full bg-surface px-2 py-1 text-center text-badge text-text-secondary">
          Button
        </span>
        <span className="absolute inset-x-2 top-1/2 border-t border-dotted border-hairline" />
        <span className="absolute inset-y-2 left-1/2 border-l border-dotted border-hairline" />
      </div>

      <div className="flex flex-col gap-2 rounded-lg border border-hairline bg-background p-2">
        <span className="text-badge text-text-secondary">Live</span>
        <Skeleton height="h-8" />
        <span className="rounded-full bg-accent px-2 py-1 text-center text-badge font-semibold text-text-primary">
          Button
        </span>
      </div>

      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-tint px-2 py-0.5 text-badge font-semibold text-accent shadow-soft">
        Approved
      </span>
    </div>
  )
}
