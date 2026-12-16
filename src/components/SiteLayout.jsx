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
      <div className="dotted-edges site-frame flex min-h-screen flex-col">
        {header}
        <main className="flex-1">
          {sections.map((section, index) => (
            <Fragment key={index}>
              {index > 0 && (
                <div className="dotted-divider -mx-[16px] sm:-mx-[24px] lg:-mx-[48px]" aria-hidden="true" />
              )}
              {section}
            </Fragment>
          ))}
        </main>

        {footer ? (
          <>
            <div className="dotted-divider -mx-[16px] sm:-mx-[24px] lg:-mx-[48px]" aria-hidden="true" />
            {footer}
          </>
        ) : (
          <div className="dotted-divider -mx-[16px] sm:-mx-[24px] lg:-mx-[48px]" aria-hidden="true" />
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
