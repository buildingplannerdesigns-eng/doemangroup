import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Video, Megaphone, Palette, BarChart2, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Doeman Media — Doeman Group Inc',
  description:
    'Strategic brand content, production, and storytelling that elevates businesses above the noise — across every platform and channel.',
}

const upcoming = [
  {
    Icon: Video,
    title: 'Video Production',
    body: 'Brand films, testimonials, product showcases, and social-first video content crafted for maximum impact.',
  },
  {
    Icon: Palette,
    title: 'Brand Identity & Design',
    body: 'Visual identity systems, brand guidelines, and creative direction that make you instantly recognisable.',
  },
  {
    Icon: Megaphone,
    title: 'Content Strategy',
    body: 'Multi-platform content plans built around your audience — from long-form articles to short-form social.',
  },
  {
    Icon: BarChart2,
    title: 'Campaign Management',
    body: 'End-to-end creative campaign execution across digital and traditional channels, tracked against clear KPIs.',
  },
]

export default function MediaPage() {
  return (
    <div className="pt-20">

      {/* Hero */}
      <section className="relative bg-navy-dark py-24 lg:py-32 px-6 lg:px-10 xl:px-16 overflow-hidden">
        <div className="hero-grid absolute inset-0 pointer-events-none opacity-60" />
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-navy-mid/20 blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="inline-flex items-center gap-2 border border-white/15 rounded-full px-4 py-2 backdrop-blur-sm mb-8">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-white/60 text-xs font-medium tracking-widest uppercase">
              Coming Soon
            </span>
          </div>

          <p className="flex items-center gap-3 text-white/40 font-semibold text-xs tracking-[0.2em] uppercase mb-5">
            <span className="w-6 h-px bg-white/20" />
            Doeman Group — Entity 02
          </p>

          <h1 className="font-display font-bold text-[clamp(2.5rem,6vw,5rem)] leading-tight tracking-tight text-white max-w-3xl mb-6">
            Doeman{' '}
            <em className="font-light not-italic text-white/40">Media.</em>
          </h1>

          <p className="text-white/50 text-base lg:text-xl leading-relaxed max-w-2xl mb-10">
            Strategic brand content, production, and storytelling that elevates
            businesses above the noise — across every platform and channel.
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
              Bold Storytelling.<br />Measurable Results.
            </h2>
            <p className="text-slate text-base lg:text-lg leading-relaxed">
              Doeman Media will bring full-service creative production under the Doeman Group
              umbrella — helping brands cut through the noise and connect with the audiences
              that matter most.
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
                Interested in partnering with Doeman Media?
              </p>
              <p className="text-slate text-sm">
                Reach out now and be among the first to work with us at launch.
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
