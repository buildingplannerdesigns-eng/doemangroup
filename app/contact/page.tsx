'use client'

import { useState } from 'react'
import Image from 'next/image'
import type { ReactNode } from 'react'
import { Mail, Phone, ArrowRight, CheckCircle, MapPin, Clock } from 'lucide-react'

const serviceOptions = [
  'Web Design & Development',
  'SEO & Content Strategy',
  'PPC Advertising',
  'Social Media Marketing',
  'E-Commerce Solutions',
  'Business Strategy / Consulting',
  'Other',
]

const contactDetails = [
  {
    Icon: Mail,
    label: 'Email Us',
    value: 'hello@doemangroup.com',
    href: 'mailto:hello@doemangroup.com',
  },
  {
    Icon: Phone,
    label: 'Call / WhatsApp',
    value: '+233 244 801 921',
    href: 'tel:+233244801921',
  },
  {
    Icon: MapPin,
    label: 'Location',
    value: 'Accra, Ghana',
    href: 'https://maps.app.goo.gl/T1KwdbXqScM937yAA',
  },
]

const socials: { label: string; href: string; icon: ReactNode }[] = [
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/company/doemangroup',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'X (Twitter)',
    href: 'https://x.com/doemangroup',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://facebook.com/doemangroup',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com/doemangroup',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
]

type FormState = {
  name: string
  email: string
  company: string
  service: string
  message: string
}

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({
    name: '', email: '', company: '', service: '', message: '',
  })
  const [sent, setSent] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="pt-20">

      {/* Hero header */}
      <section className="relative bg-navy-dark py-20 lg:py-28 px-6 lg:px-10 xl:px-16 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/hero/contact.png" fill className="object-cover object-center" priority alt="" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/92 via-navy-dark/75 to-navy-dark/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/50 via-transparent to-navy-dark/20" />
        <div className="relative z-10 max-w-7xl mx-auto">
          <p className="flex items-center gap-3 text-white/40 font-semibold text-xs tracking-[0.2em] uppercase mb-5">
            <span className="w-6 h-px bg-white/20" />
            Get In Touch
          </p>
          <h1 className="font-display font-bold text-[clamp(2.5rem,5vw,4rem)] leading-tight tracking-tight text-white max-w-2xl">
            Let&apos;s Build Something{' '}
            <em className="font-light not-italic text-white/40">Together.</em>
          </h1>
          <p className="mt-6 text-white/50 text-base lg:text-lg leading-relaxed max-w-xl">
            Tell us about your business and goals — we&apos;ll get back to you within one business day.
          </p>
        </div>
      </section>

      {/* Form + Info */}
      <section className="bg-white py-20 lg:py-28 px-6 lg:px-10 xl:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16">

          {/* Contact form */}
          <div className="lg:col-span-2">
            {sent ? (
              <div className="flex flex-col items-start gap-5 py-16">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center">
                  <CheckCircle className="w-7 h-7 text-emerald-500" />
                </div>
                <h2 className="font-display font-bold text-navy-dark text-2xl lg:text-3xl">
                  Message received!
                </h2>
                <p className="text-slate text-base leading-relaxed max-w-md">
                  Thanks for reaching out. We&apos;ll review your message and get back to you within one business day.
                </p>
                <button
                  onClick={() => { setSent(false); setForm({ name: '', email: '', company: '', service: '', message: '' }) }}
                  className="inline-flex items-center gap-2 text-navy font-semibold text-sm hover:underline mt-2"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-navy-dark font-semibold text-sm mb-2" htmlFor="name">
                      Full Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Smith"
                      className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy-dark placeholder-slate/50 focus:outline-none focus:border-navy/50 focus:ring-2 focus:ring-navy/10 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-navy-dark font-semibold text-sm mb-2" htmlFor="email">
                      Email Address <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="john@company.com"
                      className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy-dark placeholder-slate/50 focus:outline-none focus:border-navy/50 focus:ring-2 focus:ring-navy/10 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-navy-dark font-semibold text-sm mb-2" htmlFor="company">
                      Company Name
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="Acme Inc."
                      className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy-dark placeholder-slate/50 focus:outline-none focus:border-navy/50 focus:ring-2 focus:ring-navy/10 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-navy-dark font-semibold text-sm mb-2" htmlFor="service">
                      Service of Interest
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy-dark focus:outline-none focus:border-navy/50 focus:ring-2 focus:ring-navy/10 transition-all bg-white"
                    >
                      <option value="">Select a service…</option>
                      {serviceOptions.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-navy-dark font-semibold text-sm mb-2" htmlFor="message">
                    Message <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project, goals, and timeline…"
                    className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy-dark placeholder-slate/50 focus:outline-none focus:border-navy/50 focus:ring-2 focus:ring-navy/10 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-navy text-white font-display font-semibold text-sm px-8 py-4 rounded-xl hover:bg-navy-mid transition-all duration-200 hover:-translate-y-0.5 shadow-lg"
                >
                  Send Message
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Contact info sidebar */}
          <div className="flex flex-col gap-8">
            <div>
              <h3 className="font-display font-bold text-navy-dark text-xl mb-2">Contact Details</h3>
              <p className="text-slate text-sm leading-relaxed">
                Available Monday – Friday, 9 am – 6 pm GMT.
              </p>
            </div>

            {/* Contact items */}
            <div className="flex flex-col gap-5">
              {contactDetails.map(({ Icon, label, value, href }) => (
                <a key={label} href={href} className="group flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-navy-pale flex items-center justify-center flex-shrink-0 group-hover:bg-navy transition-colors duration-200">
                    <Icon className="w-4 h-4 text-navy group-hover:text-white transition-colors duration-200" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate uppercase tracking-widest mb-0.5">{label}</p>
                    <p className="text-navy-dark font-medium text-sm group-hover:text-navy transition-colors">{value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Social links */}
            <div className="border-t border-navy/8 pt-8">
              <h4 className="font-display font-semibold text-navy-dark text-sm mb-4">Follow Us</h4>
              <div className="flex gap-3">
                {socials.map(({ label, href, icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-xl bg-navy-pale flex items-center justify-center text-navy hover:bg-navy hover:text-white transition-all duration-200"
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Response time */}
            <div className="border-t border-navy/8 pt-6">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-navy-pale flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4 text-navy" />
                </div>
                <div>
                  <p className="text-navy-dark font-semibold text-sm">Response Time</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
                    <span className="text-slate text-xs">Within 1 business day</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ── Map ── */}
      <section id="map" className="relative h-80 lg:h-[460px] overflow-hidden">
        <iframe
          title="Doeman Group Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d23522.859163081088!2d0.967037148980672!3d5.896670960642144!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x10216f857da2ce9b%3A0x4499f88d8b00a443!2sKeta%20Institute%20of%20Technology!5e1!3m2!1sen!2sgh!4v1778854221397!5m2!1sen!2sgh"
          className="w-full h-full border-0"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <a
          href="https://maps.app.goo.gl/T1KwdbXqScM937yAA"
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-4 right-4 inline-flex items-center gap-2 bg-white text-navy-dark font-semibold text-sm px-4 py-2.5 rounded-xl shadow-lg hover:shadow-xl hover:bg-navy-pale transition-all duration-200"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          Get Directions
        </a>
      </section>

    </div>
  )
}

