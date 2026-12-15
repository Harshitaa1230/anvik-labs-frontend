import { CheckIcon, Skeleton } from './VisualBits'

export default function CardVisual1() {
  return (
    <div className="flex h-full flex-col gap-2" aria-hidden="true">
      <div className="flex items-center justify-between">
        <span className="text-badge font-semibold text-text-primary">Site check</span>
        <Skeleton width="w-10" height="h-1.5" />
      </div>

      {['Speed', 'Visitors', 'Leads'].map((label) => (
        <div key={label} className="flex items-center gap-2">
          <span className="w-14 shrink-0 text-badge text-text-secondary">{label}</span>
          <Skeleton height="h-1.5" />
          <span className="text-badge text-text-secondary">—</span>
        </div>
      ))}

      <div className="mt-auto space-y-2 border-t border-dotted border-hairline pt-2">
        {['ChatGPT', 'Google AI'].map((label, index) => (
          <div key={label} className="flex items-center justify-between gap-2">
            <span className="text-badge text-text-secondary">{label}</span>
            <div className="flex items-center gap-1">
              <span className="text-badge text-text-secondary">Mentioned?</span>
              {index === 0 ? (
                <CheckIcon className="text-accent" />
              ) : (
                <span className="h-3 w-3 rounded-full border border-hairline" />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
