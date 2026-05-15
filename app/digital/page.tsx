import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import DoemanDigital from '@/components/DoemanDigital'

export const metadata: Metadata = {
  title: 'Doeman Digital Solutions — Doeman Group Inc',
  description:
    'A full-service digital agency delivering high-performance websites integrated with targeted digital marketing strategies.',
}

export default function DigitalPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-navy-dark pt-36 pb-20 px-6 lg:px-10 xl:px-16 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/hero/digital.png" fill className="object-cover object-center" priority alt="" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/92 via-navy-dark/80 to-navy-dark/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/50 via-transparent to-navy-dark/20" />
        <div className="max-w-7xl mx-auto relative z-10">
          <p className="flex items-center gap-3 text-white/40 font-semibold text-xs tracking-[0.22em] uppercase mb-5">
            <span className="w-6 h-px bg-white/30" />
            A Doeman Group Entity
          </p>
          <h1 className="font-display font-bold text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.95] tracking-tight text-white mb-6 max-w-3xl">
            Doeman Digital<br />
            <span className="text-gradient">Solutions</span>
          </h1>
          <p className="text-white/50 text-base lg:text-lg max-w-xl leading-relaxed mb-10">
            A full-service digital agency delivering high-performance websites
            integrated with targeted marketing — built to generate leads from day one.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex items-center gap-2 bg-white text-navy-dark font-display font-semibold text-sm px-6 py-3.5 rounded-xl border-2 border-white hover:bg-navy-dark hover:text-white transition-all duration-200 group">
              Work With Us
              <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
            </Link>
            <Link href="#services" className="inline-flex items-center gap-2 border border-white/20 text-white font-medium text-sm px-6 py-3.5 rounded-xl hover:border-white/40 hover:bg-white/5 transition-all duration-200">
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      <DoemanDigital />
    </>
  )
}
