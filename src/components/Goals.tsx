import Reveal from './motion/Reveal.tsx'
import SectionHeading from './SectionHeading.tsx'
import { goals } from '../data/content.ts'

export default function Goals() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-3 lg:items-end">
          <div className="lg:col-span-2">
            <SectionHeading eyebrow={goals.eyebrow} title={goals.title} />
          </div>
          <Reveal as="p" delay={0.2} className="text-muted">
            {goals.intro}
          </Reveal>
        </div>

        {/* Four cards with varying image heights (masonry-like on source) */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {goals.cards.map((card, i) => (
            <Reveal
              key={card.title}
              delay={0.1 * i}
              className="group overflow-hidden rounded-2xl border border-brand-100 bg-white transition duration-200 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="overflow-hidden">
                <img
                  src={card.image.src}
                  alt={card.image.alt}
                  width={284}
                  height={300}
                  loading="lazy"
                  className="h-48 w-full object-cover transition-transform duration-500 ease-out-quad group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="font-heading text-lg font-semibold text-ink">{card.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{card.text}</p>
                {card.cta && (
                  <a href={card.cta.href} className="btn mt-4 !px-4 !py-2.5 !text-[14px]">
                    {card.cta.label}
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
