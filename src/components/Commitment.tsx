import Reveal from './motion/Reveal.tsx'
import SectionHeading from './SectionHeading.tsx'
import { commitment } from '../data/content.ts'

// Simple inline icon set for the four commitment cards (120px circle slots on source).
const ICONS: Record<string, string> = {
  shield:
    'M12 2l8 3v6c0 5.25-3.4 9.74-8 11-4.6-1.26-8-5.75-8-11V5l8-3zm-1 13.59l6.3-6.3-1.42-1.4L11 12.76l-2.13-2.12-1.41 1.41L11 15.59z',
  bolt: 'M13 2L4 14h6l-1 8 9-12h-6l1-8z',
  truck:
    'M3 5h11v4h3.5L21 12.5V17h-2a3 3 0 1 1-6 0H9a3 3 0 1 1-6 0V5zm14 6v3h2.6L17.6 11H17zM6 18.5A1.5 1.5 0 1 0 6 15.5a1.5 1.5 0 0 0 0 3zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z',
  headset:
    'M12 3a8 8 0 0 0-8 8v5a3 3 0 0 0 3 3h2v-7H6v-1a6 6 0 1 1 12 0v1h-3v7h2c.35 0 .69-.06 1-.17V19a2 2 0 0 1-2 2h-4v2h4a4 4 0 0 0 4-4v-8a8 8 0 0 0-8-8z',
}

export default function Commitment() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-3 lg:items-end">
          <div className="lg:col-span-2">
            <SectionHeading eyebrow={commitment.eyebrow} title={commitment.title} />
          </div>
          <Reveal as="p" delay={0.2} className="text-muted">
            {commitment.intro}
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {commitment.cards.map((card, i) => (
            <Reveal
              as="li"
              key={card.title}
              delay={0.1 * i}
              className="group rounded-2xl bg-surface p-8 text-center transition duration-200 hover:-translate-y-1 hover:bg-ink"
            >
              <span className="mx-auto flex h-[88px] w-[88px] items-center justify-center rounded-full bg-white text-brand-600 shadow-sm transition-colors duration-200 group-hover:text-brand-500">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-10 w-10" aria-hidden="true">
                  <path d={ICONS[card.icon]} />
                </svg>
              </span>
              <h3 className="mt-5 font-heading text-xl font-semibold text-ink transition-colors duration-200 group-hover:text-white">
                {card.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted transition-colors duration-200 group-hover:text-brand-100">
                {card.text}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
