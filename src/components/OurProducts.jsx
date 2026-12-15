import { SiteSection } from './SiteLayout'

export default function OurProducts() {
  return (
    <SiteSection id="our-products" className="px-1 py-14 text-center sm:py-16">
      <div className="product-fade overflow-hidden rounded-t-[2.5rem] rounded-b-[3rem] px-6 pb-10 pt-16 shadow-soft sm:px-10 sm:pb-12 sm:pt-20">
        <span className="inline-flex rounded-full bg-on-dark-line px-3 py-1 text-badge font-semibold text-background">
          Our products
        </span>

        <h2 className="mt-5 text-h1 font-semibold tracking-tight text-background">
          Designer&apos;s Room
        </h2>

        <p className="mx-auto mt-4 max-w-md text-paragraph-md text-on-dark-soft">
          A platform for junior designers. Built by Anvik Labs.
        </p>

        {/* TODO: Replace '#' with the real Designer's Room URL before launch. */}
        <a
          href="#"
          className="mt-7 inline-flex rounded-full bg-background px-5 py-3 text-button-md font-semibold text-text-primary shadow-soft transition-[transform,background-color] hover:bg-surface active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-text-primary"
        >
          Visit Designer&apos;s Room
        </a>
      </div>
    </SiteSection>
  )
}
