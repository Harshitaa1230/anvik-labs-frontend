import { SiteSection } from './SiteLayout'
import Avatar from './Avatar'

export default function ClosingCTA() {
  return (
    <SiteSection className="px-1 py-16 text-center sm:py-20">
      <h2 className="text-h1 font-semibold tracking-tight text-text-primary md:text-h2">
        Ready for more leads?
      </h2>

      <a
        href="#contact"
        className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-button-md text-text-primary shadow-soft transition-[transform,filter] hover:brightness-95 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <Avatar />
        Book a free call
      </a>
    </SiteSection>
  )
}
