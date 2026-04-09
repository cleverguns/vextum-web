'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/* ─── Tool data ──────────────────────────────────────── */
const tools = [
  // Business
  { name: 'Notion',           abbr: 'N',  color: '#090F15', bg: '#F5F4F1',  cat: 'Business' },
  { name: 'Asana',            abbr: 'AS', color: '#fff',    bg: '#F06A6A',  cat: 'Business' },
  { name: 'Airtable',         abbr: 'AT', color: '#fff',    bg: '#2D7FF9',  cat: 'Business' },
  { name: 'ClickUp',          abbr: 'CU', color: '#fff',    bg: '#7B68EE',  cat: 'Business' },
  { name: 'Monday.com',       abbr: 'MN', color: '#fff',    bg: '#F62B54',  cat: 'Business' },
  { name: 'HubSpot',          abbr: 'HS', color: '#fff',    bg: '#FF7A59',  cat: 'Business' },
  { name: 'Google Workspace', abbr: 'GW', color: '#fff',    bg: '#4285F4',  cat: 'Business' },
  { name: 'Trello',           abbr: 'TR', color: '#fff',    bg: '#0052CC',  cat: 'Business' },
  { name: 'Zapier',           abbr: 'ZP', color: '#fff',    bg: '#FF4A00',  cat: 'Business' },
  { name: 'Calendly',         abbr: 'CL', color: '#fff',    bg: '#006BFF',  cat: 'Business' },
  // Communication
  { name: 'Slack',            abbr: 'SL', color: '#fff',    bg: '#E01E5A',  cat: 'Comms' },
  { name: 'Zoom',             abbr: 'ZM', color: '#fff',    bg: '#2D8CFF',  cat: 'Comms' },
  { name: 'Loom',             abbr: 'LM', color: '#fff',    bg: '#625DF5',  cat: 'Comms' },
  { name: 'Teams',            abbr: 'MT', color: '#fff',    bg: '#6264A7',  cat: 'Comms' },
  { name: 'Intercom',         abbr: 'IC', color: '#fff',    bg: '#1F8DED',  cat: 'Comms' },
  { name: 'Freshdesk',        abbr: 'FD', color: '#fff',    bg: '#25C16F',  cat: 'Comms' },
  // Network & Security
  { name: 'MikroTik',         abbr: 'MK', color: '#fff',    bg: '#CC0000',  cat: 'Network' },
  { name: 'Cisco',            abbr: 'CI', color: '#fff',    bg: '#1BA0D7',  cat: 'Network' },
  { name: 'Wazuh',            abbr: 'WZ', color: '#fff',    bg: '#3FCEF5',  cat: 'Network' },
  { name: 'Fortinet',         abbr: 'FT', color: '#fff',    bg: '#EE3124',  cat: 'Network' },
  { name: 'pfSense',          abbr: 'PF', color: '#fff',    bg: '#262E36',  cat: 'Network' },
  { name: 'Zabbix',           abbr: 'ZB', color: '#fff',    bg: '#D40000',  cat: 'Network' },
  { name: 'Palo Alto',        abbr: 'PA', color: '#fff',    bg: '#F04E23',  cat: 'Network' },
  { name: 'Wireshark',        abbr: 'WS', color: '#fff',    bg: '#1679A7',  cat: 'Network' },
  { name: 'SolarWinds',       abbr: 'SW', color: '#fff',    bg: '#FF8800',  cat: 'Network' },
  { name: 'Nagios',           abbr: 'NG', color: '#fff',    bg: '#1A1A1A',  cat: 'Network' },
  // Creative
  { name: 'Canva',            abbr: 'CV', color: '#fff',    bg: '#00C4CC',  cat: 'Creative' },
  { name: 'Figma',            abbr: 'FG', color: '#fff',    bg: '#F24E1E',  cat: 'Creative' },
  { name: 'CapCut',           abbr: 'CC', color: '#fff',    bg: '#090F15',  cat: 'Creative' },
  { name: 'Adobe Suite',      abbr: 'AD', color: '#fff',    bg: '#FF0000',  cat: 'Creative' },
  { name: 'DaVinci',          abbr: 'DV', color: '#fff',    bg: '#333',     cat: 'Creative' },
]

const CATEGORIES = ['All', 'Business', 'Comms', 'Network', 'Creative']

const catLabels: Record<string, string> = {
  All: 'All Tools',
  Business: 'Business & Productivity',
  Comms: 'Communication & Support',
  Network: 'Network & Security',
  Creative: 'Creative & Design',
}

/* ─── Tool Card ──────────────────────────────────────── */
function ToolCard({ tool }: { tool: typeof tools[0] }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.85, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.85, y: -8 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      whileHover={{ y: -5, scale: 1.04 }}
      className="flex items-center gap-3 px-4 py-3 rounded-2xl cursor-default shadow-apple hover:shadow-apple-lg transition-shadow duration-300"
      style={{ background: 'rgba(255,255,255,0.80)', border: '1px solid rgba(9,15,21,0.07)' }}
    >
      {/* Icon */}
      <div
        className="w-8 h-8 rounded-xl flex items-center justify-center text-[11px] font-bold flex-shrink-0"
        style={{ background: tool.bg, color: tool.color }}
      >
        {tool.abbr}
      </div>
      <span className="text-mountainside text-sm font-medium whitespace-nowrap">{tool.name}</span>
    </motion.div>
  )
}

/* ─── TechMarquee ────────────────────────────────────── */
export default function TechMarquee() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? tools : tools.filter((t) => t.cat === active)

  return (
    <section
      id="services"
      className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #B3B7BA 0%, #D3D1CE 50%, #B3B7BA 100%)' }}
    >
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-mountainside text-xs font-semibold tracking-[0.2em] uppercase mb-3"
          >
            Tools We Master
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif font-light text-midnight mb-3"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)' }}
          >
            Your VA is already fluent{' '}
            <br className="hidden sm:block" />
            <em className="italic">in your tech stack.</em>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-apres-ski text-base max-w-md mx-auto"
          >
            From everyday business apps to enterprise networking — our VAs show up ready.
          </motion.p>
        </div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ delay: 0.25 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`text-xs font-semibold px-4 py-2 rounded-full transition-all duration-250 ${
                active === cat
                  ? 'bg-midnight text-arctic shadow-apple-lg scale-[1.04]'
                  : 'bg-white/60 text-mountainside border border-midnight/10 hover:bg-white/80 hover:border-midnight/18'
              }`}
            >
              {catLabels[cat]}
            </button>
          ))}
        </motion.div>

        {/* Active category label */}
        <AnimatePresence mode="wait">
          <motion.p
            key={active}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="text-center text-apres-ski text-xs font-medium tracking-widest uppercase mb-8"
          >
            {active === 'All'
              ? `${tools.length} tools across all categories`
              : `${filtered.length} tools — ${catLabels[active]}`
            }
          </motion.p>
        </AnimatePresence>

        {/* Grid */}
        <motion.div
          layout
          className="flex flex-wrap justify-center gap-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((tool) => (
              <ToolCard key={tool.name} tool={tool} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center text-apres-ski text-xs mt-10"
        >
          + many more on request · Onboarded to your stack within 24 hours
        </motion.p>
      </div>
    </section>
  )
}
