import { motion } from 'framer-motion'
import { company } from '../data/content.ts'

export default function Hero() {
  return (
    <section id="home" className="w-full bg-white pb-12 pt-2 md:pb-16" aria-label="Hero">
      <div className="container-site">
        {/* Main Hero Card Container */}
        <div className="relative w-full rounded-[24px] sm:rounded-[32px] md:rounded-[40px] overflow-hidden bg-slate-100 min-h-[580px] md:min-h-[640px] lg:min-h-[680px] shadow-sm flex flex-col justify-between p-6 sm:p-10 md:p-12">
          {/* Background Farmer Image */}
          <div className="absolute inset-0 z-0">
            <img
              src="/images/hero_farmer.jpg"
              alt="Indian farmer standing in agricultural field with water sprinklers"
              className="h-full w-full object-cover object-right md:object-[center_right]"
              loading="eager"
            />
            {/* Soft gradient overlay for optimal readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent md:via-white/70" />
          </div>

          {/* Top Row: Sub-brand on Top-Left & Parmi Brand Logo on Top-Right */}
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            {/* Top-Left: From The House Of */}
            <div>
              <p className="font-heading text-xs sm:text-sm font-semibold tracking-wider text-slate-700 uppercase">
                FROM THE HOUSE OF
              </p>
              <h2 className="font-heading text-sm sm:text-base md:text-lg font-bold tracking-tight text-slate-900 uppercase mt-0.5">
                SHREE NATHJI WIRECAB PVT. LTD.
              </h2>
            </div>

            {/* Top-Right: Brand Logo Overlay */}
            <div className="flex flex-col items-start sm:items-end">
              <div className="flex items-center gap-1 font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-600 tracking-tight leading-none">
                Adilade<span className="h-2 w-2 rounded-full bg-red-500 inline-block ml-0.5"></span>
                <span className="text-xs sm:text-sm font-semibold text-brand-600 ml-0.5 border border-brand-600 rounded-full h-4 w-4 flex items-center justify-center">R</span>
              </div>
              <p className="font-heading text-[9px] sm:text-[10px] uppercase tracking-[0.22em] font-bold text-brand-600 mt-1">
                S U B M E R S I B L E   W I R E S
              </p>
            </div>
          </div>

          {/* Center Main Content: Large Headline & Action */}
          <div className="relative z-10 my-auto py-8 max-w-xl lg:max-w-2xl">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-heading font-black text-brand-600 uppercase text-[48px] sm:text-[68px] md:text-[84px] lg:text-[96px] leading-[0.92] tracking-tighter"
            >
              WIRES THAT
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="font-heading font-bold text-ink uppercase text-xl sm:text-3xl md:text-[38px] lg:text-[42px] leading-tight tracking-tight mt-2"
            >
              EMPOWERING INNOVATIONS
            </motion.h2>

            <div className="w-32 h-[3px] bg-slate-800/80 my-4" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6"
            >
              <a
                href="#products"
                className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-heading text-[15px] font-medium text-white transition-all duration-200 hover:bg-ink shadow-md hover:shadow-lg"
              >
                <span>Our Products</span>
                <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </motion.div>
          </div>

          {/* Bottom Row: Wire Coils Product Visual on Bottom-Left & Floating White Card on Bottom-Right */}
          <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6 pt-4">
            {/* Bottom-Left Wire Coils Image in White Rounded Card Frame */}
            <div className="relative w-48 sm:w-60 md:w-72 lg:w-80 rounded-[28px] overflow-hidden shadow-2xl border-4 border-white bg-white p-1.5 transition-transform hover:scale-[1.02]">
              <img
                src="/images/wire_coils.jpg"
                alt="Coils of Adilade submersible motor winding wire by Shreenathji Wire Tech"
                className="w-full h-auto object-cover rounded-[20px]"
              />
            </div>

            {/* Bottom-Right Floating White Card */}
            <div className="w-full md:w-auto md:max-w-sm rounded-2xl bg-white p-6 sm:p-8 shadow-2xl border border-slate-100 text-center flex flex-col items-center justify-center">
              <h3 className="font-heading font-bold text-ink text-2xl sm:text-[26px] leading-tight mb-6">
                For Top Quality Submersible Winding Wires
              </h3>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-heading text-[15px] font-medium text-white transition-all duration-200 hover:bg-ink shadow-md"
              >
                <span>Get Quotation</span>
                <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Info Strip: Contact Us & Our Location */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 py-6 px-2 border-b border-slate-100 text-sm">
          {/* Left Block: Contact Us */}
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-brand-600/30 text-brand-600 bg-brand-50/50">
              <svg className="w-5 h-5 stroke-current fill-none stroke-2" viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="16" rx="2" />
                <path d="M7 8h10M7 12h7" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <h4 className="font-heading font-bold text-ink text-base">Contact Us</h4>
              <p className="mt-1 text-slate-600">
                <span className="font-semibold text-slate-800">Email:</span> {company.email}
              </p>
              <p className="text-slate-600">
                <span className="font-semibold text-slate-800">Phone:</span> {company.phone}
              </p>
            </div>
          </div>

          {/* Right Block: Our Location */}
          <div className="flex items-start gap-4 md:border-l md:border-slate-200 md:pl-8">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-brand-600/30 text-brand-600 bg-brand-50/50">
              <svg className="w-5 h-5 stroke-current fill-none stroke-2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <h4 className="font-heading font-bold text-ink text-base">Our Location</h4>
              <p className="mt-1 text-slate-600 leading-relaxed">
                {company.address}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
