'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { Monitor, TrendingUp, Search, ShoppingCart, BarChart2, Megaphone, CheckCircle, Users, Lightbulb, Target, ArrowUpRight } from 'lucide-react'

const webServices = [
  'Responsive Web Design (RWD) — Mobile-First',
  'UX/UI Design optimized for conversion',
  'CMS: WordPress, Shopify, or Custom Frameworks',
  'Full E-Commerce Setup & Customization',
  'Maintenance, Hosting & Security Management',
]

const marketingServices = [
  'SEO: Technical, On-Page & Off-Page',
  'Content Marketing — Blogs, Whitepapers, Case Studies',
  'PPC Advertising — Google Ads & Bing',
  'Social Media Marketing — LinkedIn, Facebook, Instagram',
  'Email Marketing & Lead Nurturing Sequences',
]

const stats = [
  { num: '50+',  label: 'Clients Served'      },
  { num: '100+', label: 'Projects Delivered'  },
  { num: '3×',   label: 'Avg. Traffic Growth' },
  { num: '94%',  label: 'Client Retention'    },
]

const differentiators = [
  {
    Icon: Monitor,
    title: 'Integrated Approach',
    body: 'Web design and digital marketing under one roof — no silos, no miscommunication. Your website and campaigns work together from day one.',
  },
  {
    Icon: Target,
    title: 'SMB Specialists',
    body: 'We build for growing businesses, not enterprise giants. Every solution is sized right for your stage, budget, and goals.',
  },
  {
    Icon: BarChart2,
    title: 'Data-Driven Decisions',
    body: 'Every recommendation is backed by analytics. We track what matters and continuously optimize to improve your ROI.',
  },
  {
    Icon: Users,
    title: 'Ongoing Partnership',
    body: "We don't disappear after launch. Our retainer clients get dedicated support, monthly reporting, and proactive strategy adjustments.",
  },
]

const process = [
  {
    step: '01',
    title: 'Discovery & Strategy',
    body: 'We audit your current digital presence, research your competitors and target audience, then build a tailored roadmap aligned with your business goals.',
  },
  {
    step: '02',
    title: 'Design & Build',
    body: 'Wireframes, visual design, development — all conversion-focused. We build fast, accessible websites on the platform that fits your growth trajectory.',
  },
  {
    step: '03',
    title: 'Launch & Optimize',
    body: 'We launch with confidence, then immediately begin A/B testing, SEO indexing, and campaign activation to drive early traction.',
  },
  {
    step: '04',
    title: 'Scale & Grow',
    body: 'Monthly performance reviews, content updates, ad management, and expansion into new channels as your business scales.',
  },
]

const additionalServices = [
  { Icon: Search,       label: 'SEO & Content'         },
  { Icon: ShoppingCart, label: 'E-Commerce'             },
  { Icon: Megaphone,    label: 'Paid Advertising'       },
  { Icon: BarChart2,    label: 'Analytics & Reporting'  },
  { Icon: Lightbulb,    label: 'Brand Strategy'         },
  { Icon: Monitor,      label: 'Web Maintenance'        },
]

const techStack = [
  { name: 'WordPress',        slug: 'wordpress',        color: '21759B' },
  { name: 'Shopify',           slug: 'shopify',           color: '96BF48' },
  { name: 'Next.js',           slug: 'nextdotjs',         color: '000000' },
  { name: 'React',             slug: 'react',             color: '61DAFB' },
  { name: 'Google Ads',        slug: 'googleads',         color: '4285F4' },
  { name: 'Meta Ads',          slug: 'meta',              color: '0082FB' },
  { name: 'HubSpot',           slug: 'hubspot',           color: 'FF7A59' },
  { name: 'Semrush',           slug: 'semrush',           color: 'FF642D' },
  { name: 'Google Analytics',  slug: 'googleanalytics',   color: 'E37400' },
  { name: 'Mailchimp',         slug: 'mailchimp',         color: 'FFE01B' },
]

export default function DoemanDigital() {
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
    <section ref={ref} id="services">

      {/* ── Stats bar ── */}
      <div className="bg-navy border-y border-white/8">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 xl:px-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/8">
            {stats.map(({ num, label }) => (
              <div key={label} className="py-8 px-6 lg:px-10 text-center">
                <div className="font-display font-black text-3xl text-white mb-1">{num}</div>
                <div className="text-white/40 text-xs font-medium tracking-widest uppercase">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Core services ── */}
      <div className="bg-white py-24 lg:py-32 px-6 lg:px-10 xl:px-16">
        <div className="max-w-7xl mx-auto">

          <div className="max-w-3xl mb-16">
            <p className="reveal flex items-center gap-3 text-navy font-semibold text-xs tracking-[0.2em] uppercase mb-5">
              <span className="w-6 h-px bg-navy" />
              What We Deliver
            </p>
            <h2 className="reveal font-display font-bold text-[clamp(2rem,4vw,3rem)] leading-tight tracking-tight text-navy-dark mb-6">
              Your Website Should Work<br />as Hard as You Do.
            </h2>
            <p className="reveal text-slate text-base lg:text-lg leading-relaxed">
              We solve the #1 problem SMBs face — disconnected web design and marketing.
              Doeman Digital delivers both under one roof, built to generate leads and
              convert from day one.
            </p>
          </div>

          {/* Service cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            <div className="reveal group p-6 sm:p-10 rounded-2xl bg-navy-pale border border-navy/8 hover:border-navy/20 hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl bg-navy flex items-center justify-center mb-8">
                <Monitor className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-display font-bold text-navy-dark text-2xl mb-4">Web Design &<br />Development</h3>
              <p className="text-slate text-sm leading-relaxed mb-8">
                Mobile-first, conversion-optimized websites that don't just look great —
                they perform. Built on the right platform for your growth stage.
              </p>
              <ul className="space-y-3">
                {webServices.map((s) => (
                  <li key={s} className="flex items-start gap-3 text-sm text-slate">
                    <CheckCircle className="w-4 h-4 text-navy flex-shrink-0 mt-0.5" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="reveal reveal-delay-1 group p-6 sm:p-10 rounded-2xl bg-navy text-white hover:bg-navy-mid transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mb-8">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-display font-bold text-white text-2xl mb-4">Digital Marketing<br />&amp; Growth</h3>
              <p className="text-white/60 text-sm leading-relaxed mb-8">
                Data-driven marketing strategies that move the needle — from organic
                visibility to paid acquisition and everything in between.
              </p>
              <ul className="space-y-3">
                {marketingServices.map((s) => (
                  <li key={s} className="flex items-start gap-3 text-sm text-white/70">
                    <CheckCircle className="w-4 h-4 text-white/50 flex-shrink-0 mt-0.5" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Additional services grid */}
          <div className="reveal mb-6">
            <p className="text-navy font-semibold text-xs tracking-[0.2em] uppercase mb-6">Also Included</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {additionalServices.map(({ Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-navy-pale border border-navy/8 text-center hover:border-navy/20 transition-colors duration-200">
                  <Icon className="w-5 h-5 text-navy" />
                  <span className="text-navy-dark text-xs font-medium leading-snug">{label}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* ── Why Choose Us ── */}
      <div className="bg-navy-pale py-24 lg:py-32 px-6 lg:px-10 xl:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-16">
            <p className="reveal flex items-center gap-3 text-navy font-semibold text-xs tracking-[0.2em] uppercase mb-5">
              <span className="w-6 h-px bg-navy" />
              Why Doeman Digital
            </p>
            <h2 className="reveal font-display font-bold text-[clamp(1.8rem,3.5vw,2.8rem)] leading-tight tracking-tight text-navy-dark">
              Not Just an Agency —<br />A Growth Partner.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {differentiators.map(({ Icon, title, body }, i) => (
              <div key={title} className={`reveal reveal-delay-${i} p-8 rounded-2xl bg-white border border-navy/8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300`}>
                <div className="w-12 h-12 rounded-xl bg-navy-dark flex items-center justify-center mb-6">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-display font-bold text-navy-dark text-lg mb-3">{title}</h3>
                <p className="text-slate text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Process ── */}
      <div className="bg-white py-24 lg:py-32 px-6 lg:px-10 xl:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-16">
            <p className="reveal flex items-center gap-3 text-navy font-semibold text-xs tracking-[0.2em] uppercase mb-5">
              <span className="w-6 h-px bg-navy" />
              How We Work
            </p>
            <h2 className="reveal font-display font-bold text-[clamp(1.8rem,3.5vw,2.8rem)] leading-tight tracking-tight text-navy-dark">
              From Strategy to Scale —<br />A Clear Path Forward.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map(({ step, title, body }, i) => (
              <div key={step} className={`reveal reveal-delay-${i}`}>
                <div className="text-[3.5rem] font-display font-black text-navy/10 leading-none mb-4">{step}</div>
                <h3 className="font-display font-bold text-navy-dark text-lg mb-3">{title}</h3>
                <p className="text-slate text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Tech Stack ── */}
      <div className="bg-navy-pale py-16 px-6 lg:px-10 xl:px-16 border-t border-navy/8">
        <div className="max-w-5xl mx-auto">
          <p className="reveal text-center text-navy font-semibold text-xs tracking-[0.22em] uppercase mb-10">
            Technologies & Platforms We Work With
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
            {techStack.map((tech) => (
              <div
                key={tech.name}
                className="reveal flex flex-col items-center gap-2.5 bg-white rounded-2xl p-4 border border-navy/10 hover:border-navy/25 hover:shadow-md transition-all duration-200"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://cdn.simpleicons.org/${tech.slug}/${tech.color}`}
                  alt={tech.name}
                  width={36}
                  height={36}
                  className="object-contain"
                />
                <span className="text-navy-dark text-xs font-medium text-center leading-tight">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── CTA ── */}
      <div className="bg-navy-dark py-24 px-6 lg:px-10 xl:px-16">
        <div className="max-w-3xl mx-auto text-center">
          <p className="reveal text-white/40 text-xs font-semibold tracking-[0.22em] uppercase mb-4">Ready to grow?</p>
          <h2 className="reveal font-display font-bold text-[clamp(1.8rem,4vw,3rem)] text-white leading-tight mb-6">
            Let&apos;s Build Your Digital<br />Growth Engine.
          </h2>
          <p className="reveal text-white/50 text-base leading-relaxed mb-10 max-w-xl mx-auto">
            Whether you need a new website, a smarter marketing strategy, or both —
            we&apos;re ready to deliver results that matter to your business.
          </p>
          <div className="reveal flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-navy-dark font-display font-semibold text-sm px-8 py-4 rounded-xl border-2 border-white hover:bg-navy-dark hover:text-white transition-all duration-200 group"
            >
              Start Your Project
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/process"
              className="inline-flex items-center justify-center gap-2 border border-white/20 text-white font-medium text-sm px-8 py-4 rounded-xl hover:border-white/40 hover:bg-white/5 transition-all duration-200"
            >
              See Our Process
            </Link>
          </div>
        </div>
      </div>

    </section>
  )
}

