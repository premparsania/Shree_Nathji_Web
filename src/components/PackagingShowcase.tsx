import Reveal from './motion/Reveal.tsx'
import SectionHeading from './SectionHeading.tsx'

export default function PackagingShowcase() {
  const items = [
    {
      title: 'Official Branded Packaging Box',
      category: 'Protective Packaging',
      description: 'Durable multi-layer moisture-resistant corrugated box engineered to protect spools during transit and storage.',
      image: '/images/brand_logo_box.jpg',
      alt: 'Adilade Submersible Winding Wire official brand packaging box',
      tag: 'Adilade® Registered',
    },
    {
      title: 'Full Range Product Packaging',
      category: 'Product Line',
      description: 'Comprehensive packaging display showcasing complete spool sizes, gauge options, and brand specifications.',
      image: '/images/packaging_full.jpg',
      alt: 'Full product range packaging display box',
      tag: 'Export Standards',
    },
    {
      title: 'Manufacturer Quality Assurance',
      category: 'GIDC Metoda Facility',
      description: 'Verified manufacturing panel displaying compliance details, serial batch tracing, and Rajkot plant details.',
      image: '/images/manufacturer_panel.jpg',
      alt: 'Shreenathji Wire Tech GIDC Metoda Rajkot manufacturer specification panel',
      tag: 'ISO Compliant',
    },
    {
      title: 'Precision Submersible Winding Coils',
      category: 'Motor Stator Coils',
      description: 'High-conductivity electrolytic copper coils wrapped in tough poly insulation for submersible pump motors.',
      image: '/images/wire_coil_detail.jpg',
      alt: 'Adilade submersible motor winding wire coil detail',
      tag: 'High Conductivity',
    },
  ]

  return (
    <section id="packaging" className="py-20 bg-surface border-y border-slate-200/60">
      <div className="container-site">
        <SectionHeading
          eyebrow="PACKAGING & BRAND EXCELLENCE"
          title="Engineered Packaging Built for Transit & Protection"
          center
        />
        <Reveal delay={0.1} className="mt-3 text-center text-muted max-w-2xl mx-auto">
          Every spool of Adilade submersible winding wire is packaged in branded, weather-resistant boxes to ensure zero damage from moisture or handling.
        </Reveal>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {items.map((item, index) => (
            <Reveal key={item.title} delay={0.15 + index * 0.1}>
              <div className="group overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-brand-300">
                <div className="relative overflow-hidden rounded-2xl h-64 sm:h-72 bg-slate-900">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-brand-600/90 text-white font-heading text-xs font-semibold uppercase tracking-wider backdrop-blur-md shadow-md">
                    {item.tag}
                  </span>
                </div>
                
                <div className="p-5">
                  <span className="text-xs font-semibold text-brand-600 uppercase tracking-wider">
                    {item.category}
                  </span>
                  <h3 className="font-heading text-xl font-bold text-ink mt-1 group-hover:text-brand-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
