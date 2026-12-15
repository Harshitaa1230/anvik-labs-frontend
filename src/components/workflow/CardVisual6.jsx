import { Skeleton } from './VisualBits'

export default function CardVisual6() {
  return (
    <div className="flex h-full flex-col gap-3" aria-hidden="true">
      <div className="flex items-end justify-between gap-1">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="flex flex-1 flex-col items-center gap-1">
            <span className={`h-2.5 w-2.5 rounded-full ${index === 0 ? 'bg-accent' : 'bg-hairline'}`} />
            <span className={`text-badge ${index === 0 ? 'text-text-primary' : 'text-text-secondary'}`}>
              {`Month ${index + 1}`}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-auto grid grid-cols-2 gap-3 border-t border-hairline pt-2">
        {['Before', 'After'].map((label) => (
          <div key={label} className="space-y-1.5">
            <span className="text-badge text-text-secondary">{label}</span>
            <Skeleton height="h-1.5" />
            <Skeleton width="w-4/5" height="h-1.5" />
            <Skeleton width="w-2/3" height="h-1.5" />
          </div>
        ))}
      </div>
    </div>
  )
}
