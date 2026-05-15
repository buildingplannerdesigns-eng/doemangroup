import type { Metadata } from 'next'
import Image from 'next/image'
import About from '@/components/About'

export const metadata: Metadata = {
  title: 'About — Doeman Group Inc',
  description:
    'Learn about Doeman Group Incorporated — a diversified holding company with a sharp focus on digital commerce and business growth.',
}

export default function AboutPage() {
  return (
    <div className="pt-20">

      {/* Hero */}
      <section className="relative bg-navy-dark py-20 lg:py-28 px-6 lg:px-10 xl:px-16 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/hero/about.png" fill className="object-cover object-center" priority alt="" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/92 via-navy-dark/75 to-navy-dark/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/50 via-transparent to-navy-dark/20" />
        <div className="relative z-10 max-w-7xl mx-auto">
          <p className="flex items-center gap-3 text-white/40 font-semibold text-xs tracking-[0.2em] uppercase mb-5">
            <span className="w-6 h-px bg-white/20" />
            About Us
          </p>
          <h1 className="font-display font-bold text-[clamp(2.5rem,5vw,4rem)] leading-tight tracking-tight text-white max-w-2xl">
            More Than an Agency.{' '}
            <em className="font-light not-italic text-white/40">A Growth Partner.</em>
          </h1>
          <p className="mt-6 text-white/50 text-base lg:text-lg leading-relaxed max-w-xl">
            Doeman Group is a diversified holding company built to power ambitious businesses
            through digital excellence, media, and strategy.
          </p>
        </div>
      </section>

      <About />
    </div>
  )
}
