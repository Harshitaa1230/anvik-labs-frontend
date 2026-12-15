const bars = ['h-8', 'h-12', 'h-10', 'h-16', 'h-11', 'h-14', 'h-9', 'h-[52px]']

export default function ServiceVisual5() {
  return (
    <div className="relative flex h-full flex-col gap-3" aria-hidden="true">
      <span className="absolute right-0 top-0 rounded-full bg-accent-tint px-2 py-0.5 text-badge font-semibold text-accent">
        6 months
      </span>

      <div className="relative mt-4 flex h-20 items-end gap-2 border-b border-hairline pb-1">
        <span className="absolute inset-x-0 top-1/2 border-t border-dotted border-hairline" />
        {bars.map((height, index) => (
          <span
            key={index}
            className={`flex-1 rounded-t-md ${index === 3 ? 'bg-accent' : 'bg-surface'} ${height}`}
          />
        ))}
      </div>

      <span className="ml-auto rounded-lg border border-hairline bg-white px-3 py-1.5 text-badge text-text-secondary shadow-soft">
        Bug fixes, updates, improvements
      </span>
    </div>
  )
}
