'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowUpRight, ArrowRight } from 'lucide-react'

type Entity = {
  num:    string
  badge:  string
  active: boolean
  name:   string
  nameAccent: string
  desc:   string
  tags:   string[]
  href:   string
}

const entities: Entity[] = [
  {
    num:        '01',
    badge:      'Active',
    active:     true,
    name:       'Doeman Digital',
    nameAccent: 'Solutions',
    desc:       'A full-service digital agency delivering high-performance websites integrated with targeted digital marketing strategies. We turn passive visitors into active customers.',
    tags:       ['Web Design', 'SEO', 'PPC', 'E-Commerce', 'Social Media'],
    href:       '/digital',
  },
  {
    num:        '02',
    badge:      'Coming Soon',
    active:     false,
    name:       'Doeman',
    nameAccent: 'Media',
    desc:       'Strategic brand content, production, and storytelling that elevates businesses above the noise — across every platform and channel.',
    tags:       ['Content Strategy', 'Branding', 'Video Production'],
    href:       '/media',
  },
  {
    num:        '03',
    badge:      'Coming Soon',
    active:     false,
    name:       'Doeman',
    nameAccent: 'Consult',
    desc:       'Business strategy and growth consulting for SMEs navigating the digital landscape — from market entry to full-scale expansion.',
    tags:       ['Growth Strategy', 'Advisory', 'Market Entry'],
    href:       '/consult',
  },
]

export default function Entities({ hideHeader = false }: { hideHeader?: boolean }) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="bg-navy-dark py-24 lg:py-32 px-6 lg:px-10 xl:px-16" id="entities">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        {!hideHeader && (
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <p className="reveal flex items-center gap-3 text-white/50 font-semibold text-xs tracking-[0.2em] uppercase mb-5">
              <span className="w-6 h-px bg-white/30" />
              Our Portfolio
            </p>
            <h2 className="reveal font-display font-bold text-[clamp(2rem,4vw,3rem)] leading-tight tracking-tight text-white">
              Companies Under<br />The Doeman Group
            </h2>
          </div>
          <Link
            href="/contact"
            className="reveal self-start lg:self-auto inline-flex items-center gap-2 border border-white/20 text-white/70 hover:text-white hover:border-white/40 text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-200"
          >
            Partner With Us
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-white/8 border border-white/8 rounded-2xl overflow-hidden">
          {entities.map(({ num, badge, active, name, nameAccent, desc, tags, href }, i) => (
            <Link
              key={i}
              href={href}
              className={`reveal reveal-delay-${i + 1} group relative flex flex-col p-8 lg:p-10 transition-all duration-300 ${
                active
                  ? 'bg-navy hover:bg-navy-mid'
                  : 'bg-[#0F1E2A] hover:bg-[#132433]'
              }`}
            >
              {/* Top row */}
              <div className="flex items-start justify-between mb-8">
                <span
                  className={`inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.15em] uppercase px-3 py-1.5 rounded-full border ${
                    active
                      ? 'bg-emerald-400/10 text-emerald-400 border-emerald-400/20'
                      : 'bg-white/5 text-white/30 border-white/10'
                  }`}
                >
                  {active && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />}
                  {badge}
                </span>
                <span className="font-display font-black text-5xl text-white/05">{num}</span>
              </div>

              {/* Name */}
              <h3 className="font-display font-bold text-2xl text-white mb-3 leading-tight">
                {name}{' '}
                <span className={active ? 'text-white/50' : 'text-white/20'}>
                  {nameAccent}
                </span>
              </h3>

              {/* Desc */}
              <p className="text-white/40 text-sm leading-relaxed mb-8 flex-1">{desc}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, j) => (
                  <span
                    key={j}
                    className="text-[10px] px-2.5 py-1 rounded bg-white/6 text-white/40 font-medium tracking-wide"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Arrow */}
              {active && (
                <div className="absolute bottom-8 right-8 w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/40 group-hover:border-white/40 group-hover:text-white transition-all duration-200">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              )}
            </Link>
          ))}
        </div>

      </div>
    </section>
  )
}
