'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

const stats = [
  { num: '3+',   label: 'Business Entities' },
  { num: 'SMB',  label: 'Market Focus'      },
  { num: 'ROI',  label: 'At Every Decision' },
  { num: '100%', label: 'Results-Driven'    },
]

const WORDS = ['Strategy', 'Vision', 'Innovation', 'Growth']

export default function Hero() {
  const [wordIdx, setWordIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const target = WORDS[wordIdx]
    if (!deleting) {
      if (displayed.length < target.length) {
        const t = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 90)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => setDeleting(true), 2500)
        return () => clearTimeout(t)
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 55)
        return () => clearTimeout(t)
      } else {
        setDeleting(false)
        setWordIdx(prev => (prev + 1) % WORDS.length)
      }
    }
  }, [displayed, deleting, wordIdx])

  return (
    <section
      className="relative min-h-screen bg-navy-dark flex flex-col overflow-hidden"
      id="home"
    >
      {/* Full-bleed background image */}
      <div className="absolute inset-0">
        <Image
          src="/hero/hero.png"
          alt=""
          fill
          className="object-cover object-center"
          priority
        />
        {/* Left-to-right dark gradient so left-side text is legible */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy-dark/75 to-navy-dark/30" />
        {/* Top + bottom vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy-dark/60 via-transparent to-navy-dark/80" />
      </div>

      {/* Grid overlay */}
      <div className="hero-grid absolute inset-0 pointer-events-none" />

      {/* ── Main content ── */}
      <div className="relative z-10 flex-1 flex flex-col justify-center max-w-7xl mx-auto w-full px-6 lg:px-10 xl:px-16 pt-28 pb-12">

        <div className="max-w-2xl">

          {/* Badge */}
          <div className="mb-8 w-fit">
            <div className="inline-flex items-center gap-2.5 border border-white/15 rounded-full px-4 py-2 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-white/60 text-xs font-medium tracking-widest uppercase">
                Doeman Group Incorporated
              </span>
            </div>
          </div>

          <p className="text-white/40 text-xs font-semibold tracking-[0.25em] uppercase mb-5">
            Digital · Growth · Impact
          </p>
          <h1 className="font-display font-extrabold leading-[0.9] tracking-tight mb-8">
            <span className="block text-[clamp(2rem,6.5vw,6.5rem)] text-white">Where Bold</span>
            <span className="block text-[clamp(2rem,6.5vw,6.5rem)] text-gradient italic font-light min-h-[1.1em]">
              {displayed}
              <span className="inline-block w-0.5 h-[0.85em] bg-white/70 ml-1 align-middle animate-pulse rounded-sm" />
            </span>
            <span className="block text-[clamp(2rem,6.5vw,6.5rem)] text-white">Meets Digital</span>
            <span className="block text-[clamp(2rem,6.5vw,6.5rem)] text-white/20">Power.</span>
          </h1>

          <p className="text-white/50 text-base lg:text-lg leading-relaxed mb-8">
            A multi-entity holding group driving growth across digital solutions,
            marketing, and business transformation — built for the modern economy.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/companies"
              className="inline-flex items-center gap-2 bg-white text-navy-dark font-display font-semibold text-sm px-6 py-3.5 rounded-xl border-2 border-white hover:bg-navy-dark hover:text-white transition-all duration-200 group"
            >
              Explore Our Companies
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/digital"
              className="inline-flex items-center gap-2 border border-white/20 text-white font-medium text-sm px-6 py-3.5 rounded-xl hover:border-white/40 hover:bg-white/5 transition-all duration-200"
            >
              Doeman Digital
              <ArrowUpRight className="w-4 h-4 opacity-60" />
            </Link>
          </div>

          <p className="text-white/25 text-xs tracking-widest uppercase lg:hidden mt-6">
            Scroll to explore ↓
          </p>

        </div>
      </div>

      {/* ── Stats bar ── */}
      <div className="relative z-10 border-t border-white/8">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 xl:px-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/8">
            {stats.map(({ num, label }) => (
              <div key={label} className="py-6 px-6 lg:px-8">
                <div className="font-display font-black text-2xl text-white mb-1">{num}</div>
                <div className="text-white/35 text-xs font-medium tracking-wide uppercase">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator — desktop sidebar */}
      <div className="absolute right-10 bottom-24 hidden lg:flex flex-col items-center gap-3">
        <span className="text-white/25 text-[10px] tracking-[0.2em] uppercase font-medium [writing-mode:vertical-rl] mb-2">
          Scroll
        </span>
        <div className="w-px h-14 bg-gradient-to-b from-white/30 to-transparent" />
      </div>
    </section>
  )
}

