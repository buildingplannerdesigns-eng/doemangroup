import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Target, TrendingUp, Globe, Users, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Doeman Consult — Doeman Group Inc',
  description:
    'Business strategy and growth consulting for SMEs navigating the digital landscape — from market entry to full-scale expansion.',
}

const upcoming = [
  {
    Icon: Target,
    title: 'Growth Strategy',
    body: 'Tailored roadmaps that align your business model, digital presence, and revenue goals into a single, executable plan.',
  },
  {
    Icon: Globe,
    title: 'Market Entry',
    body: 'Research-backed strategies for entering new markets — including competitor analysis, positioning, and go-to-market execution.',
  },
  {
    Icon: TrendingUp,
    title: 'Business Advisory',
    body: 'Ongoing advisory retainers for founders and executives looking for a strategic partner through every growth phase.',
  },
  {
    Icon: Users,
    title: 'Organisational Scaling',
    body: 'Frameworks for building the right team structure, processes, and systems to support sustainable, rapid growth.',
  },
]

export default function ConsultPage() {
  return (
    <div className="pt-20">

      {/* Hero */}
      <section className="relative bg-navy-dark py-24 lg:py-32 px-6 lg:px-10 xl:px-16 overflow-hidden">
        <div className="hero-grid absolute inset-0 pointer-events-none opacity-60" />
        <div className="absolute bottom-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-navy-light/10 blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="inline-flex items-center gap-2 border border-white/15 rounded-full px-4 py-2 backdrop-blur-sm mb-8">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-white/60 text-xs font-medium tracking-widest uppercase">
              Coming Soon
            </span>
          </div>

          <p className="flex items-center gap-3 text-white/40 font-semibold text-xs tracking-[0.2em] uppercase mb-5">
            <span className="w-6 h-px bg-white/20" />
            Doeman Group — Entity 03
          </p>

          <h1 className="font-display font-bold text-[clamp(2.5rem,6vw,5rem)] leading-tight tracking-tight text-white max-w-3xl mb-6">
            Doeman{' '}
            <em className="font-light not-italic text-white/40">Consult.</em>
          </h1>

          <p className="text-white/50 text-base lg:text-xl leading-relaxed max-w-2xl mb-10">
            Business strategy and growth consulting for SMEs navigating the digital
            landscape — from market entry to full-scale expansion.
          </p>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-navy-dark font-display font-semibold text-sm px-7 py-4 rounded-xl border-2 border-white hover:bg-navy-dark hover:text-white transition-all duration-200 group"
          >
            Get Notified at Launch
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </section>

      {/* What's coming */}
      <section className="bg-white py-24 lg:py-32 px-6 lg:px-10 xl:px-16">
        <div className="max-w-7xl mx-auto">

          <div className="max-w-2xl mb-16">
            <p className="flex items-center gap-3 text-navy font-semibold text-xs tracking-[0.2em] uppercase mb-5">
              <span className="w-6 h-px bg-navy" />
              What&apos;s Coming
            </p>
            <h2 className="font-display font-bold text-[clamp(2rem,4vw,3rem)] leading-tight tracking-tight text-navy-dark mb-4">
              Strategy That Drives<br />Real Growth.
            </h2>
            <p className="text-slate text-base lg:text-lg leading-relaxed">
              Doeman Consult will give ambitious SMEs access to the same calibre of strategic
              thinking that large enterprises rely on — without the agency overhead or
              the generic playbook.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {upcoming.map(({ Icon, title, body }) => (
              <div
                key={title}
                className="group p-8 rounded-2xl border border-navy/08 hover:border-navy/25 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-navy/08 flex items-center justify-center text-navy mb-6 group-hover:bg-navy group-hover:text-white transition-colors duration-300">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-navy-dark text-lg mb-3">{title}</h3>
                <p className="text-slate text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>

          {/* CTA strip */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 bg-navy-pale rounded-2xl px-8 py-6 border border-navy/08">
            <div>
              <p className="font-display font-bold text-navy-dark text-lg mb-1">
                Looking for strategic guidance now?
              </p>
              <p className="text-slate text-sm">
                Get in touch — we&apos;re already working with select clients ahead of the full launch.
              </p>
            </div>
            <Link
              href="/contact"
              className="flex-shrink-0 inline-flex items-center gap-2 bg-navy text-white font-display font-semibold text-sm px-6 py-3.5 rounded-xl hover:bg-navy-mid transition-all duration-200"
            >
              Contact Us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

    </div>
  )
}
