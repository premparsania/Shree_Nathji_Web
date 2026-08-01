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

  // Lock body scroll while the drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-shadow duration-200 ${
        scrolled ? 'shadow-md' : 'shadow-none'
      }`}
    >
      <nav aria-label="Main" className="container-site flex items-center justify-between gap-6 py-4">
        <a href="#home" className="shrink-0">
          <img src={company.logo.src} alt={company.logo.alt} width={179} height={63} className="h-12 w-auto md:h-14" />
        </a>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="font-heading text-[16px] font-medium text-ink transition-colors duration-200 hover:text-brand-600"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 lg:flex">
          <a href="#estimate" className="btn">
            Get Quotation
          </a>
        </div>

        {/* Hamburger */}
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

      {/* Off-canvas drawer (source site opens a panel with nav + contact info, closed by an X) */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-black/50"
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
                <img src={company.logo.src} alt="" width={140} height={49} className="h-10 w-auto" />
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
                <a href="#estimate" onClick={() => setOpen(false)} className="btn w-full text-center">
                  Get Quotation
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
