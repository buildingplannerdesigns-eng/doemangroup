'use client'

import { useEffect, useRef } from 'react'

const steps = [
  {
    num:   '01',
    title: 'Discovery & Strategy',
    body:  'We deep-dive into your business, competitors, and target audience. Every decision is grounded in data and aligned with your specific growth goals.',
  },
  {
    num:   '02',
    title: 'Design & Build',
    body:  'We design and develop your digital presence with conversion at the core — not as an afterthought. Mobile-first, fast, and laser-focused.',
  },
  {
    num:   '03',
    title: 'Launch & Optimize',
    body:  'We don\'t just launch and leave. Continuous A/B testing, SEO refinement, and campaign tuning ensures performance compounds over time.',
  },
  {
    num:   '04',
    title: 'Report & Scale',
    body:  'Transparent monthly reporting against your KPIs. We show you exactly what\'s working and where we scale next — zero vanity metrics.',
  },
]

export default function Process() {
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
    <section ref={ref} className="bg-navy-pale py-24 lg:py-32 px-6 lg:px-10 xl:px-16" id="process">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div>
            <p className="reveal flex items-center gap-3 text-navy font-semibold text-xs tracking-[0.2em] uppercase mb-5">
              <span className="w-6 h-px bg-navy" />
              How We Work
            </p>
            <h2 className="reveal font-display font-bold text-[clamp(2rem,4vw,3rem)] leading-tight tracking-tight text-navy-dark">
              Our 4-Step Process to<br />Measurable Results
            </h2>
          </div>
          <p className="reveal text-slate text-base max-w-xs leading-relaxed">
            A proven framework that turns your digital investment into predictable, scalable growth.
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map(({ num, title, body }, i) => (
            <div
              key={i}
              className={`reveal reveal-delay-${i + 1} group relative p-8 rounded-2xl border transition-all duration-300 cursor-default ${
                i % 2 === 0
                  ? 'bg-white border-navy/10 hover:border-navy/25 hover:shadow-lg'
                  : 'bg-navy text-white border-navy hover:bg-navy-mid'
              }`}
            >
              {/* Number */}
              <div className={`font-display font-black text-5xl leading-none mb-6 ${
                i % 2 === 0 ? 'text-navy/10' : 'text-white/10'
              }`}>
                {num}
              </div>

              {/* Connector dot */}
              <div className={`w-3 h-3 rounded-full mb-6 ${
                i % 2 === 0 ? 'bg-navy' : 'bg-white'
              }`} />

              <h3 className={`font-display font-bold text-lg mb-3 leading-snug ${
                i % 2 === 0 ? 'text-navy-dark' : 'text-white'
              }`}>
                {title}
              </h3>
              <p className={`text-sm leading-relaxed ${
                i % 2 === 0 ? 'text-slate' : 'text-white/60'
              }`}>
                {body}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
