import { SiteSection } from './SiteLayout'
import Avatar from './Avatar'

export default function Hero() {
  return (
    <SiteSection className="flex min-h-[62vh] flex-col items-center justify-center px-1 py-16 text-center sm:py-20 lg:py-24">
      <h1 className="text-display-1 font-bold text-text-primary">
        One team. One package.
        <br />
        <span className="mx-1 my-1 inline-block whitespace-nowrap rounded-full bg-accent-tint px-4 py-1.5 text-accent">
          More leads.
        </span>
      </h1>

      <p className="mt-6 max-w-[520px] text-[16px] leading-[26px] text-text-secondary">
        Design, development, SEO, AEO, and GEO, built for the AI era. With 6 months of free support.
      </p>

      <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
        <a
          href="#contact"
          className="inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-full bg-accent px-5 text-[13px] font-semibold leading-[18px] text-text-primary shadow-soft transition-[transform,filter] hover:brightness-95 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-auto"
        >
          <Avatar />
          Book a free call
        </a>

        <a
          href="#how-we-work"
          className="inline-flex h-[44px] w-full items-center justify-center rounded-full border border-hairline bg-white px-5 text-[13px] font-semibold leading-[18px] text-text-primary transition-[transform,background-color] hover:bg-surface active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-auto"
        >
          See how we work
        </a>
      </div>
    </SiteSection>
  )
}
