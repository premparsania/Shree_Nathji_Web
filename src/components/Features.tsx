import Reveal from './motion/Reveal.tsx'
import SectionHeading from './SectionHeading.tsx'
import { features } from '../data/content.ts'

export default function Features() {
  return (
    <section id="features" className="bg-surface py-16 md:py-24">
      <div className="container-site">
        <SectionHeading eyebrow={features.eyebrow} title={features.title} center />

        {/* Full-width facility panorama (1909×1041 on source, shown ~940×430) */}
        <Reveal delay={0.15} className="mt-12 overflow-hidden rounded-2xl">
          <img
            src={features.image.src}
            alt={features.image.alt}
            width={1909}
            height={1041}
            loading="lazy"
            className="aspect-[1909/1041] w-full object-cover transition-transform duration-500 ease-out-quad hover:scale-[1.03]"
          />
        </Reveal>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.points.map((point, i) => (
            <Reveal
              as="li"
              key={point}
              delay={0.1 * i}
              className="flex items-start gap-3 rounded-xl bg-white p-5 text-[16px] text-ink"
            >
              <svg viewBox="0 0 20 20" fill="currentColor" className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm3.7-9.3a1 1 0 0 0-1.4-1.4L9 10.58 7.7 9.3a1 1 0 0 0-1.4 1.42l2 2a1 1 0 0 0 1.4 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              {point}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
