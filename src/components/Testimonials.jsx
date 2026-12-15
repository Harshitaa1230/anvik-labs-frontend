import { useEffect, useState } from 'react'
import { SiteSection } from './SiteLayout'
import { testimonials } from '../data/testimonials'
import TestimonialCard from './TestimonialCard'

const cardHeights = [
  'min-h-[300px]',
  'min-h-[380px]',
  'min-h-[420px]',
  'min-h-[320px]',
  'min-h-[280px]',
  'min-h-[340px]',
  'min-h-[300px]',
]

function getColumnCount() {
  if (window.matchMedia('(min-width: 1024px)').matches) return 3
  if (window.matchMedia('(min-width: 640px)').matches) return 2
  return 1
}

function useColumnCount() {
  const [columnCount, setColumnCount] = useState(getColumnCount)

  useEffect(() => {
    const queries = ['(min-width: 1024px)', '(min-width: 640px)'].map((query) =>
      window.matchMedia(query),
    )
    const update = () => setColumnCount(getColumnCount())

    queries.forEach((query) => query.addEventListener('change', update))
    return () => queries.forEach((query) => query.removeEventListener('change', update))
  }, [])

  return columnCount
}

export default function Testimonials() {
  const columnCount = useColumnCount()
  const columns = Array.from({ length: columnCount }, () => [])

  testimonials.forEach((item, index) => {
    columns[index % columnCount].push({ item, index })
  })

  return (
    <SiteSection className="px-1 py-20 text-center sm:py-24 lg:py-28">
      <div>
        <span className="inline-flex rounded-full bg-accent-tint px-3 py-1 text-badge font-semibold text-accent">
          Testimonials
        </span>
        <h2 className="mt-5 text-h2 font-semibold text-text-primary md:text-h1">
          What they&apos;re saying
        </h2>
      </div>

      <div className="mt-12 flex flex-col gap-6 md:flex-row md:items-start lg:mt-16 lg:gap-8">
        {columns
          .filter((column) => column.length > 0)
          .map((column, columnIndex) => (
            <div
              key={columnIndex}
              className={`flex w-full flex-1 flex-col gap-6 ${
                columnIndex === 1 ? 'md:mt-8' : ''
              } ${columnIndex === 2 ? 'lg:mt-14' : ''}`}
            >
              {column.map(({ item, index }) => (
                <TestimonialCard
                  key={item.id}
                  item={item}
                  minHeight={cardHeights[index % cardHeights.length]}
                />
              ))}
            </div>
          ))}
      </div>
    </SiteSection>
  )
}
