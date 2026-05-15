import type { Metadata } from 'next'
import Link from 'next/link'
import Hero from '@/components/Hero'
import MarqueeBanner from '@/components/MarqueeBanner'
import CTABanner from '@/components/CTABanner'
import {
  ArrowRight, ArrowUpRight,
  Monitor, Video, BarChart2,
  Globe, Search, ShoppingCart, Mail,
  CheckCircle,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Doeman Group Inc — Digital. Growth. Impact.',
  description:
    'Doeman Group Incorporated is a multi-entity holding company driving digital growth and business transformation for ambitious businesses worldwide.',
}

/* ── Data ───────────────────────────────────── */

const entities = [
  {
    Icon:        Monitor,
    num:         '01',
    name:        'Doeman Digital Solutions',
    desc:        'A full-service digital agency delivering high-performance websites integrated with targeted marketing strategies that convert.',
    tags:        ['Web Design', 'SEO', 'PPC', 'E-Commerce'],
    href:        '/digital',
    active:      true,
  },
  {
    Icon:        Video,
    num:         '02',
    name:        'Doeman Media',
    desc:        'Strategic brand content, production, and storytelling that elevates businesses above the noise across every platform.',
    tags:        ['Content Strategy', 'Branding', 'Video'],
    href:        '/media',
    active:      false,
  },
  {
    Icon:        BarChart2,
    num:         '03',
    name:        'Doeman Consult',
    desc:        'Business strategy and growth consulting for SMEs navigating the digital landscape — from market entry to full-scale expansion.',
    tags:        ['Growth Strategy', 'Advisory', 'Market Entry'],
    href:        '/consult',
    active:      false,
  },
]

const services = [
  {
    Icon:  Globe,
    title: 'Web Design & Development',
    body:  'Mobile-first, conversion-optimised websites built on the right platform for your growth stage.',
  },
  {
    Icon:  Search,
    title: 'SEO & Content Strategy',
    body:  'Technical SEO, on-page optimisation, and content that earns organic traffic and authority over time.',
  },
  {
    Icon:  BarChart2,
    title: 'PPC & Paid Advertising',
    body:  'Data-driven Google Ads and social campaigns that generate measurable leads from day one.',
  },
  {
    Icon:  ShoppingCart,
    title: 'E-Commerce Solutions',
    body:  'Full e-commerce setup and customisation — Shopify, WooCommerce, or custom — built to sell.',
  },
]

const steps = [
  { num: '01', title: 'Discovery & Strategy',  body: 'We audit your business, competitors, and audience. Every decision is grounded in data.' },
  { num: '02', title: 'Design & Build',         body: 'Conversion-first design and development — mobile-first, fast, and focused.' },
  { num: '03', title: 'Launch & Optimise',      body: 'Continuous A/B testing, SEO refinement, and campaign tuning after go-live.' },
  { num: '04', title: 'Report & Scale',         body: 'Transparent monthly KPI reporting with clear next steps — zero vanity metrics.' },
]

const reasons = [
  'Full-service: web + marketing under one roof',
  'Results measured in ROI, not impressions',
  'Dedicated team — no freelancer roulette',
  'Transparent reporting every single month',
]

/* ── Page ───────────────────────────────────── */

export default function Home() {
  return (
    <>
      <Hero />
      <MarqueeBanner />

      {/* ── Our Portfolio ── */}
      <section className="bg-white py-24 lg:py-32 px-6 lg:px-10 xl:px-16">
        <div className="max-w-7xl mx-auto">

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <p className="flex items-center gap-3 text-navy font-semibold text-xs tracking-[0.2em] uppercase mb-5">
                <span className="w-6 h-px bg-navy" />
                Our Portfolio
              </p>
              <h2 className="font-display font-bold text-[clamp(2rem,4vw,3rem)] leading-tight tracking-tight text-navy-dark">
                Three Entities.<br />One Direction.
              </h2>
            </div>
            <Link
              href="/companies"
              className="self-start lg:self-auto inline-flex items-center gap-2 border border-navy/20 text-navy/70 hover:text-navy hover:border-navy/40 text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-200"
            >
              View All Companies <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {entities.map(({ Icon, num, name, desc, tags, href, active }) => (
              <Link
                key={href}
                href={href}
                className={`group relative flex flex-col p-8 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  active
                    ? 'bg-navy-dark border-navy-dark text-white'
                    : 'bg-white border-navy/10 hover:border-navy/25'
                }`}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${active ? 'bg-white/10' : 'bg-navy/08'}`}>
                    <Icon className={`w-5 h-5 ${active ? 'text-white' : 'text-navy'}`} />
                  </div>
                  <div className="flex items-center gap-2">
                    {active
                      ? <span className="flex items-center gap-1.5 text-[10px] font-semibold tracking-widest uppercase text-emerald-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />Active
                        </span>
                      : <span className="text-[10px] font-semibold tracking-widest uppercase text-white/30 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
                          Coming Soon
                        </span>
                    }
                    <span className={`font-display font-black text-3xl ${active ? 'text-white/10' : 'text-navy/08'}`}>{num}</span>
                  </div>
                </div>

                <h3 className={`font-display font-bold text-xl mb-3 leading-snug ${active ? 'text-white' : 'text-navy-dark'}`}>
                  {name}
                </h3>
                <p className={`text-sm leading-relaxed mb-6 flex-1 ${active ? 'text-white/50' : 'text-slate'}`}>
                  {desc}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className={`text-[10px] px-2.5 py-1 rounded font-medium tracking-wide ${
                        active ? 'bg-white/8 text-white/40' : 'bg-navy/06 text-navy/60'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className={`flex items-center gap-2 text-sm font-semibold ${active ? 'text-white/60 group-hover:text-white' : 'text-navy/50 group-hover:text-navy'} transition-colors`}>
                  {active ? 'Explore Services' : 'Learn More'}
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── What We Deliver ── */}
      <section className="bg-navy-pale py-24 lg:py-32 px-6 lg:px-10 xl:px-16">
        <div className="max-w-7xl mx-auto">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-16">
            <div>
              <p className="flex items-center gap-3 text-navy font-semibold text-xs tracking-[0.2em] uppercase mb-5">
                <span className="w-6 h-px bg-navy" />
                Doeman Digital Solutions
              </p>
              <h2 className="font-display font-bold text-[clamp(2rem,4vw,3rem)] leading-tight tracking-tight text-navy-dark mb-6">
                Your Website Should Work<br />as Hard as You Do.
              </h2>
              <p className="text-slate text-base lg:text-lg leading-relaxed mb-8">
                We solve the #1 problem SMBs face — disconnected web design and marketing.
                Doeman Digital delivers both under one roof, built to generate leads from day one.
              </p>
              <div className="flex flex-col gap-3 mb-8">
                {reasons.map((r) => (
                  <div key={r} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-navy flex-shrink-0 mt-0.5" />
                    <span className="text-slate text-sm">{r}</span>
                  </div>
                ))}
              </div>
              <Link
                href="/digital"
                className="inline-flex items-center gap-2 bg-navy text-white font-display font-semibold text-sm px-6 py-3.5 rounded-xl hover:bg-navy-mid transition-all duration-200 hover:-translate-y-0.5"
              >
                See All Services <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {services.map(({ Icon, title, body }) => (
                <div
                  key={title}
                  className="group p-6 rounded-2xl bg-white border border-navy/08 hover:border-navy/20 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-navy/08 flex items-center justify-center text-navy mb-4 group-hover:bg-navy group-hover:text-white transition-colors duration-300">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-display font-bold text-navy-dark text-base mb-2">{title}</h3>
                  <p className="text-slate text-xs leading-relaxed">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Our Process ── */}
      <section className="bg-white py-24 lg:py-32 px-6 lg:px-10 xl:px-16">
        <div className="max-w-7xl mx-auto">

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <div>
              <p className="flex items-center gap-3 text-navy font-semibold text-xs tracking-[0.2em] uppercase mb-5">
                <span className="w-6 h-px bg-navy" />
                How We Work
              </p>
              <h2 className="font-display font-bold text-[clamp(2rem,4vw,3rem)] leading-tight tracking-tight text-navy-dark">
                A 4-Step Process to<br />Measurable Results.
              </h2>
            </div>
            <Link
              href="/process"
              className="self-start lg:self-auto inline-flex items-center gap-2 border border-navy/20 text-navy/70 hover:text-navy hover:border-navy/40 text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-200"
            >
              Full Process Details <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map(({ num, title, body }, i) => (
              <div
                key={num}
                className={`group relative p-8 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                  i % 2 === 0
                    ? 'bg-white border-navy/10 hover:border-navy/25 hover:shadow-lg'
                    : 'bg-navy-dark text-white border-navy-dark'
                }`}
              >
                <div className={`font-display font-black text-5xl leading-none mb-5 ${i % 2 === 0 ? 'text-navy/08' : 'text-white/08'}`}>
                  {num}
                </div>
                <div className={`w-3 h-3 rounded-full mb-5 ${i % 2 === 0 ? 'bg-navy' : 'bg-white'}`} />
                <h3 className={`font-display font-bold text-lg mb-3 leading-snug ${i % 2 === 0 ? 'text-navy-dark' : 'text-white'}`}>
                  {title}
                </h3>
                <p className={`text-sm leading-relaxed ${i % 2 === 0 ? 'text-slate' : 'text-white/55'}`}>
                  {body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <CTABanner />
    </>
  )
}

