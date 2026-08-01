import Reveal from './motion/Reveal.tsx'
import SectionHeading from './SectionHeading.tsx'
import { about } from '../data/content.ts'

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2">
        {/* Media column: stacked images + experience badge */}
        <div className="relative">
          <Reveal>
            <img
              src={about.images[0].src}
              alt={about.images[0].alt}
              width={573}
              height={240}
              loading="lazy"
              className="w-full rounded-2xl object-cover"
            />
          </Reveal>
          <div className="mt-6 flex items-end gap-6">
            <Reveal delay={0.15} className="max-w-[240px] rounded-2xl bg-ink p-6 text-white">
              <p className="font-heading text-4xl font-bold !text-white">{about.badge.value}</p>
              <p className="mt-1 font-heading text-lg font-semibold !text-white">{about.badge.label}</p>
              <p className="mt-2 text-sm leading-relaxed text-brand-100">{about.badge.text}</p>
            </Reveal>
            <Reveal delay={0.25} className="hidden sm:block">
              <img
                src={about.images[1].src}
                alt={about.images[1].alt}
                width={214}
                height={256}
                loading="lazy"
                className="rounded-2xl object-cover"
              />
            </Reveal>
          </div>
        </div>

        {/* Text column */}
        <div>
          <SectionHeading eyebrow={about.eyebrow} title={about.title} />
          {about.paragraphs.map((text, i) => (
            <Reveal as="p" key={i} delay={0.15 + i * 0.1} className="mt-5 text-muted">
              {text}
            </Reveal>
          ))}

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {about.boxes.map((box, i) => (
              <Reveal key={box.title} delay={0.2 + i * 0.1} className="rounded-2xl bg-surface p-6">
                <h3 className="font-heading text-xl font-semibold text-ink">{box.title}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-muted">{box.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.35} className="mt-8">
            <a href={about.cta.href} className="btn">
              {about.cta.label}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
