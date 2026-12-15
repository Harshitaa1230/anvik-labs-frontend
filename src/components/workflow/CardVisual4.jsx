import { MiniChip } from './VisualBits'

export default function CardVisual4() {
  return (
    <div className="flex h-full flex-col gap-2" aria-hidden="true">
      <div className="flex items-center justify-between">
        <span className="text-badge font-semibold text-text-primary">Chat</span>
        <span className="h-2 w-2 rounded-full bg-accent" />
      </div>

      <div className="max-w-[85%] self-start rounded-xl rounded-bl-sm bg-surface px-2 py-1.5">
        <span className="text-badge text-text-secondary">Customer</span>
        <p className="text-badge text-text-primary">Can you sort my leads?</p>
      </div>

      <div className="max-w-[85%] self-end rounded-xl rounded-br-sm bg-accent-tint px-2 py-1.5">
        <span className="text-badge text-accent">AI</span>
        <p className="text-badge text-text-primary">I can label them for you.</p>
      </div>

      <div className="mt-auto flex gap-1 border-t border-hairline pt-2">
        <MiniChip active>Hot</MiniChip>
        <MiniChip>Warm</MiniChip>
        <MiniChip>Cold</MiniChip>
      </div>
    </div>
  )
}
