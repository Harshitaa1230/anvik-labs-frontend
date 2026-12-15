import { MiniChip, Skeleton } from '../workflow/VisualBits'

export default function ServiceVisual3() {
  return (
    <div className="relative flex h-full flex-col gap-2" aria-hidden="true">
      <div className="absolute right-0 top-7 flex gap-1">
        <MiniChip>SEO</MiniChip>
        <MiniChip>AEO</MiniChip>
        <MiniChip>GEO</MiniChip>
      </div>

      <div className="flex items-center gap-2 rounded-full border border-hairline bg-white px-3 py-2 shadow-soft">
        <span className="h-2 w-2 rounded-full border border-hairline" />
        <Skeleton width="w-2/3" height="h-1.5" />
      </div>

      {['Google', 'ChatGPT'].map((label) => (
        <div key={label} className="flex items-center gap-2 rounded-lg bg-white p-2 shadow-soft">
          <span className="w-14 shrink-0 text-badge font-semibold text-text-primary">{label}</span>
          <Skeleton height="h-1.5" />
        </div>
      ))}
    </div>
  )
}
