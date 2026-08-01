import Reveal from './motion/Reveal.tsx'
import SectionHeading from './SectionHeading.tsx'
import { blog } from '../data/content.ts'

export default function Blog() {
  return (
    <section id="blog" className="py-16 md:py-24">
      <div className="container-site">
        <SectionHeading eyebrow={blog.eyebrow} title={blog.title} center />

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blog.posts.map((post, i) => (
            <Reveal
              as="article"
              key={post.title}
              delay={0.1 * i}
              className="group flex flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white transition duration-200 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="overflow-hidden">
                <img
                  src={post.image.src}
                  alt={post.image.alt}
                  width={388}
                  height={272}
                  loading="lazy"
                  className="aspect-[388/272] w-full object-cover transition-transform duration-500 ease-out-quad group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-heading text-xl font-semibold leading-snug text-ink transition-colors duration-200 group-hover:text-brand-600">
                  {post.title}
                </h2>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{post.excerpt}</p>
                <a
                  href={post.href}
                  className="mt-5 inline-flex items-center gap-2 font-heading text-[15px] font-semibold text-brand-600 transition-colors hover:text-ink"
                  aria-label={`Read more: ${post.title}`}
                >
                  Read More
                  <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      d="M3 10a.75.75 0 0 1 .75-.75h9.6L10.2 6.1a.75.75 0 1 1 1.1-1.02l4.5 4.4a.75.75 0 0 1 0 1.04l-4.5 4.4a.75.75 0 1 1-1.1-1.02l3.15-3.15h-9.6A.75.75 0 0 1 3 10z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
