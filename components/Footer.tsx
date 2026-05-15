import Link from 'next/link'
import Image from 'next/image'

const socialLinks = [
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/company/doemangroup',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'X',
    href: 'https://x.com/doemangroup',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.263 5.633L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://facebook.com/doemangroup',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M24 12.073C24 5.446 18.627 0 12 0S0 5.446 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047v-2.66c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.971h-1.513c-1.491 0-1.956.931-1.956 1.886v2.264h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com/doemangroup',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
]

const companies = [
  { label: 'Doeman Digital Solutions', href: '/digital', badge: 'Active'       },
  { label: 'Doeman Media',             href: '/media',   badge: 'Coming Soon'  },
  { label: 'Doeman Consult',           href: '/consult', badge: 'Coming Soon'  },
]

const services = [
  { label: 'Web Design & Development', href: '/digital' },
  { label: 'SEO & Content Strategy',   href: '/digital' },
  { label: 'PPC Advertising',          href: '/digital' },
  { label: 'Social Media Marketing',   href: '/digital' },
  { label: 'E-Commerce Solutions',     href: '/digital' },
]

const quickLinks = [
  { label: 'About the Group', href: '/about'     },
  { label: 'Our Companies',   href: '/companies' },
  { label: 'Our Process',     href: '/process'   },
  { label: 'Work With Us',    href: '/contact'   },
]

const partners = [
  { label: 'Celestial Web Solutions', href: 'https://celestialwebsolutions.net' },
]

export default function Footer() {
  return (
    <footer className="bg-[#080F17] text-white">

      {/* ── CTA strip ── */}
      <div className="border-b border-white/8">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 xl:px-16 py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-white/60 text-xs font-semibold tracking-[0.22em] uppercase mb-2">Ready to grow?</p>
            <h3 className="font-display font-bold text-2xl lg:text-3xl text-white leading-tight">
              Let&apos;s build something remarkable.
            </h3>
          </div>
          <Link
            href="/contact"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-white text-navy-dark font-display font-semibold text-sm px-6 py-3.5 rounded-xl border-2 border-white hover:bg-navy-dark hover:text-white transition-all duration-200 group"
          >
            Start a Conversation
            <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </Link>
        </div>
      </div>

      {/* ── Main grid ── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 xl:px-16 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">

          {/* ── Col 1: Brand ── */}
          <div>
            {/* Logo */}
            <a href="https://doemangroup.com" target="_blank" rel="noopener noreferrer" className="inline-flex mb-6">
              <Image
                src="/logo.png"
                alt="Doeman Group Inc"
                width={240}
                height={60}
                className="h-32 w-auto block"
              />
            </a>

            <p className="text-white/65 text-sm leading-relaxed mb-6 max-w-xs">
              A multi-entity holding company driving digital growth and business
              transformation for ambitious businesses worldwide.
            </p>

            {/* Contact details */}
            <div className="space-y-3 mb-6">
              <a
                href="mailto:hello@doemangroup.com"
                className="flex items-center gap-2.5 text-white/75 hover:text-white text-sm transition-colors duration-200"
              >
                <svg className="w-3.5 h-3.5 flex-shrink-0 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                hello@doemangroup.com
              </a>
              <a
                href="tel:+233244801921"
                className="flex items-center gap-2.5 text-white/75 hover:text-white text-sm transition-colors duration-200"
              >
                <svg className="w-3.5 h-3.5 flex-shrink-0 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +233 244 801 921
              </a>
              <span className="flex items-center gap-2.5 text-white/75 text-sm">
                <svg className="w-3.5 h-3.5 flex-shrink-0 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Accra, Ghana
              </span>
            </div>

            {/* Social icons */}
            <div className="flex gap-2.5">
              {socialLinks.map(({ label, href, svg }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 hover:bg-white/5 transition-all duration-200"
                >
                  {svg}
                </a>
              ))}
            </div>
          </div>

          {/* ── Col 2: Navigation ── */}
          <div className="flex flex-col gap-10">
            {/* Our Companies */}
            <div>
              <h5 className="text-white/55 font-semibold text-[10px] tracking-[0.22em] uppercase mb-5">
                Our Companies
              </h5>
              <ul className="space-y-4">
                {companies.map(({ label, href, badge }) => (
                  <li key={label}>
                    <Link href={href} className="group flex flex-col gap-0.5">
                      <span className="text-white/80 group-hover:text-white text-sm transition-colors duration-200">{label}</span>
                      <span className={`text-[10px] font-medium tracking-wide ${badge === 'Active' ? 'text-emerald-400/80' : 'text-white/45'}`}>
                        {badge}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="w-12 h-px bg-white/8" />

            {/* Quick Links */}
            <div>
              <h5 className="text-white/55 font-semibold text-[10px] tracking-[0.22em] uppercase mb-5">
                Company
              </h5>
              <ul className="space-y-3.5">
                {quickLinks.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href} className="text-white/70 hover:text-white text-sm transition-colors duration-200">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ── Col 3: Services & Partners ── */}
          <div className="flex flex-col gap-10">
            {/* Services */}
            <div>
              <h5 className="text-white/55 font-semibold text-[10px] tracking-[0.22em] uppercase mb-5">
                Services
              </h5>
              <ul className="space-y-3.5">
                {services.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href} className="text-white/70 hover:text-white text-sm transition-colors duration-200">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="w-12 h-px bg-white/8" />

            {/* Our Partners */}
            <div>
              <h5 className="text-white/55 font-semibold text-[10px] tracking-[0.22em] uppercase mb-5">
                Our Partners
              </h5>
              <ul className="space-y-4">
                {partners.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col gap-0.5"
                    >
                      <span className="text-white/80 group-hover:text-white text-sm transition-colors duration-200">{label}</span>
                      <span className="text-[10px] text-white/50 font-medium tracking-wide">Official Partner</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-white/8">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 xl:px-16 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-white/45 text-xs">
            © {new Date().getFullYear()} Doeman Group Incorporated. All rights reserved.
          </p>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms of Service'].map((item) => (
              <Link key={item} href="#" className="text-white/45 hover:text-white/80 text-xs transition-colors duration-200">
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>

    </footer>
  )
}

