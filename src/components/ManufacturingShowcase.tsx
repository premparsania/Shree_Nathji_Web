import { useState, useRef } from 'react'
import Reveal from './motion/Reveal.tsx'
import SectionHeading from './SectionHeading.tsx'
import { manufacturing } from '../data/content.ts'

export default function ManufacturingShowcase() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  return (
    <section id="manufacturing" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Subtle Grid & Lighting Accent */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#024a94_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-brand-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="container-site relative z-10">
        <SectionHeading
          eyebrow={manufacturing.eyebrow}
          title={manufacturing.title}
          center
          light
        />
        <Reveal delay={0.1} className="mt-3 text-center text-slate-300 max-w-2xl mx-auto">
          {manufacturing.subtitle}
        </Reveal>

        {/* Video Showcase Section */}
        <Reveal delay={0.2} className="mt-12">
          <div className="relative rounded-3xl overflow-hidden border border-slate-700/80 bg-slate-800/60 shadow-2xl backdrop-blur-md group">
            <video
              ref={videoRef}
              src={manufacturing.video.src}
              autoPlay
              loop
              muted={isMuted}
              playsInline
              className="w-full h-[360px] sm:h-[480px] md:h-[560px] object-cover"
            />

            {/* Dark gradient overlay for controls */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/40 pointer-events-none" />

            {/* Top Badges */}
            <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-600/90 text-white font-heading text-xs font-semibold uppercase tracking-wider backdrop-blur-md border border-brand-400/30 shadow-lg">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Live Plant Floor
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 text-slate-300 font-heading text-xs font-medium backdrop-blur-md border border-slate-700/80">
                GIDC Metoda, Rajkot
              </span>
            </div>

            {/* Bottom Controls Bar */}
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause manufacturing video' : 'Play manufacturing video'}
                  className="w-12 h-12 rounded-full bg-white/20 hover:bg-brand-600 text-white backdrop-blur-md flex items-center justify-center transition-all duration-300 border border-white/30 hover:scale-105"
                >
                  {isPlaying ? (
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 fill-current ml-0.5" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  )}
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md flex items-center justify-center transition-all duration-200 border border-white/20"
                >
                  {isMuted ? (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73 4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                    </svg>
                  )}
                </button>
              </div>

              <div className="hidden sm:block text-right">
                <p className="font-heading text-sm font-semibold text-white">Adilade Submersible Winding Wires</p>
                <p className="text-xs text-slate-300">Shreenathji Wire Tech • Rajkot, Gujarat</p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Manufacturing Facility Image Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {manufacturing.facilities.map((facility, index) => (
            <Reveal key={facility.title} delay={0.25 + index * 0.15}>
              <div className="group rounded-3xl border border-slate-800 bg-slate-800/40 p-3 transition-all duration-300 hover:border-brand-500/50 hover:bg-slate-800/70 hover:shadow-xl">
                <div className="relative overflow-hidden rounded-2xl h-64 sm:h-72">
                  <img
                    src={facility.image.src}
                    alt={facility.image.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-brand-600/90 text-white font-heading text-xs font-semibold uppercase tracking-wider backdrop-blur-md border border-brand-400/30">
                    {facility.subtitle}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-xl font-bold text-white group-hover:text-brand-400 transition-colors">
                    {facility.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {facility.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Key Metrics Bar */}
        <Reveal delay={0.4} className="mt-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 rounded-2xl border border-slate-800 bg-slate-800/50 p-6 backdrop-blur-md text-center">
            {manufacturing.stats.map((stat) => (
              <div key={stat.label} className="p-3">
                <p className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-400">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs sm:text-sm font-medium text-slate-400 uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
