import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-navy-dark flex items-center justify-center px-6">
      <div className="max-w-2xl mx-auto text-center">

        {/* Large 404 */}
        <p className="font-display font-extrabold text-[clamp(6rem,20vw,12rem)] leading-none text-white/5 select-none">
          404
        </p>

        {/* Eyebrow */}
        <div className="-mt-6 mb-6 flex items-center justify-center gap-3 text-white/40 font-semibold text-xs tracking-[0.2em] uppercase">
          <span className="w-6 h-px bg-white/20" />
          Page Not Found
          <span className="w-6 h-px bg-white/20" />
        </div>

        {/* Headline */}
        <h1 className="font-display font-bold text-[clamp(1.75rem,4vw,3rem)] leading-tight tracking-tight text-white mb-4">
          Looks like you took a wrong turn.
        </h1>

        <p className="text-white/50 text-base lg:text-lg leading-relaxed max-w-md mx-auto mb-10">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved.
          Let&apos;s get you back on track.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-white text-navy-dark font-semibold text-sm px-7 py-3.5 rounded-xl border-2 border-white hover:bg-navy-dark hover:text-white transition-all duration-200 group"
          >
            Back to Home
            <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 border border-white/20 text-white font-semibold text-sm px-7 py-3.5 rounded-full hover:border-white/40 hover:bg-white/5 transition-colors"
          >
            Contact Us
          </Link>
        </div>

      </div>
    </div>
  )
}
