const services = [
  'Web Design & Development',
  'Digital Marketing',
  'SEO & Content Strategy',
  'E-Commerce Solutions',
  'PPC Advertising',
  'Social Media Marketing',
  'Lead Generation',
  'UX / UI Design',
  'Email Marketing',
  'CMS Development',
]

export default function MarqueeBanner() {
  const doubled = [...services, ...services]

  return (
    <div className="bg-navy border-y border-navy-mid overflow-hidden py-4">
      <div className="marquee-track">
        {doubled.map((service, i) => (
          <span key={i} className="flex items-center gap-4 whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-white/40 flex-shrink-0" />
            <span className="text-white/60 text-[11px] font-medium tracking-[0.18em] uppercase">
              {service}
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}
