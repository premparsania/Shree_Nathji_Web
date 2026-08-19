import Reveal from './motion/Reveal.tsx'
import { estimate, company } from '../data/content.ts'

export default function Estimate() {
  return (
    <section id="estimate" className="bg-ink py-16 text-white md:py-24">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2">
        <div>
          <Reveal as="h3" className="eyebrow !text-brand-100" y={20}>
            {estimate.eyebrow}
          </Reveal>
          <Reveal
            as="h2"
            delay={0.1}
            className="section-title max-w-2xl !text-white"
          >
            {estimate.title}
          </Reveal>
          <Reveal as="p" delay={0.2} className="mt-5 max-w-xl text-brand-100 leading-relaxed">
            {estimate.text}
          </Reveal>

          <ul className="mt-6 space-y-3">
            {estimate.bullets.map((item, i) => (
              <Reveal as="li" key={item} delay={0.25 + i * 0.1} className="flex items-center gap-3">
                <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5 shrink-0 text-brand-500" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm3.7-9.3a1 1 0 0 0-1.4-1.4L9 10.58 7.7 9.3a1 1 0 0 0-1.4 1.42l2 2a1 1 0 0 0 1.4 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                {item}
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.5} className="mt-8 flex flex-wrap items-center gap-5">
            <a href={`mailto:${company.email}`} className="btn !bg-brand-600 hover:!bg-brand-500 shadow-lg">
              {estimate.cta.label}
            </a>
            <a href={company.phoneHref} className="font-heading text-lg font-semibold text-white transition hover:text-brand-100">
              {company.phone}
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="mx-auto w-full max-w-[480px]">
          <div className="overflow-hidden rounded-2xl border-2 border-white/20 bg-white/10 p-2 shadow-2xl backdrop-blur-sm">
            <img
              src={estimate.image.src}
              alt={estimate.image.alt}
              loading="lazy"
              className="h-[320px] sm:h-[380px] w-full rounded-xl object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
