import { SiteSection } from './SiteLayout'
import { CheckIcon } from './workflow/VisualBits'
import ServiceVisual1 from './services/ServiceVisual1'
import ServiceVisual2 from './services/ServiceVisual2'
import ServiceVisual3 from './services/ServiceVisual3'
import ServiceVisual4 from './services/ServiceVisual4'
import ServiceVisual5 from './services/ServiceVisual5'

const services = [
  {
    title: 'Detailed Design',
    body: 'UI and UX made with care for every small detail, and built to turn visitors into leads.',
    Visual: ServiceVisual1,
  },
  {
    title: 'Fast, Scalable Code',
    body: 'Built with the latest tech, so your site loads fast and can grow with your business.',
    Visual: ServiceVisual2,
  },
  {
    title: 'SEO, AEO and GEO',
    body: 'We care about your visibility. So we make sure Google and AI tools like ChatGPT and Perplexity can find you.',
    Visual: ServiceVisual3,
  },
  {
    title: 'AI Built for Your Business',
    body: 'Smart AI features made for your services, added right into your website.',
    Visual: ServiceVisual4,
  },
  {
    title: '6 months of free aftercare',
    body: 'Design, development, SEO, AEO, and GEO are in one package, and so is support. Bug fixes, updates, and small improvements are included for 6 months. Then we show you what changed.',
    Visual: ServiceVisual5,
  },
]

const smallPoints = [
  {
    title: 'Fix what you already have',
    body: 'Site not getting leads? Or built with an AI tool? We make it work for real.',
  },
  {
    title: 'Same design, same code',
    body: 'Colors, fonts, and components match exactly, from Figma to live.',
  },
  {
    title: 'Right on every screen',
    body: 'We design for phones, tablets, and desktops first, not as an afterthought.',
  },
  {
    title: 'Dark and light, done properly',
    body: 'Each mode is designed on its own, so both look great.',
  },
  {
    title: 'Tracking from day one',
    body: 'Analytics and lead tracking are set up before launch, so you see what works.',
  },
  {
    title: 'You own everything',
    body: 'The code, design files, and guides are all yours.',
  },
]

function ServiceCard({ title, body, Visual, wide = false }) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-hairline bg-surface p-4 text-left shadow-card transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-card-hover sm:p-5">
      <div
        className={`service-visual rounded-2xl border border-hairline bg-background p-3 sm:p-4 ${
          wide ? 'h-40 sm:h-44' : 'h-44 sm:h-48'
        }`}
      >
        <div className="mx-auto flex h-full w-full max-w-sm items-center justify-center rounded-xl border border-hairline bg-white p-3 shadow-soft">
          <Visual />
        </div>
      </div>

      <div className="mt-auto pt-5">
        <h3 className="text-h5 font-bold text-text-primary">{title}</h3>
        <p className="mt-2 text-paragraph-sm text-text-secondary">{body}</p>
      </div>
    </article>
  )
}

export default function Services() {
  const [aftercare] = services.slice(4)

  return (
    <SiteSection id="services" className="px-1 py-20 text-center sm:py-24 lg:py-28">
      <div>
        <span className="inline-flex rounded-full bg-accent-tint px-3 py-1 text-badge font-semibold text-accent">
          Services
        </span>
        <h2 className="mt-5 text-h2 font-semibold text-text-primary md:text-h1">
          Everything your website needs, in one package
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-16">
        {services.slice(0, 4).map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </div>

      <div className="mt-6">
        <ServiceCard {...aftercare} wide />
      </div>

      <ul className="mt-12 grid grid-cols-1 gap-6 text-left sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
        {smallPoints.map((point) => (
          <li key={point.title} className="small-point flex gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-accent-tint text-accent">
              <CheckIcon />
            </span>
            <span>
              <h3 className="text-paragraph-md font-bold text-text-primary">{point.title}</h3>
              <p className="mt-1 text-paragraph-sm text-text-secondary">{point.body}</p>
            </span>
          </li>
        ))}
      </ul>
    </SiteSection>
  )
}
