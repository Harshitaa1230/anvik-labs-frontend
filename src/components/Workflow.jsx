import { SiteSection } from './SiteLayout'
import CardVisual1 from './workflow/CardVisual1'
import CardVisual2 from './workflow/CardVisual2'
import CardVisual3 from './workflow/CardVisual3'
import CardVisual4 from './workflow/CardVisual4'
import CardVisual5 from './workflow/CardVisual5'
import CardVisual6 from './workflow/CardVisual6'

const points = [
  {
    title: 'We check first',
    body: "Before we start, we note down your site's speed, visitors, and leads. We also check if ChatGPT and Google AI mention you. Now we both know where you stand.",
    Visual: CardVisual1,
  },
  {
    title: 'We plan for more leads',
    body: 'Every page is designed to get visitors to take one action. We care about your visibility, so we do SEO, AEO, and GEO from the start. People and AI search can both find you.',
    Visual: CardVisual2,
  },
  {
    title: 'We build what you approve',
    body: 'Our designs are full of detail. We care about every small thing, from spacing to fonts. Then we code it with the latest tech, so your site is fast, optimized, and ready to grow. What you approve in the design is exactly what goes live.',
    Visual: CardVisual3,
  },
  {
    title: 'We add AI that fits your business',
    body: 'Smart AI features made for your business, like answering customers or sorting leads. We test them before they go live.',
    Visual: CardVisual4,
  },
  {
    title: 'We test it, then hand it over',
    body: "We check your site on every screen and for speed, forms, and tracking. Then you get everything: the code, the design files, and the guides. It's all yours.",
    Visual: CardVisual5,
  },
  {
    title: 'We stay with you for 6 months',
    body: 'Detailed design, fast and scalable code, and SEO, AEO, and GEO are all in one package. So is aftercare, free for 6 months. After that, we check your numbers again and show you what changed.',
    Visual: CardVisual6,
  },
]

export default function Workflow() {
  return (
    <SiteSection
      id="how-we-work"
      aria-labelledby="how-we-work-title"
      className="px-1 py-20 text-left sm:py-24 lg:py-28"
    >
      <h2 id="how-we-work-title" className="max-w-3xl text-h2 font-semibold text-text-primary md:text-h1">
        Design, development, SEO, AEO, GEO, and aftercare. All in one package, from one team.
      </h2>

      <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-2 lg:gap-8">
        {points.map(({ title, body, Visual }, index) => (
          <article
            key={title}
            className="group flex h-full flex-col rounded-2xl border border-hairline bg-background p-3 shadow-soft transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-lift sm:p-4"
          >
            <div className="dotted-texture h-44 rounded-2xl border border-hairline bg-surface p-3 sm:h-48 sm:p-4">
              <div className="mx-auto flex h-full w-full max-w-sm items-center justify-center rounded-xl border border-hairline bg-white p-3 shadow-soft sm:p-4">
                <Visual />
              </div>
            </div>

            <div className="mt-auto pt-5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent-gradient text-button-sm font-semibold text-text-primary shadow-soft">
                {index + 1}
              </span>
              <h3 className="mt-4 text-h5 font-bold text-text-primary">{title}</h3>
              <p className="mt-2 text-paragraph-sm text-text-secondary">{body}</p>
            </div>
          </article>
        ))}
      </div>
    </SiteSection>
  )
}
