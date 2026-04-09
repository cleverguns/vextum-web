'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { TrendingUp, Award, Globe2, Clock } from 'lucide-react'

function useCounter(target: number, duration = 2200, started = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!started) return
    const t0 = Date.now()
    const tick = () => {
      const progress = Math.min((Date.now() - t0) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [started, target, duration])
  return count
}

/* ─── Stat card ──────────────────────────────────────── */
interface StatProps {
  icon: React.ReactNode; value: number; suffix: string
  label: string; description: string; delay: number
  started: boolean; cardBg: string; textColor: string; subColor: string
}

function StatCard({ icon, value, suffix, label, description, delay, started, cardBg, textColor, subColor }: StatProps) {
  const count = useCounter(value, 2200, started)
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      transition={{ delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="rounded-2xl p-7 relative overflow-hidden transition-shadow duration-300"
      style={{ background: cardBg, border: '1px solid rgba(9,15,21,0.07)', boxShadow: '0 2px 16px rgba(9,15,21,0.06)' }}
    >
      {/* Icon */}
      <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-5"
        style={{ background: 'rgba(9,15,21,0.06)', border: '1px solid rgba(9,15,21,0.08)' }}>
        {icon}
      </div>
      {/* Number */}
      <div className="flex items-end gap-1 mb-1.5">
        <span className="font-serif text-5xl font-light leading-none" style={{ color: textColor }}>
          {count.toLocaleString()}
        </span>
        <span className="font-serif text-2xl leading-none mb-1" style={{ color: textColor + '99' }}>
          {suffix}
        </span>
      </div>
      <p className="text-sm font-semibold mb-1.5" style={{ color: textColor }}>{label}</p>
      <p className="text-xs leading-relaxed" style={{ color: subColor }}>{description}</p>
    </motion.div>
  )
}

/* ─── Process step ───────────────────────────────────── */
const steps = [
  { num: '01', title: 'Tell Us What You Need',   desc: 'Share your requirements — tasks, timezone, experience level. Takes under 5 minutes.', bg: '#262E36', text: '#D3D1CE', sub: '#6C6D74' },
  { num: '02', title: 'We Match Your VA',         desc: 'We hand-select from our trained pool and send a curated shortlist within 48 hours.',   bg: '#B3B7BA', text: '#090F15', sub: '#6C6D74' },
  { num: '03', title: 'Onboard & Launch',          desc: 'Meet your VA, align on tools and workflow, and start delegating from day one.',          bg: '#6C6D74', text: '#F5F4F1', sub: '#D3D1CE' },
  { num: '04', title: 'Scale With Confidence',    desc: 'Add more VAs as you grow. We handle HR, training, and quality assurance.',               bg: '#090F15', text: '#D3D1CE', sub: '#6C6D74' },
]

/* ─── Stats Section ──────────────────────────────────── */
export default function StatsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-10%' })

  // Each stat card gets a different brand-palette background
  const stats = [
    { icon: <Award size={18} style={{ color: '#D3D1CE' }} />, value: 98,   suffix: '%', label: 'Client Satisfaction',  description: 'Measured across quarterly surveys from every active client account.', cardBg: '#262E36', textColor: '#D3D1CE', subColor: '#6C6D74' },
    { icon: <Globe2 size={18} style={{ color: '#090F15' }} />, value: 1200, suffix: '+', label: 'VAs Placed',           description: 'Skilled virtual professionals deployed to businesses globally since 2022.',  cardBg: '#B3B7BA', textColor: '#090F15', subColor: '#6C6D74' },
    { icon: <TrendingUp size={18} style={{ color: '#F5F4F1' }} />, value: 500, suffix: '+', label: 'Businesses Scaled', description: 'Companies that cut overhead and reclaimed 20+ hours per week.',              cardBg: '#6C6D74', textColor: '#F5F4F1', subColor: '#D3D1CE' },
    { icon: <Clock size={18} style={{ color: '#D3D1CE' }} />, value: 48,   suffix: 'h',  label: 'Average Placement',   description: 'From your brief to a matched VA in your inbox — consistently fast.',        cardBg: '#090F15', textColor: '#D3D1CE', subColor: '#6C6D74' },
  ]

  return (
    <section id="results" className="py-28 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #B3B7BA 0%, #D3D1CE 40%, #F5F4F1 100%)' }}>
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      {/* Top blend */}
      <div className="absolute top-0 left-0 right-0 h-px section-divider" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-apres-ski text-xs font-semibold tracking-[0.2em] uppercase mb-3"
          >
            By the Numbers
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif font-light text-midnight mb-4"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)' }}
          >
            Results that{' '}
            <em className="italic text-gradient-accent">speak for themselves.</em>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-apres-ski text-base max-w-md mx-auto leading-relaxed"
          >
            Not promises — real numbers from real businesses that chose to scale with Vextum.
          </motion.p>
        </div>

        {/* Stats grid — each card is a different palette swatch */}
        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-24">
          {stats.map((s, i) => (
            <StatCard key={s.label} {...s} delay={i * 0.1} started={isInView} />
          ))}
        </div>

        {/* How It Works */}
        <div id="how-it-works">
          <div className="text-center mb-12">
            <motion.p
              initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="text-apres-ski text-xs font-semibold tracking-[0.2em] uppercase mb-3"
            >
              The Process
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif font-light text-midnight"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}
            >
              From brief to{' '}
              <em className="italic text-gradient-accent">delegating in 48 hours.</em>
            </motion.h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.7 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="relative rounded-2xl p-6 overflow-hidden transition-shadow duration-300"
                style={{ background: step.bg, border: '1px solid rgba(9,15,21,0.06)', boxShadow: '0 2px 16px rgba(9,15,21,0.08)' }}
              >
                {/* Big number watermark */}
                <div className="font-serif text-6xl font-light leading-none mb-4 select-none opacity-15"
                  style={{ color: step.text }}>
                  {step.num}
                </div>
                {/* Connector arrow — desktop */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-9 right-0 -mr-3 z-10 text-xs"
                    style={{ color: step.text + '40' }}>→</div>
                )}
                <h3 className="text-sm font-semibold mb-2" style={{ color: step.text }}>{step.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: step.sub }}>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
