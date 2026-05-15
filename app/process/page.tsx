import type { Metadata } from 'next'
import Image from 'next/image'
import Process from '@/components/Process'

export const metadata: Metadata = {
  title: 'Our Process — Doeman Group Inc',
  description:
    'Our proven 4-step framework that turns your digital investment into predictable, scalable growth.',
}

export default function ProcessPage() {
  return (
    <div className="pt-20">

      {/* Hero */}
      <section className="relative bg-navy-dark py-20 lg:py-28 px-6 lg:px-10 xl:px-16 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/hero/process.png" fill className="object-cover object-center" priority alt="" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/92 via-navy-dark/75 to-navy-dark/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/50 via-transparent to-navy-dark/20" />
        <div className="relative z-10 max-w-7xl mx-auto">
          <p className="flex items-center gap-3 text-white/40 font-semibold text-xs tracking-[0.2em] uppercase mb-5">
            <span className="w-6 h-px bg-white/20" />
            How We Work
          </p>
          <h1 className="font-display font-bold text-[clamp(2.5rem,5vw,4rem)] leading-tight tracking-tight text-white max-w-2xl">
            A Proven Framework for{' '}
            <em className="font-light not-italic text-white/40">Predictable Growth.</em>
          </h1>
          <p className="mt-6 text-white/50 text-base lg:text-lg leading-relaxed max-w-xl">
            Our 4-step process turns strategy into measurable results — with full transparency
            at every stage.
          </p>
        </div>
      </section>

      <Process />
    </div>
  )
}
