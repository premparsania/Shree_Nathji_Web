import Reveal from './motion/Reveal.tsx'
import SectionHeading from './SectionHeading.tsx'
import { goals } from '../data/content.ts'

// Map each title to its dedicated unique, theme-matched icon visual
function GoalCardIcon({ title }: { title: string }) {
  if (title === 'Commitment To Innovation') {
    return (
      <div className="relative flex h-40 w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-brand-50 via-white to-brand-100/50 p-4 border border-brand-100/60">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#024a94_1px,transparent_1px)] [background-size:12px_12px]" />
        
        {/* Glow halo on hover */}
        <div className="absolute h-24 w-24 rounded-full bg-brand-500/10 blur-xl transition-all duration-300 group-hover:scale-150 group-hover:bg-brand-500/20" />

        <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-500 text-white shadow-md shadow-brand-600/20 transition-all duration-300 ease-out-quad group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-lg group-hover:shadow-brand-600/35">
          {/* Innovation / Precision Engineering / Lightbulb & Tech Nodes */}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-10 w-10">
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" stroke="#93c5fd" />
            <path d="M9 18h6" />
            <path d="M10 22h4" />
            <path d="M12 6a6 6 0 0 0-4 10.45V18h8v-1.55A6 6 0 0 0 12 6z" fill="#023a75" fillOpacity="0.4" stroke="#ffffff" />
            <path d="M12 10v4M10 12h4" stroke="#38bdf8" strokeWidth="2" />
          </svg>
        </div>

        <span className="absolute bottom-2.5 right-3 rounded-full bg-brand-50 border border-brand-200/80 px-2.5 py-0.5 text-[11px] font-semibold text-brand-600">
          R&D Tech
        </span>
      </div>
    )
  }

  if (title === 'Customer-Centric Focus') {
    return (
      <div className="relative flex h-40 w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-brand-50 via-white to-brand-100/50 p-4 border border-brand-100/60">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#024a94_1px,transparent_1px)] [background-size:12px_12px]" />
        
        <div className="absolute h-24 w-24 rounded-full bg-brand-500/10 blur-xl transition-all duration-300 group-hover:scale-150 group-hover:bg-brand-500/20" />

        <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-500 text-white shadow-md shadow-brand-600/20 transition-all duration-300 ease-out-quad group-hover:scale-110 group-hover:-translate-y-1 group-hover:shadow-lg group-hover:shadow-brand-600/35">
          {/* Customer Centric / Target / User Focus */}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-10 w-10">
            <circle cx="12" cy="12" r="10" stroke="#93c5fd" strokeDasharray="2 2" />
            <circle cx="12" cy="12" r="6" stroke="#38bdf8" strokeWidth="1.5" />
            <path d="M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" fill="#ffffff" />
            <path d="M6.5 19a5.5 5.5 0 0 1 11 0" stroke="#ffffff" strokeWidth="2" />
            <path d="M19 6.5l2-2M19 4.5h2v2" stroke="#60a5fa" strokeWidth="1.5" />
          </svg>
        </div>

        <span className="absolute bottom-2.5 right-3 rounded-full bg-brand-50 border border-brand-200/80 px-2.5 py-0.5 text-[11px] font-semibold text-brand-600">
          Client First
        </span>
      </div>
    )
  }

  if (title === 'Sustainable Manufacturing') {
    return (
      <div className="relative flex h-40 w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-brand-50 via-white to-brand-100/50 p-4 border border-brand-100/60">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#024a94_1px,transparent_1px)] [background-size:12px_12px]" />
        
        <div className="absolute h-24 w-24 rounded-full bg-brand-500/10 blur-xl transition-all duration-300 group-hover:scale-150 group-hover:bg-brand-500/20" />

        <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-500 text-white shadow-md shadow-brand-600/20 transition-all duration-300 ease-out-quad group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-lg group-hover:shadow-brand-600/35">
          {/* Sustainable Manufacturing / Eco Cycle & Industry Leaf */}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-10 w-10">
            <path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.914 1.78 1.78 0 0 1-.04-1.78l1.493-2.614M17 19h2.185a1.83 1.83 0 0 0 1.57-.914 1.78 1.78 0 0 0 .04-1.78l-1.493-2.614" stroke="#93c5fd" />
            <path d="M12 4v4m0 0l-2-2m2 2l2-2" stroke="#60a5fa" strokeWidth="2" />
            <path d="M11 20a7 7 0 0 1-7-7c0-2.5 1.5-4.7 3.7-5.8" stroke="#93c5fd" />
            <path d="M13 20a7 7 0 0 0 7-7c0-2.5-1.5-4.7-3.7-5.8" stroke="#93c5fd" />
            <path d="M12 9c2.5 0 5 2 5 5 0 2.5-2 5-5 5s-5-2.5-5-5c0-3 2.5-5 5-5z" fill="#023a75" fillOpacity="0.5" stroke="#ffffff" strokeWidth="1.5" />
            <path d="M12 11v6M10 14h4" stroke="#38bdf8" strokeWidth="1.75" />
          </svg>
        </div>

        <span className="absolute bottom-2.5 right-3 rounded-full bg-brand-50 border border-brand-200/80 px-2.5 py-0.5 text-[11px] font-semibold text-brand-600">
          Eco Clean
        </span>
      </div>
    )
  }

  // Call Us 24/7
  return (
    <div className="relative flex h-40 w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-brand-50 via-white to-brand-100/50 p-4 border border-brand-100/60">
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#024a94_1px,transparent_1px)] [background-size:12px_12px]" />
      
      <div className="absolute h-24 w-24 rounded-full bg-brand-500/10 blur-xl transition-all duration-300 group-hover:scale-150 group-hover:bg-brand-500/20" />

      <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-500 text-white shadow-md shadow-brand-600/20 transition-all duration-300 ease-out-quad group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-brand-600/35">
        {/* Support 24/7 Headset / Live Line */}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-10 w-10">
          <path d="M3 18v-6a9 9 0 0 1 18 0v6" stroke="#ffffff" strokeWidth="2" />
          <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3v5z" fill="#023a75" stroke="#93c5fd" />
          <path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3v5z" fill="#023a75" stroke="#93c5fd" />
          <path d="M12 17v3a2 2 0 0 1-2 2H9" stroke="#38bdf8" strokeWidth="2" />
          <circle cx="12" cy="7" r="1.5" fill="#38bdf8" />
        </svg>
      </div>

      <span className="absolute bottom-2.5 right-3 inline-flex items-center gap-1 rounded-full bg-brand-50 border border-brand-200/80 px-2.5 py-0.5 text-[11px] font-semibold text-brand-600">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
        Live 24/7
      </span>
    </div>
  )
}

export default function Goals() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white via-surface/30 to-white relative overflow-hidden">
      {/* Subtle brand ambient glows */}
      <div className="pointer-events-none absolute -top-20 left-10 h-72 w-72 rounded-full bg-brand-50/70 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 right-10 h-72 w-72 rounded-full bg-brand-100/50 blur-3xl" />

      <div className="container-site relative">
        <div className="grid gap-6 lg:grid-cols-3 lg:items-end">
          <div className="lg:col-span-2">
            <SectionHeading eyebrow={goals.eyebrow} title={goals.title} />
          </div>
          <Reveal as="p" delay={0.2} className="text-muted text-[17px] leading-relaxed">
            {goals.intro}
          </Reveal>
        </div>

        {/* Four Cards with dedicated matching icons */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {goals.cards.map((card, i) => (
            <Reveal
              key={card.title}
              delay={0.1 * i}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-brand-100 bg-white p-6 transition-all duration-300 ease-out-quad hover:-translate-y-2 hover:border-brand-500/40 hover:shadow-xl hover:shadow-brand-600/10"
            >
              {/* Top Accent Gradient Bar on Hover */}
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-600 via-brand-500 to-sky-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              <div>
                {/* Theme-matching Icon Graphic */}
                <GoalCardIcon title={card.title} />

                {/* Text Content */}
                <div className="mt-6">
                  <h3 className="font-heading text-lg font-bold text-ink transition-colors duration-200 group-hover:text-brand-600">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-muted">
                    {card.text}
                  </p>
                </div>
              </div>

              {/* Bottom Footer / CTA */}
              {/* <div className="mt-6 pt-4 border-t border-brand-50">
                {card.cta ? (
                  <a
                    href={card.cta.href}
                    className="btn w-full justify-center !py-2.5 !px-4 !text-[14px] shadow-sm hover:shadow-md"
                  >
                    <span>{card.cta.label}</span>
                    <svg
                      className="w-4 h-4 ml-1.5 transition-transform duration-200 group-hover:translate-x-1"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </a>
                ) : (
                  <div className="flex items-center text-xs font-semibold text-brand-600 tracking-wide uppercase group-hover:text-brand-500 transition-colors">
                    <span>Shree Nathji Standard</span>
                    <svg
                      className="w-3.5 h-3.5 ml-1 transition-transform duration-200 group-hover:translate-x-1"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                )}
              </div> */}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

