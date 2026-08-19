import Reveal from './motion/Reveal.tsx'
import SectionHeading from './SectionHeading.tsx'
import { products } from '../data/content.ts'

export default function Products() {
  return (
    <section id="products" className="bg-surface py-16 md:py-24">
      <div className="container-site">
        <SectionHeading eyebrow={products.eyebrow} title={products.title} center />

        <div className="mt-12 flex justify-center items-center gap-10">
          {/* <Reveal>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-lg">
              <img
                src={products.collage.src}
                alt={products.collage.alt}
                loading="lazy"
                className="w-full h-[320px] sm:h-[400px] md:h-[440px] rounded-xl object-cover"
              />
            </div>
          </Reveal> */}

          <div className="space-y-12">
            {products.items.map((item, i) => (
              <Reveal
                key={item.name}
                delay={0.1 + i * 0.1}
                className="group rounded-2xl border border-brand-100 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <h3 className="font-heading text-xl font-semibold text-ink transition-colors duration-200 group-hover:text-brand-600">
                  {item.name}
                </h3>
                <p className="mt-2 text-[16px] leading-relaxed text-muted">{item.text}</p>
              </Reveal>
            ))}
            <Reveal delay={0.45}>
              <a href={products.cta.href} className="btn-outline">
                {products.cta.label}
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
