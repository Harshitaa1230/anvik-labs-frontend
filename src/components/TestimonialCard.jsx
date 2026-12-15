function initials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

function FeaturedCard({ item, minHeight }) {
  return (
    <figure
      className={`group relative flex w-full flex-col overflow-hidden rounded-3xl bg-surface text-left shadow-soft transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-lift ${minHeight}`}
    >
      <div className="dotted-texture absolute inset-0" aria-hidden="true" />

      <span
        className="absolute left-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-background text-accent shadow-soft"
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4 translate-x-px" fill="currentColor">
          <path d="M8 5l11 7-11 7V5z" />
        </svg>
      </span>

      <div className="relative mt-auto bg-featured px-5 pb-5 pt-16">
        <span className="block text-paragraph-xs text-background opacity-80">{item.company}</span>
        <blockquote className="mt-1 text-paragraph-sm font-semibold text-background">
          {item.quote}
        </blockquote>
      </div>

      <figcaption className="sr-only">
        {item.name}, {item.role}, {item.company}
      </figcaption>
    </figure>
  )
}

function TextCard({ item, minHeight }) {
  return (
    <figure
      className={`group relative w-full rounded-3xl bg-surface p-5 text-left shadow-soft transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-lift sm:p-6 ${minHeight}`}
    >
      <span
        className="pointer-events-none absolute right-5 top-1 text-6xl leading-none text-hairline"
        aria-hidden="true"
      >
        “
      </span>

      <figcaption className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-tint text-button-sm font-semibold text-accent">
          {initials(item.name)}
        </span>
        <span className="min-w-0">
          <span className="block text-paragraph-sm font-semibold text-text-primary">{item.name}</span>
          <span className="block text-paragraph-xs text-text-secondary">
            {item.role}, {item.company}
          </span>
        </span>
      </figcaption>

      <blockquote className="mt-6 text-paragraph-sm text-text-primary">{item.quote}</blockquote>
    </figure>
  )
}

export default function TestimonialCard({ item, minHeight = '' }) {
  return item.featured ? (
    <FeaturedCard item={item} minHeight={minHeight} />
  ) : (
    <TextCard item={item} minHeight={minHeight} />
  )
}
