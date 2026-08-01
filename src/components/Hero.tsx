import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade, Pagination } from 'swiper/modules'
import { motion } from 'framer-motion'
import { hero } from '../data/content.ts'
// eslint-disable-next-line import/no-unresolved
import 'swiper/css'
// eslint-disable-next-line import/no-unresolved
import 'swiper/css/effect-fade'
// eslint-disable-next-line import/no-unresolved
import 'swiper/css/pagination'

const EASE = [0.25, 0.46, 0.45, 0.94] as const

// Full-width hero slider (source site uses an Elementor/Swiper slider).
export default function Hero() {
  return (
    <section id="home" aria-label="Hero">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        loop
        speed={900}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        className="h-[70vh] min-h-[420px] max-h-[820px]"
      >
        {hero.slides.map((slide, i) => (
          <SwiperSlide key={i}>
            <div className="relative h-full w-full">
              <img
                src={slide.image.src}
                alt={slide.image.alt}
                className="absolute inset-0 h-full w-full object-cover"
                loading={i === 0 ? 'eager' : 'lazy'}
              />
              <div className="absolute inset-0 bg-ink/60" aria-hidden="true" />
              <div className="container-site relative flex h-full flex-col items-start justify-center text-white">
                <motion.p
                  className="eyebrow !text-brand-100"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
                >
                  {slide.eyebrow}
                </motion.p>
                <motion.h1
                  className="mt-3 max-w-3xl font-heading text-4xl font-bold !text-white md:text-5xl lg:text-6xl lg:leading-[1.05]"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, ease: EASE, delay: 0.25 }}
                >
                  {slide.title}
                </motion.h1>
                <motion.p
                  className="mt-5 max-w-xl text-lg text-brand-50/90"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, ease: EASE, delay: 0.4 }}
                >
                  {slide.text}
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, ease: EASE, delay: 0.55 }}
                  className="mt-8"
                >
                  <a href={slide.cta.href} className="btn !px-7 !py-4">
                    {slide.cta.label}
                  </a>
                </motion.div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}
