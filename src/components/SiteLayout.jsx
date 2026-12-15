import { Children, Fragment } from 'react'

/**
 * Shared page frame for every future section:
 * - centered container with inner padding
 * - dotted vertical edges running the full page height
 * - dotted horizontal separators between sections
 */
export function SiteLayout({ header, footer, children }) {
  const sections = Children.toArray(children)

  return (
    <div id="top" className="min-h-screen bg-background">
      <div className="dotted-edges mx-auto flex min-h-screen w-full max-w-[1240px] flex-col px-5 sm:px-8 lg:px-12">
        {header}
        <main className="flex-1">
          {sections.map((section, index) => (
            <Fragment key={index}>
              {index > 0 && (
                <div className="dotted-divider -mx-5 sm:-mx-8 lg:-mx-12" aria-hidden="true" />
              )}
              {section}
            </Fragment>
          ))}
        </main>

        {footer ? (
          <>
            <div className="dotted-divider -mx-5 sm:-mx-8 lg:-mx-12" aria-hidden="true" />
            {footer}
          </>
        ) : (
          <div className="dotted-divider -mx-5 sm:-mx-8 lg:-mx-12" aria-hidden="true" />
        )}
      </div>
    </div>
  )
}

export function SiteSection({ children, className = '', ...props }) {
  return (
    <section className={className} {...props}>
      {children}
    </section>
  )
}
