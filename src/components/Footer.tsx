import { useState, type FormEvent } from 'react'
import Reveal from './motion/Reveal.tsx'
import AdiladeLogo from './AdiladeLogo.tsx'
import { company, footer } from '../data/content.ts'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  function handleSubscribe(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer id="contact" className="bg-ink text-brand-100">
      <div className="container-site grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <Reveal>
          <AdiladeLogo imgClassName="h-11 sm:h-12 w-auto" className="border border-white/10" />
          <p className="mt-4 font-heading text-[15px] font-semibold text-white">{company.legalLine}</p>
          <p className="mt-1 text-[13px] text-brand-100/80">{company.cin}</p>
        </Reveal>

        {/* Quick links */}
        <Reveal as="nav" delay={0.1} aria-label="Footer">
          <h3 className="font-heading text-lg font-semibold text-white">{footer.quickLinksTitle}</h3>
          <ul className="mt-4 space-y-2.5">
            {footer.quickLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="text-[15px] transition-colors duration-200 hover:text-white hover:underline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Contact */}
        <Reveal delay={0.2}>
          <h3 className="font-heading text-lg font-semibold text-white">{footer.contactTitle}</h3>
          <address className="mt-4 space-y-3 text-[15px] not-italic leading-relaxed">
            <p>{company.address}</p>
            <p>
              <a href={`mailto:${company.email}`} className="transition-colors hover:text-white">
                {company.email}
              </a>
            </p>
            <p>
              <a href={company.phoneHref} className="transition-colors hover:text-white">
                {company.phone}
              </a>
            </p>
          </address>
        </Reveal>

        {/* Newsletter */}
        <Reveal delay={0.3}>
          <h3 className="font-heading text-lg font-semibold text-white">{footer.newsletterTitle}</h3>
          <p className="mt-4 text-[15px]">{footer.newsletterText}</p>
          {subscribed ? (
            <p className="mt-4 rounded-btn bg-brand-600/25 px-4 py-3 text-sm text-white">Thank you for subscribing!</p>
          ) : (
            <form className="mt-4 flex flex-col gap-2 sm:flex-row" onSubmit={handleSubscribe}>
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={footer.newsletterPlaceholder}
                className="w-full rounded-btn border border-brand-100/30 bg-white/10 px-4 py-3 text-[15px] text-white placeholder-brand-100/60 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
              <button type="submit" className="btn shrink-0">
                {footer.newsletterButton}
              </button>
            </form>
          )}
        </Reveal>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site py-5 text-center text-[13px] text-brand-100/70">
          {footer.copyright}
        </div>
      </div>
    </footer>
  )
}
