import { useState } from 'react'
import { SiteSection } from './SiteLayout'
import { faqs } from '../data/faqs'

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: answer,
    },
  })),
}

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <SiteSection id="faqs" className="px-1 py-20 text-center sm:py-24 lg:py-28">
      <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>

      <div>
        <span className="inline-flex rounded-full bg-accent-tint px-3 py-1 text-badge font-semibold text-accent">
          FAQs
        </span>
        <h2 className="mt-5 text-h2 font-semibold text-text-primary md:text-h1">
          Frequently asked questions
        </h2>
      </div>

      <ul className="mx-auto mt-12 max-w-[720px] text-left lg:mt-16">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index
          const questionId = `faq-question-${index}`
          const panelId = `faq-panel-${index}`

          return (
            <li key={faq.question} className="faq-row">
              <h3>
                <button
                  id={questionId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex((current) => (current === index ? -1 : index))}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left text-paragraph-md font-semibold text-text-primary transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:text-paragraph-lg"
                >
                  <span>{faq.question}</span>
                  <span className="relative h-4 w-4 shrink-0" aria-hidden="true">
                    <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-accent" />
                    <span
                      className={`absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-accent transition-transform duration-300 ${
                        isOpen ? 'scale-y-0' : 'scale-y-100'
                      }`}
                    />
                  </span>
                </button>
              </h3>

              <div
                id={panelId}
                role="region"
                aria-labelledby={questionId}
                aria-hidden={!isOpen}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="pb-6 pr-10 text-paragraph-sm text-text-secondary sm:text-paragraph-md">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </SiteSection>
  )
}
