import { CheckIcon, MiniChip } from './VisualBits'

const checks = ['Phone', 'Tablet', 'Desktop', 'Speed', 'Forms', 'Tracking']

export default function CardVisual5() {
  return (
    <div className="flex h-full flex-col gap-2" aria-hidden="true">
      <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
        {checks.map((item) => (
          <div key={item} className="flex items-center gap-1.5">
            <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-accent-tint text-accent">
              <CheckIcon />
            </span>
            <span className="text-badge text-text-secondary">{item}</span>
          </div>
        ))}
      </div>

      <div className="mt-auto flex flex-wrap gap-1 border-t border-hairline pt-2">
        {['Code', 'Design files', 'Guides'].map((item) => (
          <MiniChip key={item}>{item}</MiniChip>
        ))}
      </div>
    </div>
  )
}
