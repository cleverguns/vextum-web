'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'

/* ─── Data ───────────────────────────────────────────── */
const testimonials = [
  {
    id: 0, name: 'Sarah Mitchell', role: 'Founder, Thrive Digital Co.', location: 'Austin, TX',
    avatar: 'SM', avatarBg: '#262E36', highlight: 'Reclaimed 30+ hours a week',
    quote: 'I was drowning in admin work before Vextum. Within a week, my VA Maria had my inbox, calendar, and client follow-ups running like clockwork. I finally have time to focus on strategy instead of scheduling. The quality of talent here is genuinely impressive.',
  },
  {
    id: 1, name: 'James Thornton', role: 'CEO, Thornton Advisory Group', location: 'London, UK',
    avatar: 'JT', avatarBg: '#6C6D74', highlight: '3× faster client onboarding',
    quote: 'Vextum matched us with a VA who had direct experience in our industry within 48 hours. The onboarding was seamless, and our client onboarding process went from 2 weeks to under 5 days. We\'ve since brought on two more Vextum VAs. Best ROI decision we\'ve made.',
  },
  {
    id: 2, name: 'Priya Nair', role: 'E-commerce Director, NovaBoutique', location: 'Singapore',
    avatar: 'PN', avatarBg: '#B3B7BA', highlight: '$45K in saved operational costs',
    quote: 'We replaced a full-time in-house coordinator with a Vextum VA and saved over $45,000 in a single year — without losing an ounce of quality. If anything, our output improved because the VA is hyper-focused and incredibly proactive. Couldn\'t recommend more.',
  },
  {
    id: 3, name: 'Carlos Reyes', role: 'Creative Director, Studio Solana', location: 'Miami, FL',
    avatar: 'CR', avatarBg: '#262E36', highlight: 'Zero micromanagement needed',
    quote: 'What surprised me most was how little onboarding the VA needed. She was already proficient in our entire stack — Notion, Slack, Canva, the works. She took full ownership of our content calendar and social scheduling. Feels like hiring a senior team member, not an assistant.',
  },
  {
    id: 4, name: 'Amara Osei', role: 'Operations Lead, BrightScale Inc.', location: 'Toronto, CA',
    avatar: 'AO', avatarBg: '#6C6D74', highlight: 'Scaled from 1 to 5 VAs in 3 months',
    quote: 'We started with one VA and were so impressed that we scaled to five within three months. Vextum\'s matching process is thorough — they understand our culture, our pace, and our tools. Every VA placed with us has been a natural fit from day one.',
  },
]

function Stars() {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => <Star key={i} size={11} className="fill-midnight text-midnight" />)}
    </div>
  )
}

/* ─── Testimonials Section ───────────────────────────── */
export default function TestimonialsSection() {
  const [active, setActive] = useState(0)
  const cur = testimonials[active]

  return (
    <section
      id="testimonials"
      className="py-28 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #D3D1CE 0%, #E8E7E4 40%, #D3D1CE 100%)' }}
    >
      {/* Subtle grid */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-apres-ski text-xs font-semibold tracking-[0.2em] uppercase mb-3"
          >
            Client Stories
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif font-light text-midnight"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)' }}
          >
            Trusted by leaders who{' '}
            <em className="italic text-gradient-accent">think differently.</em>
          </motion.h2>
        </div>

        {/* Featured testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="max-w-4xl mx-auto mb-12"
        >
          <div
            className="rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-apple-xl"
            style={{ background: 'rgba(255,255,255,0.82)', backdropFilter: 'saturate(180%) blur(20px)', border: '1px solid rgba(9,15,21,0.07)' }}
          >
            {/* Decorative quote mark — TOP LEFT corner, NOT overlapping text */}
            <div
              className="absolute top-6 left-8 font-serif select-none pointer-events-none leading-none"
              style={{
                fontSize: '7rem',
                lineHeight: 1,
                color: 'rgba(9,15,21,0.06)',
                fontWeight: 300,
              }}
              aria-hidden
            >
              &ldquo;
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35 }}
              >
                {/* Stars + highlight — text starts well below quote mark */}
                <div className="flex items-center gap-4 mb-6 relative z-10">
                  <Stars />
                  <div className="h-4 w-px bg-midnight/15" />
                  <span className="text-mountainside text-xs font-semibold tracking-wide">{cur.highlight}</span>
                </div>

                {/* Quote text — z-10 so it renders above the decorative char */}
                <blockquote className="text-mountainside text-base md:text-lg leading-[1.75] mb-8 max-w-3xl font-light relative z-10">
                  {cur.quote}
                </blockquote>

                {/* Attribution */}
                <div className="flex items-center gap-4 relative z-10">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-semibold text-arctic flex-shrink-0"
                    style={{ background: cur.avatarBg }}
                  >
                    {cur.avatar}
                  </div>
                  <div>
                    <p className="text-midnight text-sm font-semibold">{cur.name}</p>
                    <p className="text-apres-ski text-xs">{cur.role}</p>
                    <p className="text-apres-ski/70 text-xs">{cur.location}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Navigation dots + arrows */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <button onClick={() => setActive((v) => (v - 1 + testimonials.length) % testimonials.length)}
            aria-label="Previous"
            className="w-10 h-10 rounded-full flex items-center justify-center bg-white/60 border border-midnight/10 text-mountainside hover:text-midnight hover:bg-white/90 hover:border-midnight/20 transition-all duration-200 shadow-apple">
            <ChevronLeft size={16} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setActive(i)}
                className={`rounded-full transition-all duration-300 ${i === active ? 'bg-midnight w-5 h-2' : 'bg-mountainside/30 w-2 h-2 hover:bg-mountainside/60'}`} />
            ))}
          </div>
          <button onClick={() => setActive((v) => (v + 1) % testimonials.length)}
            aria-label="Next"
            className="w-10 h-10 rounded-full flex items-center justify-center bg-white/60 border border-midnight/10 text-mountainside hover:text-midnight hover:bg-white/90 hover:border-midnight/20 transition-all duration-200 shadow-apple">
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Mini card row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-20">
          {testimonials.slice(0, 3).map((t, i) => (
            <motion.button
              key={t.id}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              onClick={() => setActive(t.id)}
              className={`text-left rounded-2xl p-5 transition-all duration-300 shadow-apple ${
                active === t.id
                  ? 'bg-white/90 border border-midnight/12 shadow-apple-lg'
                  : 'bg-white/55 border border-midnight/07 hover:bg-white/75 hover:border-midnight/12'
              }`}
              style={{ backdropFilter: 'blur(12px)' }}
            >
              <Stars />
              <p className="text-mountainside text-xs leading-relaxed mt-3 mb-4 line-clamp-3 font-light">
                {t.quote}
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold text-arctic flex-shrink-0"
                  style={{ background: t.avatarBg }}>
                  {t.avatar}
                </div>
                <div>
                  <p className="text-midnight text-xs font-semibold">{t.name}</p>
                  <p className="text-apres-ski text-[11px]">{t.role}</p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* CTA band — dark section inside light page */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="rounded-3xl p-10 md:p-14 text-center relative overflow-hidden"
          style={{ background: 'linear-gradient(145deg, #090F15 0%, #262E36 100%)', border: '1px solid rgba(211,209,206,0.08)', boxShadow: '0 40px 100px rgba(9,15,21,0.25)' }}
        >
          <div className="absolute inset-0 rounded-3xl pointer-events-none"
            style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(211,209,206,0.06) 0%, transparent 60%)' }} />

          <p className="text-apres-ski text-xs font-semibold tracking-[0.2em] uppercase mb-4 relative">
            Ready to Scale?
          </p>
          <h3 className="font-serif font-light text-arctic mb-4 relative"
            style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
            Your VA is waiting.{' '}
            <em className="italic"
              style={{ background: 'linear-gradient(135deg, #D3D1CE, #B3B7BA)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Let&apos;s match you.
            </em>
          </h3>
          <p className="text-slopes text-sm max-w-md mx-auto leading-relaxed mb-8 relative">
            Join 500+ businesses that delegated smarter. Tell us what you need and we&apos;ll have a shortlist in your inbox within 48 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center relative">
            <a href="#hire"
              className="inline-flex items-center justify-center bg-arctic text-midnight text-sm font-semibold px-8 py-3.5 rounded-full hover:bg-slopes transition-all duration-300 shadow-apple-lg hover:scale-[1.03]">
              Hire a VA Today
            </a>
            <a href="#apply"
              className="inline-flex items-center justify-center text-arctic text-sm font-medium px-8 py-3.5 rounded-full border border-arctic/20 hover:bg-arctic/08 transition-all duration-300">
              Apply as a VA
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
