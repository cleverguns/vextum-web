'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Star, Globe2, CheckCircle2, Users } from 'lucide-react'
import Link from 'next/link'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] as const },
})

const floatAnim = {
  animate: {
    y: [0, -14, 0],
    transition: { duration: 7, repeat: Infinity, ease: 'easeInOut' as const },
  },
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16"
      style={{ background: 'linear-gradient(160deg, #D3D1CE 0%, #E8E7E4 35%, #F5F4F1 70%, #D3D1CE 100%)' }}
    >
      {/* Subtle grid */}
      <div className="absolute inset-0 grid-bg pointer-events-none opacity-60" aria-hidden />

      {/* Soft radial warmth from top */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 90% 60% at 60% 10%, rgba(255,255,255,0.55) 0%, transparent 70%)' }}
        aria-hidden
      />

      {/* Bottom section blend into next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, #B3B7BA 100%)' }}
        aria-hidden
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

        {/* Left */}
        <div className="flex flex-col gap-7">
          {/* Badge */}
          <motion.div {...fadeUp(0)} className="inline-flex w-fit items-center gap-2 bg-white/60 backdrop-blur-sm border border-midnight/10 px-4 py-2 rounded-full shadow-apple">
            <span className="w-1.5 h-1.5 rounded-full bg-midnight animate-pulse" />
            <span className="text-mountainside text-xs font-medium tracking-[0.12em] uppercase">
              Now Hiring Globally · Join Vextum
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            {...fadeUp(0.1)}
            className="font-serif font-light leading-[1.04] text-midnight"
            style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)' }}
          >
            Scale Your Business
            <br />
            with{' '}
            <span
              className="italic"
              style={{
                background: 'linear-gradient(135deg, #090F15 0%, #262E36 50%, #6C6D74 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Elite Virtual
            </span>
            <br />
            Assistants.
          </motion.h1>

          {/* Sub-copy */}
          <motion.p {...fadeUp(0.2)} className="text-mountainside text-base md:text-lg leading-relaxed max-w-md font-light">
            Vextum bridges world-class businesses with rigorously trained Virtual
            Assistants — empowering aspiring careers and accelerating growth on
            every continent.
          </motion.p>

          {/* CTAs */}
          <motion.div {...fadeUp(0.3)} className="flex flex-col sm:flex-row gap-3 sm:items-center">
            <Link href="#hire"
              className="group inline-flex items-center justify-center gap-2 bg-midnight text-arctic
                text-sm font-semibold px-7 py-3.5 rounded-full
                hover:bg-mountainside transition-all duration-300
                shadow-apple-lg hover:scale-[1.03]">
              Hire a VA Today
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <Link href="#apply"
              className="inline-flex items-center justify-center gap-2 bg-white/60 backdrop-blur-sm text-midnight
                text-sm font-medium px-7 py-3.5 rounded-full border border-midnight/12
                hover:bg-white/80 transition-all duration-300 shadow-apple">
              Apply as a VA
            </Link>
          </motion.div>

          {/* Trust bar */}
          <motion.div {...fadeUp(0.45)} className="flex flex-wrap items-center gap-5 pt-1">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2.5">
                {['A', 'M', 'J', 'R', 'S'].map((l, i) => (
                  <div key={i}
                    className="w-8 h-8 rounded-full border-2 border-arctic flex items-center justify-center text-xs font-semibold text-arctic"
                    style={{ background: i % 2 === 0 ? '#262E36' : '#6C6D74' }}>
                    {l}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex gap-0.5 mb-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} size={10} className="fill-midnight text-midnight" />)}
                </div>
                <p className="text-apres-ski text-xs">500+ Happy Clients</p>
              </div>
            </div>
            <div className="w-px h-7 bg-midnight/12 hidden sm:block" />
            <div className="flex items-center gap-1.5 text-apres-ski text-xs">
              <Globe2 size={13} />
              <span>15+ Countries</span>
            </div>
            <div className="flex items-center gap-1.5 text-apres-ski text-xs">
              <CheckCircle2 size={13} />
              <span>98% Satisfaction</span>
            </div>
          </motion.div>
        </div>

        {/* Right: Dashboard */}
        <div className="hidden lg:flex items-center justify-center">
          <motion.div variants={floatAnim} animate="animate" className="relative w-full max-w-[480px]">
            <motion.div
              initial={{ opacity: 0, x: 50, scale: 0.92 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <DashboardCard />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 select-none z-10"
      >
        <span className="text-mountainside text-[10px] font-medium tracking-[0.2em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-9 bg-gradient-to-b from-mountainside/50 to-transparent"
        />
      </motion.div>
    </section>
  )
}

/* ─── Dashboard mockup ───────────────────────────────── */
function DashboardCard() {
  const tasks = [
    { name: 'Email & Calendar Management',  done: true },
    { name: 'Social Media Scheduling',       done: false },
    { name: 'Lead Generation Research',      done: false },
    { name: 'Invoice & Admin Support',       done: true },
  ]

  return (
    <div className="relative">
      {/* Soft glow behind card */}
      <div className="absolute -inset-4 rounded-3xl opacity-60"
        style={{ background: 'radial-gradient(ellipse at center, rgba(38,46,54,0.12) 0%, transparent 70%)' }} />

      {/* Main card — Slopes-tinted white */}
      <div className="relative rounded-3xl shadow-apple-xl overflow-hidden"
        style={{ background: 'linear-gradient(145deg, rgba(255,255,255,0.95) 0%, rgba(211,209,206,0.70) 100%)', border: '1px solid rgba(9,15,21,0.07)' }}>

        {/* Card header bar */}
        <div className="px-6 pt-5 pb-4 flex items-center justify-between"
          style={{ borderBottom: '1px solid rgba(9,15,21,0.06)' }}>
          <div>
            <p className="text-apres-ski text-[10px] font-semibold tracking-[0.18em] uppercase mb-0.5">VA Command Center</p>
            <h3 className="text-midnight font-serif font-medium text-lg">Active Team Overview</h3>
          </div>
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full" style={{ background: '#FF5F57' }} />
            <div className="w-3 h-3 rounded-full" style={{ background: '#FFBD2E' }} />
            <div className="w-3 h-3 rounded-full" style={{ background: '#28C840' }} />
          </div>
        </div>

        <div className="p-6">
          {/* Stats row — using Slopes and Mountainside surfaces */}
          <div className="grid grid-cols-3 gap-2.5 mb-5">
            {[
              { label: 'Active VAs', value: '128', bg: '#262E36', text: '#D3D1CE' },
              { label: 'Tasks Done', value: '2.4K', bg: '#B3B7BA', text: '#090F15' },
              { label: 'Clients',    value: '89',  bg: '#6C6D74', text: '#F5F4F1' },
            ].map((s) => (
              <div key={s.label} className="rounded-xl p-3 text-center" style={{ background: s.bg }}>
                <p className="font-semibold text-lg leading-none mb-1" style={{ color: s.text }}>{s.value}</p>
                <p className="text-[10px] opacity-70" style={{ color: s.text }}>{s.label}</p>
              </div>
            ))}
          </div>

          {/* Task list */}
          <div className="space-y-2">
            {tasks.map((task, i) => (
              <motion.div
                key={task.name}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 + i * 0.1 }}
                className="flex items-center justify-between rounded-xl px-3.5 py-2.5 gap-3"
                style={{ background: 'rgba(9,15,21,0.04)', border: '1px solid rgba(9,15,21,0.05)' }}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${task.done ? 'bg-mountainside' : 'bg-slopes'}`} />
                  <span className="text-mountainside text-xs truncate">{task.name}</span>
                </div>
                <span className={`text-[10px] px-2.5 py-1 rounded-full font-medium whitespace-nowrap flex-shrink-0 ${
                  task.done
                    ? 'text-arctic'
                    : 'text-midnight border border-midnight/12'
                }`}
                  style={task.done ? { background: '#262E36' } : { background: 'rgba(211,209,206,0.6)' }}>
                  {task.done ? 'Done' : 'Active'}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating card — bottom left */}
      <motion.div
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3 }}
        className="absolute -bottom-10 -left-10 rounded-2xl px-4 py-3 shadow-apple-lg"
        style={{ background: '#262E36', border: '1px solid rgba(211,209,206,0.12)' }}
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: '#B3B7BA' }}>
            <Users size={14} className="text-midnight" />
          </div>
          <div>
            <p className="text-arctic text-xs font-semibold">New Match!</p>
            <p className="text-slopes text-[11px]">Maria S. → TechCorp Inc.</p>
          </div>
        </div>
      </motion.div>

      {/* Floating rating — top right */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, type: 'spring', stiffness: 200 }}
        className="absolute -top-8 -right-8 rounded-2xl px-4 py-3 shadow-apple-lg"
        style={{ background: 'rgba(255,255,255,0.95)', border: '1px solid rgba(9,15,21,0.07)' }}
      >
        <div className="flex items-center gap-1.5 mb-0.5">
          {[...Array(5)].map((_, i) => <Star key={i} size={10} className="fill-midnight text-midnight" />)}
          <span className="text-midnight text-xs font-bold ml-1">5.0</span>
        </div>
        <p className="text-apres-ski text-[11px]">Client Satisfaction</p>
      </motion.div>
    </div>
  )
}
