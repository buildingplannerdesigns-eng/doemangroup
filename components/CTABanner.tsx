'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'

const stats = [
  {
    num: '50+',
    label: 'Clients served across Ghana and beyond',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    num: '50+',
    label: 'Projects delivered with measurable ROI',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
  {
    num: '3+',
    label: 'Focused entities across digital, media and consult',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
]

export default function CTABanner() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.15 }
    )
    ref.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="bg-white py-12 px-6 lg:px-10 xl:px-16" id="contact">
      <div ref={ref} className="max-w-7xl mx-auto">
        <div className="relative bg-navy-dark rounded-3xl overflow-hidden">

          {/* ── Floating ball decoration ── */}
          <div className="absolute -top-16 -left-16 w-72 h-72 opacity-[0.12] pointer-events-none">
            <svg viewBox="0 0 280 280" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              {/* Concentric rings — sphere illusion */}
              <circle cx="140" cy="140" r="135" stroke="white" strokeWidth="1"/>
              <circle cx="140" cy="140" r="110" stroke="white" strokeWidth="1"/>
              <circle cx="140" cy="140" r="85"  stroke="white" strokeWidth="1"/>
              <circle cx="140" cy="140" r="60"  stroke="white" strokeWidth="1"/>
              <circle cx="140" cy="140" r="35"  stroke="white" strokeWidth="1"/>
              <circle cx="140" cy="140" r="12"  stroke="white" strokeWidth="1"/>
              {/* Horizontal latitude lines */}
              <ellipse cx="140" cy="140" rx="135" ry="45"  stroke="white" strokeWidth="1"/>
              <ellipse cx="140" cy="140" rx="135" ry="85"  stroke="white" strokeWidth="1"/>
              <ellipse cx="140" cy="140" rx="135" ry="115" stroke="white" strokeWidth="1"/>
              {/* Vertical meridian */}
              <ellipse cx="140" cy="140" rx="45"  ry="135" stroke="white" strokeWidth="1"/>
              <ellipse cx="140" cy="140" rx="85"  ry="135" stroke="white" strokeWidth="1"/>
            </svg>
          </div>

          {/* Subtle glow */}
          <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/3 w-80 h-80 rounded-full bg-navy-light/20 blur-[80px] pointer-events-none" />

          {/* ── Inner layout ── */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2">

            {/* Left — vision */}
            <div className="px-8 sm:px-12 lg:px-16 py-14 lg:py-20 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-white/8">
              <p className="reveal flex items-center gap-3 text-white/40 font-semibold text-xs tracking-[0.22em] uppercase mb-6">
                <span className="w-6 h-px bg-white/20" />
                Our Vision
              </p>
              <h2 className="reveal font-display font-bold text-[clamp(1.6rem,3vw,2.4rem)] leading-tight tracking-tight text-white mb-6">
                To become the go-to growth partner for{' '}
                <em className="font-light not-italic text-white/45">
                  ambitious businesses across Africa and beyond.
                </em>
              </h2>
              <p className="reveal text-white/45 text-sm leading-relaxed mb-10 max-w-sm">
                We exist to close the gap between where businesses are and where they
                could be — through bold strategy, precise execution, and lasting partnerships.
              </p>
              <div className="reveal flex flex-col sm:flex-row gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-white text-navy-dark font-display font-semibold text-sm px-6 py-3.5 rounded-xl border-2 border-white hover:bg-navy-dark hover:text-white transition-all duration-200 group"
                >
                  Start a Conversation
                  <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 border border-white/20 text-white font-medium text-sm px-6 py-3.5 rounded-full hover:border-white/40 hover:bg-white/5 transition-all duration-200"
                >
                  About the Group
                </Link>
              </div>
            </div>

            {/* Right — stats */}
            <div className="flex flex-col divide-y divide-white/8">
              {stats.map(({ num, label, icon }, i) => (
                <div
                  key={label}
                  className={`reveal px-8 sm:px-12 lg:px-14 py-10 flex items-center gap-6 reveal-delay-${i + 1}`}
                >
                  <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-white/8 flex items-center justify-center text-white/60">
                    {icon}
                  </div>
                  <div>
                    <span className="font-display font-extrabold text-[clamp(2.2rem,4.5vw,3.5rem)] leading-none text-white block">
                      {num}
                    </span>
                    <span className="text-white/45 text-sm leading-relaxed mt-1 block">
                      {label}
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
