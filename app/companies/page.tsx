import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Entities from '@/components/Entities'

export const metadata: Metadata = {
  title: 'Our Companies — Doeman Group Inc',
  description:
    'Explore the portfolio of companies under Doeman Group Inc — from digital solutions to media and business consulting.',
}

const stats = [
  { num: '3+',   label: 'Focused Entities'     },
  { num: '50+',  label: 'Clients Served'        },
  { num: '50+', label: 'Projects Delivered'    },
  { num: 'SMB',  label: 'Market We Champion'    },
]

const pillars = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Digital Solutions',
    entity: 'Doeman Digital',
    body: 'Web design, development, SEO, PPC, and social media marketing — the execution engine of the group.',
    href: '/digital',
    active: true,
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.069A1 1 0 0121 8.82v6.362a1 1 0 01-1.447.894L15 14M3 8h12a2 2 0 012 2v4a2 2 0 01-2 2H3a2 2 0 01-2-2v-4a2 2 0 012-2z" />
      </svg>
    ),
    title: 'Media & Content',
    entity: 'Doeman Media',
    body: 'Brand storytelling, video production, and content strategy that earns attention across every channel.',
    href: '/media',
    active: false,
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: 'Business Consulting',
    entity: 'Doeman Consult',
    body: 'Strategy, market entry, and advisory for founders and executives navigating ambitious growth phases.',
    href: '/consult',
    active: false,
  },
]

const reasons = [
  {
    num: '01',
    title: 'Specialisation Without Silos',
    body: 'Each entity is laser-focused on its domain — but they share data, strategy, and leadership. You get deep expertise without the coordination overhead.',
  },
  {
    num: '02',
    title: 'One Relationship, Full Coverage',
    body: 'Work with one part of Doeman Group and you\'re connected to the entire ecosystem. As your needs expand, so does the support around you.',
  },
  {
    num: '03',
    title: 'SMB-First by Design',
    body: 'We\'re not a conglomerate serving enterprise clients. Every entity in the group is purpose-built for small and mid-size businesses with big ambitions.',
  },
  {
    num: '04',
    title: 'Profit Follows Results',
    body: 'We measure success by your growth metrics, not billable hours. Every entity operates on a results-first philosophy that keeps us accountable.',
  },
]

export default function CompaniesPage() {
  return (
    <div className="pt-20">

      {/* Hero header */}
      <section className="relative bg-navy-dark py-20 lg:py-28 px-6 lg:px-10 xl:px-16 overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="/hero/company.png"
            fill
            className="object-cover object-center"
            priority
            alt=""
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/92 via-navy-dark/75 to-navy-dark/50" />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-dark/30 via-transparent to-navy-dark/60" />
        </div>
        <div className="relative max-w-7xl mx-auto">
          <p className="flex items-center gap-3 text-white/40 font-semibold text-xs tracking-[0.2em] uppercase mb-5">
            <span className="w-6 h-px bg-white/20" />
            Our Entities
          </p>
          <h1 className="font-display font-bold text-[clamp(2.5rem,5vw,4rem)] leading-tight tracking-tight text-white max-w-2xl">
            Companies Under{' '}
            <em className="font-light not-italic text-white/40">The Doeman Group.</em>
          </h1>
          <p className="mt-6 text-white/50 text-base lg:text-lg leading-relaxed max-w-xl">
            A growing portfolio of focused entities — each built to solve a distinct problem
            for ambitious businesses in the digital economy.
          </p>
        </div>
      </section>

      {/* Entities grid */}
      <Entities hideHeader />

      {/* ── Stats strip ── */}
      <div className="bg-navy py-14 px-6 lg:px-10 xl:px-16 border-y border-white/8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/8">
          {stats.map(({ num, label }) => (
            <div key={label} className="px-8 py-4 text-center">
              <div className="font-display font-extrabold text-4xl text-white mb-1">{num}</div>
              <div className="text-white/40 text-xs font-medium tracking-wide uppercase">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── The Ecosystem ── */}
      <div className="bg-white py-24 lg:py-32 px-6 lg:px-10 xl:px-16">
        <div className="max-w-7xl mx-auto">

          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="flex items-center justify-center gap-3 text-navy font-semibold text-xs tracking-[0.2em] uppercase mb-5">
              <span className="w-6 h-px bg-navy" />
              The Ecosystem
              <span className="w-6 h-px bg-navy" />
            </p>
            <h2 className="font-display font-bold text-[clamp(1.8rem,3.5vw,2.8rem)] leading-tight tracking-tight text-navy-dark">
              Three Entities. One Growth Engine.
            </h2>
            <p className="mt-4 text-slate text-base leading-relaxed">
              Each entity tackles a different lever of business growth — and together they form
              a connected ecosystem that covers every stage of your journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map(({ icon, title, entity, body, href, active }) => (
              <Link
                key={entity}
                href={href}
                className="group relative flex flex-col p-8 rounded-2xl border border-navy/10 hover:border-navy/25 hover:shadow-lg transition-all duration-300 bg-white"
              >
                {!active && (
                  <span className="absolute top-4 right-4 text-[9px] font-semibold tracking-widest uppercase text-white/50 bg-slate/20 px-2 py-1 rounded-full">
                    Coming Soon
                  </span>
                )}
                <div className="w-12 h-12 rounded-xl bg-navy/8 flex items-center justify-center text-navy mb-5 group-hover:bg-navy group-hover:text-white transition-colors duration-300">
                  {icon}
                </div>
                <p className="text-navy font-semibold text-[10px] tracking-[0.2em] uppercase mb-2">{entity}</p>
                <h3 className="font-display font-bold text-navy-dark text-xl mb-3">{title}</h3>
                <p className="text-slate text-sm leading-relaxed flex-1">{body}</p>
                {active && (
                  <span className="inline-flex items-center gap-1.5 text-navy font-semibold text-xs mt-5 group-hover:gap-2.5 transition-all duration-200">
                    Learn more
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                )}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* ── Why Multiple Entities ── */}
      <div className="bg-navy-pale py-24 lg:py-32 px-6 lg:px-10 xl:px-16">
        <div className="max-w-7xl mx-auto">

          <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 mb-16">
            <div className="lg:w-5/12">
              <p className="flex items-center gap-3 text-navy font-semibold text-xs tracking-[0.2em] uppercase mb-5">
                <span className="w-6 h-px bg-navy" />
                Our Philosophy
              </p>
              <h2 className="font-display font-bold text-[clamp(1.8rem,3.5vw,2.8rem)] leading-tight tracking-tight text-navy-dark">
                Why We Build<br />Focused Entities
              </h2>
            </div>
            <div className="lg:w-7/12 flex flex-col justify-end">
              <p className="text-slate leading-relaxed text-base lg:text-lg">
                Most agencies try to be everything to everyone. We took a different approach —
                building independent, specialised entities that each go deep in their domain,
                while sharing the strategic foundation that makes Doeman Group trusted.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {reasons.map(({ num, title, body }) => (
              <div
                key={num}
                className="bg-white rounded-2xl p-8 border border-navy/8 hover:border-navy/20 hover:shadow-md transition-all duration-300"
              >
                <span className="font-display font-black text-5xl text-navy/8 block mb-4 leading-none">{num}</span>
                <h3 className="font-display font-bold text-navy-dark text-lg mb-3">{title}</h3>
                <p className="text-slate text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── CTA ── */}
      <div className="bg-navy-dark py-20 px-6 lg:px-10 xl:px-16">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display font-bold text-[clamp(1.8rem,3.5vw,2.6rem)] text-white leading-tight mb-4">
            Ready to Work With the Group?
          </h2>
          <p className="text-white/50 text-base leading-relaxed mb-8 max-w-xl mx-auto">
            Whether you need digital services today or want to explore what the full
            Doeman ecosystem can do for your business — start the conversation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-navy-dark font-display font-semibold text-sm px-8 py-4 rounded-xl border-2 border-white hover:bg-navy-dark hover:text-white transition-all duration-200 group"
            >
              Start a Conversation
              <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
            </Link>
            <Link
              href="/digital"
              className="inline-flex items-center justify-center gap-2 border border-white/20 text-white font-display font-semibold text-sm px-8 py-4 rounded-xl hover:bg-white/8 transition-all duration-200"
            >
              Explore Digital Solutions
            </Link>
          </div>
        </div>
      </div>

    </div>
  )
}

