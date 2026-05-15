'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { ShieldCheck, Lightbulb, Target, Globe, TrendingUp, Users, CheckCircle, ArrowUpRight } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Link from 'next/link'

const stats = [
  { num: '3+',  label: 'Business Entities'    },
  { num: '50+', label: 'Projects Delivered'   },
  { num: '50+', label: 'Clients Served'       },
  { num: 'ROI', label: 'At Every Decision'    },
]

const values: { Icon: LucideIcon; title: string; body: string }[] = [
  {
    Icon: ShieldCheck,
    title: 'Integrity',
    body: 'Transparent reporting, honest metrics, and ethical practices in everything we do.',
  },
  {
    Icon: Lightbulb,
    title: 'Innovation',
    body: 'We keep pace with the latest web technologies and marketing trends — so you don\'t have to.',
  },
  {
    Icon: Target,
    title: 'Results-Driven',
    body: 'Success is measured by your ROI, cost-per-lead, and conversion rates. Not vanity metrics.',
  },
]

const differentiators: { Icon: LucideIcon; title: string; body: string }[] = [
  {
    Icon: Globe,
    title: 'Multi-Entity Reach',
    body: 'From digital design to media production and business consulting — we cover every growth lever under one roof.',
  },
  {
    Icon: TrendingUp,
    title: 'Growth-First Thinking',
    body: 'Every decision we make is tested against one question: does this move the needle for your business?',
  },
  {
    Icon: Users,
    title: 'Long-Term Partnership',
    body: 'We build relationships, not just deliverables. Most of our clients stay with us through multiple growth phases.',
  },
  {
    Icon: CheckCircle,
    title: 'Full-Stack Execution',
    body: 'Strategy without execution is just a plan. We do both — from the initial brief to live, measurable results.',
  },
]

export default function About() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible')
        })
      },
      { threshold: 0.12 }
    )
    ref.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} id="about">

      {/* ── Who We Are ── */}
      <div className="bg-white py-24 lg:py-32 px-6 lg:px-10 xl:px-16">
        <div className="max-w-7xl mx-auto">

          <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 mb-20">
            <div className="lg:w-1/2">
              <p className="reveal flex items-center gap-3 text-navy font-semibold text-xs tracking-[0.2em] uppercase mb-5">
                <span className="w-6 h-px bg-navy" />
                Who We Are
              </p>
              <h2 className="reveal font-display font-bold text-[clamp(2rem,4vw,3rem)] leading-tight tracking-tight text-navy-dark">
                Built to Power<br />Ambitious Businesses
              </h2>
            </div>
            <div className="lg:w-1/2 flex flex-col justify-end">
              <p className="reveal text-slate leading-relaxed text-base lg:text-lg">
                <strong className="text-navy-dark font-semibold">Doeman Group Incorporated</strong> is
                a diversified holding company with a sharp focus on digital commerce and business growth.
                Through our entities, we deliver end-to-end solutions that bridge the gap between vision
                and measurable results.
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="reveal grid grid-cols-2 lg:grid-cols-4 border border-navy/10 rounded-2xl overflow-hidden">
            {stats.map(({ num, label }, i) => (
              <div
                key={i}
                className="py-10 px-8 border-r border-b border-navy/10 last:border-r-0 [&:nth-child(2)]:border-r-0 lg:[&:nth-child(2)]:border-r bg-navy-pale/30 hover:bg-navy-pale transition-colors duration-200"
              >
                <div className="font-display font-extrabold text-4xl text-navy mb-2">{num}</div>
                <div className="text-slate text-sm font-medium">{label}</div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* ── Our Story ── */}
      <div className="bg-navy-dark py-24 lg:py-32 px-6 lg:px-10 xl:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          <div>
            <p className="reveal flex items-center gap-3 text-white/40 font-semibold text-xs tracking-[0.2em] uppercase mb-5">
              <span className="w-6 h-px bg-white/20" />
              Our Story
            </p>
            <h2 className="reveal font-display font-bold text-[clamp(1.8rem,3.5vw,2.8rem)] leading-tight tracking-tight text-white mb-8">
              From a Bold Idea to a<br />Growing Group of Companies
            </h2>
            <p className="reveal text-white/50 leading-relaxed text-base mb-5">
              Doeman Group was founded on a simple but powerful belief — that small and mid-sized
              businesses deserve the same quality of digital strategy and execution as the Fortune 500.
              Too many ambitious companies were left navigating the digital landscape alone, armed
              with outdated tools and fragmented advice.
            </p>
            <p className="reveal text-white/50 leading-relaxed text-base">
              We built Doeman Group to change that. Starting with digital solutions and expanding into
              media and consulting, our group now offers a full ecosystem of growth services — all
              under one strategic roof.
            </p>
          </div>

          {/* Pull quote */}
          <div className="reveal">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-10 lg:p-12">
              <p className="font-display font-bold text-[clamp(1.2rem,2.2vw,1.7rem)] text-white leading-snug mb-8">
                &ldquo;We exist to close the gap between where businesses are and where they deserve to be.&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <div className="bg-white rounded-xl overflow-hidden px-2 py-1 shadow-md flex-shrink-0">
                  <Image src="/doeman.jpeg" alt="Doeman Group Inc" width={80} height={28} className="h-7 w-auto block" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Doeman Group Inc</p>
                  <p className="text-white/40 text-xs">Our Mission</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ── Core Values ── */}
      <div className="bg-white py-24 lg:py-32 px-6 lg:px-10 xl:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16">
            <p className="reveal flex items-center justify-center gap-3 text-navy font-semibold text-xs tracking-[0.2em] uppercase mb-5">
              <span className="w-6 h-px bg-navy" />
              Core Values
              <span className="w-6 h-px bg-navy" />
            </p>
            <h2 className="reveal font-display font-bold text-[clamp(1.8rem,3.5vw,2.8rem)] leading-tight tracking-tight text-navy-dark">
              What We Stand For
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map(({ Icon, title, body }, i) => (
              <div
                key={i}
                className={`reveal reveal-delay-${i + 1} group p-8 rounded-2xl border border-navy/8 hover:border-navy/25 hover:shadow-lg transition-all duration-300 cursor-default`}
              >
                <div className="w-12 h-12 rounded-xl bg-navy/8 flex items-center justify-center text-navy mb-6 group-hover:bg-navy group-hover:text-white transition-colors duration-300">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-navy-dark text-xl mb-3">{title}</h3>
                <p className="text-slate leading-relaxed text-sm">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Why Doeman Group ── */}
      <div className="bg-navy-pale py-24 lg:py-32 px-6 lg:px-10 xl:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16">
            <p className="reveal flex items-center justify-center gap-3 text-navy font-semibold text-xs tracking-[0.2em] uppercase mb-5">
              <span className="w-6 h-px bg-navy" />
              Why Doeman Group
              <span className="w-6 h-px bg-navy" />
            </p>
            <h2 className="reveal font-display font-bold text-[clamp(1.8rem,3.5vw,2.8rem)] leading-tight tracking-tight text-navy-dark">
              The Difference Is in How<br />We Think About Growth
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {differentiators.map(({ Icon, title, body }, i) => (
              <div
                key={i}
                className={`reveal reveal-delay-${i + 1} bg-white rounded-2xl p-8 border border-navy/8 hover:border-navy/20 hover:shadow-md transition-all duration-300`}
              >
                <div className="flex items-start gap-5">
                  <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-navy/8 flex items-center justify-center text-navy">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-navy-dark text-lg mb-2">{title}</h3>
                    <p className="text-slate leading-relaxed text-sm">{body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── CTA ── */}
      <div className="bg-navy-dark py-20 px-6 lg:px-10 xl:px-16">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="reveal font-display font-bold text-[clamp(1.8rem,3.5vw,2.6rem)] text-white leading-tight mb-4">
            Ready to Grow With Us?
          </h2>
          <p className="reveal text-white/50 text-base leading-relaxed mb-8 max-w-xl mx-auto">
            Tell us about your business and where you want to take it. We&apos;ll show you exactly how we can help.
          </p>
          <div className="reveal flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-navy-dark font-display font-semibold text-sm px-8 py-4 rounded-xl border-2 border-white hover:bg-navy-dark hover:text-white transition-all duration-200 group"
            >
              Start a Conversation
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/companies"
              className="inline-flex items-center justify-center gap-2 border border-white/20 text-white font-display font-semibold text-sm px-8 py-4 rounded-xl hover:bg-white/8 transition-all duration-200"
            >
              Explore Our Entities
            </Link>
          </div>
        </div>
      </div>

    </section>
  )
}

