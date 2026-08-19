import Reveal from './motion/Reveal.tsx'
import SectionHeading from './SectionHeading.tsx'
import { about } from '../data/content.ts'

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2">
        {/* Media column: stacked images + experience badge */}
        <div className="relative space-y-6">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-md">
              <img
                src={about.images[0].src}
                alt={about.images[0].alt}
                loading="lazy"
                className="h-56 sm:h-64 w-full rounded-xl object-contain bg-brand-900"
              />
            </div>
          </Reveal>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-6">
            <Reveal delay={0.15} className="w-full sm:max-w-[260px] rounded-2xl bg-ink p-6 text-white shadow-xl flex-1">
              <p className="font-heading text-4xl font-extrabold text-white">{about.badge.value}</p>
              <p className="mt-1 font-heading text-lg font-semibold text-white">{about.badge.label}</p>
              <p className="mt-2 text-sm leading-relaxed text-brand-100">{about.badge.text}</p>
            </Reveal>
            <Reveal delay={0.25} className="w-full sm:w-auto flex-1">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-md">
                <img
                  src={about.images[1].src}
                  alt={about.images[1].alt}
                  loading="lazy"
                  className="h-48 sm:h-56 w-full rounded-xl object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>

        {/* Text column */}
        <div>
          <SectionHeading eyebrow={about.eyebrow} title={about.title} />
          {about.paragraphs.map((text, i) => (
            <Reveal as="p" key={i} delay={0.15 + i * 0.1} className="mt-5 text-muted leading-relaxed">
              {text}
            </Reveal>
          ))}

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {about.boxes.map((box, i) => (
              <Reveal key={box.title} delay={0.2 + i * 0.1} className="rounded-2xl bg-surface p-6 border border-slate-100">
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
