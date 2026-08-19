import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { company, navLinks } from '../data/content.ts'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300 ease-in-out">
      {/* Top bar with company name and social links */}
      <div
        className={`border-b text-[13px] hidden md:block transition-all duration-300 ease-in-out ${
          scrolled
            ? 'bg-slate-900/90 text-slate-300 border-slate-800/80 backdrop-blur-md py-1.5'
            : 'bg-slate-900 text-slate-200 border-slate-800 py-2.5'
        }`}
      >
        <div className="container-site flex items-center justify-between">
          <span className="font-medium text-slate-200">Shree Nathji Wirecab Pvt. Ltd. | Shreenathji Wire Tech</span>
          <div className="flex items-center gap-4 text-slate-300">
            <a href="#instagram" aria-label="Instagram" className="hover:text-white transition-colors">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </a>
            <span className="text-slate-600">|</span>
            <a href="#facebook" aria-label="Facebook" className="hover:text-white transition-colors">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.583 9 4.615V8z"/></svg>
            </a>
            <a href="#linkedin" aria-label="LinkedIn" className="hover:text-white transition-colors">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z"/></svg>
            </a>
            <a href="#pinterest" aria-label="Pinterest" className="hover:text-white transition-colors">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 0c-6.627 0-12 5.372-12 12 0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"/></svg>
            </a>
            <a href="#twitter" aria-label="X" className="hover:text-white transition-colors">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="#tumblr" aria-label="Tumblr" className="hover:text-white transition-colors">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M14.563 24c-5.093 0-7.09-3.476-7.09-6.428v-8.163H4.498V5.378C8.423 4.103 9.697 1.206 9.946 0h4.225v4.992h5.187v4.44h-5.187v7.502c0 2.285.992 3.277 3.011 3.277.925 0 1.777-.14 2.508-.396v4.71c-1.077.587-2.617.875-4.103.875z"/></svg>
            </a>
            <a href="#whatsapp" aria-label="WhatsApp" className="hover:text-white transition-colors">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.572-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar with Glassmorphic Frosted Blur */}
      <div
        className={`transition-all duration-300 ease-in-out border-b ${
          scrolled
            ? 'bg-white/85 backdrop-blur-md border-slate-200/80 shadow-md shadow-slate-900/5 py-3'
            : 'bg-white/95 backdrop-blur-sm border-slate-100 py-4'
        }`}
      >
        <nav aria-label="Main" className="container-site flex items-center justify-between gap-6">
          <a href="#home" className="shrink-0 flex items-center gap-3">
            <div className="flex flex-col">
              <div className="flex items-center gap-1 font-heading text-2xl sm:text-3xl font-extrabold text-brand-600 tracking-tight leading-none">
                Adilade<span className="h-2 w-2 rounded-full bg-red-500 inline-block ml-0.5"></span>
                <span className="text-xs font-semibold text-brand-600 ml-0.5 border border-brand-600 rounded-full h-3.5 w-3.5 flex items-center justify-center">R</span>
              </div>
              <div className="font-heading text-[8px] uppercase tracking-[0.2em] font-bold text-brand-600 mt-0.5">
                SUBMERSIBLE WINDING WIRES
              </div>
            </div>
          </a>

          {/* Desktop nav links */}
          <ul className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="font-heading text-[15px] font-semibold text-slate-800 transition-colors hover:text-brand-600"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right Header items: Phone & Contact Us Button */}
          <div className="hidden items-center gap-6 lg:flex">
            <a href={company.phoneHref} className="flex items-center gap-2 font-heading text-[15px] font-semibold text-slate-800 hover:text-brand-600 transition-colors">
              <svg className="w-4 h-4 text-brand-600 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>+91 97261 33055</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-2.5 font-heading text-[15px] font-medium text-white transition-all duration-200 hover:bg-ink shadow-sm hover:shadow-md"
            >
              <span>Contact Us</span>
              <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="offcanvas-menu"
            className="rounded-md p-2 text-ink transition hover:bg-surface lg:hidden"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-7 w-7" aria-hidden="true">
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </nav>
      </div>

      {/* Off-canvas Mobile Menu */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.aside
              id="offcanvas-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="fixed right-0 top-0 z-50 flex h-full w-80 max-w-[85vw] flex-col gap-6 overflow-y-auto bg-white p-6 shadow-2xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <div className="flex items-center gap-1 font-heading text-2xl font-extrabold text-brand-600 tracking-tight leading-none">
                    Adilade<span className="h-1.5 w-1.5 rounded-full bg-red-500 inline-block ml-0.5"></span>
                    <span className="text-[10px] font-semibold text-brand-600 ml-0.5 border border-brand-600 rounded-full h-3 w-3 flex items-center justify-center">R</span>
                  </div>
                  <div className="font-heading text-[7.5px] uppercase tracking-[0.2em] font-bold text-brand-600 mt-0.5">
                    SUBMERSIBLE WINDING WIRES
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="rounded-md p-2 text-ink transition hover:bg-surface"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6" aria-hidden="true">
                    <path strokeLinecap="round" d="M6 6l12 12M6 18L18 6" />
                  </svg>
                </button>
              </div>

              <ul className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-md px-3 py-2.5 font-heading text-[17px] font-medium text-ink transition hover:bg-surface hover:text-brand-600"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>

              <hr className="border-brand-100" />

              <div className="space-y-4 text-[15px] leading-relaxed text-muted">
                <div>
                  <h3 className="font-heading text-[16px] font-semibold text-ink">Contact Us</h3>
                  <p className="mt-1">
                    Email:{' '}
                    <a href={`mailto:${company.email}`} className="text-brand-600 hover:underline">
                      {company.email}
                    </a>
                    <br />
                    Phone:{' '}
                    <a href={company.phoneHref} className="text-brand-600 hover:underline">
                      {company.phone}
                    </a>
                  </p>
                </div>
                <div>
                  <h3 className="font-heading text-[16px] font-semibold text-ink">Our Location</h3>
                  <p className="mt-1">{company.address}</p>
                </div>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-heading text-[15px] font-medium text-white transition hover:bg-ink"
                >
                  <span>Contact Us</span>
                  <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
