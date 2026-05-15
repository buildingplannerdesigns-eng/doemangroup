'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Monitor, Video, BarChart2, ChevronDown, ArrowRight, ArrowUpRight } from 'lucide-react'

const entities = [
  { Icon: Monitor,   name: 'Doeman Digital Solutions', desc: 'Web design & digital marketing for ambitious SMBs.', href: '/digital', active: true  },
  { Icon: Video,     name: 'Doeman Media',              desc: 'Brand content, production & storytelling.',          href: '/media',       active: false },
  { Icon: BarChart2, name: 'Doeman Consult',            desc: 'Growth strategy & business advisory.',               href: '/consult',       active: false },
]

const navLinks = [
  { label: 'About',   href: '/about'   },
  { label: 'Process', href: '/process' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [scrolled,      setScrolled]      = useState(false)
  const [menuOpen,      setMenuOpen]      = useState(false)
  const [companiesOpen, setCompaniesOpen] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pathname = usePathname()
  const isHome   = pathname === '/'

  const openCompanies  = () => { if (closeTimer.current) clearTimeout(closeTimer.current); setCompaniesOpen(true)  }
  const closeCompanies = () => { closeTimer.current = setTimeout(() => setCompaniesOpen(false), 120) }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const solid = scrolled || !isHome

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        solid
          ? 'bg-navy-dark/70 backdrop-blur-xl border-b border-white/10 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center flex-shrink-0">
          <Image src="/logo.png" alt="Doeman Group Inc" width={200} height={56} className="h-14 w-auto block" priority />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-7">

          {/* Home */}
          <Link
            href="/"
            className="text-white/60 hover:text-white text-sm font-medium tracking-wide transition-colors duration-200"
          >
            Home
          </Link>

          {/* Our Companies dropdown */}
          <div
            className="relative"
            onMouseEnter={openCompanies}
            onMouseLeave={closeCompanies}
          >
            <button
              onClick={() => setCompaniesOpen(v => !v)}
              className={`flex items-center gap-1.5 text-sm font-medium tracking-wide transition-colors duration-200 ${
                companiesOpen ? 'text-white' : 'text-white/60 hover:text-white'
              }`}
            >
              Our Companies
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${companiesOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Invisible bridge — fills the gap so mouseleave doesn't fire mid-move */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 w-80 h-4" />

            {/* Dropdown panel */}
            <div
              onMouseEnter={openCompanies}
              onMouseLeave={closeCompanies}
              className={`absolute top-[calc(100%+0.75rem)] left-1/2 -translate-x-1/2 transition-all duration-200 ${
                companiesOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-1 pointer-events-none'
              }`}
            >
              <div className="bg-[#0D2236] border border-white/10 rounded-2xl p-2 w-80 shadow-2xl shadow-black/60">
                {entities.map(({ Icon, name, desc, href, active }) => (
                  <Link
                    key={name}
                    href={href}
                    onClick={() => setCompaniesOpen(false)}
                    className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors duration-150 group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-white/8 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-white/12 transition-colors">
                      <Icon className="w-4 h-4 text-white/50 group-hover:text-white transition-colors" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <span className="text-white text-sm font-semibold leading-snug">{name}</span>
                        {active
                          ? <span className="flex-shrink-0 text-[9px] font-semibold tracking-widest uppercase text-emerald-400 bg-emerald-400/10 px-1.5 py-0.5 rounded">Active</span>
                          : <span className="flex-shrink-0 text-[9px] font-semibold tracking-widest uppercase text-white/30 bg-white/5 px-1.5 py-0.5 rounded">Soon</span>
                        }
                      </div>
                      <p className="text-white/40 text-xs leading-snug">{desc}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {navLinks.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="text-white/60 hover:text-white text-sm font-medium tracking-wide transition-colors duration-200"
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <Link
          href="/contact"
          className="hidden lg:inline-flex items-center gap-2 bg-white text-navy-dark font-display font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-navy-dark hover:text-white border-2 border-white transition-all duration-200 group"
        >
          Free Consultation
          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-white p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className={`w-6 h-0.5 bg-white mb-1.5 transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <div className={`w-6 h-0.5 bg-white mb-1.5 transition-all ${menuOpen ? 'opacity-0' : ''}`} />
          <div className={`w-6 h-0.5 bg-white transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-[#0D2236] border-t border-white/10 px-6 py-6 flex flex-col gap-1">

          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="px-3 py-2.5 rounded-xl hover:bg-white/5 text-white/70 hover:text-white font-medium text-sm transition-colors"
          >
            Home
          </Link>

          <div className="border-t border-white/8 my-3" />

          <p className="text-white/30 text-[10px] font-semibold tracking-[0.2em] uppercase px-3 pt-2 pb-3">Our Companies</p>
          {entities.map(({ Icon, name, href, active }) => (
            <Link
              key={name}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 text-white/70 hover:text-white font-medium text-sm transition-colors"
            >
              <Icon className="w-4 h-4 text-white/40" />
              <span className="flex-1">{name}</span>
              {active
                ? <span className="text-[9px] font-semibold tracking-widest uppercase text-emerald-400">Active</span>
                : <span className="text-[9px] font-semibold tracking-widest uppercase text-white/25">Soon</span>
              }
            </Link>
          ))}

          <div className="border-t border-white/8 my-3" />

          {navLinks.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="px-3 py-2.5 rounded-xl hover:bg-white/5 text-white/70 hover:text-white font-medium text-sm transition-colors"
            >
              {label}
            </Link>
          ))}

          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center justify-center gap-2 bg-white text-navy-dark font-semibold text-sm px-5 py-3 rounded-xl border-2 border-white w-full mt-3 hover:bg-navy-dark hover:text-white transition-all duration-200 group"
          >
            Free Consultation <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      )}
    </header>
  )
}