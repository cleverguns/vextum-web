'use client'

import { motion } from 'framer-motion'
import { MapPin, Users, Building2, Clock, Wifi } from 'lucide-react'

/* ─── SEA map: viewBox 0 0 800 500
  Coordinate mapping (equirectangular, focused on SEA):
  Lon: 96°E → 128°E (32° range)  → x = (lon - 96) / 32 * 800
  Lat: -4°N → 22°N  (26° range)  → y = (22 - lat) / 26 * 500

  Key points:
  Manila (121°E, 14.5°N) → x=625, y=144
  KL    (101.7°E, 3.1°N) → x=142, y=364
  Singapore (103.8°E, 1.3°N) → x=195, y=399
  Cebu  (123.9°E, 10.3°N) → x=699, y=226
  Penang (100.3°E, 5.4°N) → x=107, y=317
─────────────────────────────────────────────── */

const locations = [
  { name: 'Metro Manila', sub: 'Philippines HQ', x: 625, y: 144, primary: true,  vas: 340, tz: 'UTC+8' },
  { name: 'Cebu City',    sub: 'Philippines',    x: 699, y: 226, primary: false, vas: 95,  tz: 'UTC+8' },
  { name: 'Davao',        sub: 'Philippines',    x: 688, y: 298, primary: false, vas: 62,  tz: 'UTC+8' },
  { name: 'Kuala Lumpur', sub: 'Malaysia HQ',    x: 142, y: 364, primary: true,  vas: 128, tz: 'UTC+8' },
  { name: 'Penang',       sub: 'Malaysia',       x: 107, y: 317, primary: false, vas: 44,  tz: 'UTC+8' },
  { name: 'Singapore',    sub: 'City-State',     x: 195, y: 399, primary: false, vas: 61,  tz: 'UTC+8' },
]

/* Simplified SEA country paths (approximate) */
const countryPaths = {
  /* Peninsular Malaysia */
  peninsular: 'M 72 290 C 85 280 108 275 120 282 C 135 278 150 270 165 278 C 182 275 198 283 200 295 C 208 305 205 322 198 335 C 192 348 185 360 178 370 C 170 380 160 388 150 390 C 140 395 125 392 115 385 C 102 380 90 370 82 358 C 72 345 65 328 68 312 Z',
  /* Sabah / East Malaysia on Borneo (simplified) */
  sabah: 'M 228 295 C 245 285 275 280 295 288 C 315 282 338 288 345 302 C 355 315 350 332 338 340 C 322 350 300 352 280 346 C 260 355 238 345 228 330 C 218 318 218 308 228 295 Z',
  /* Borneo coastline (very simplified) */
  borneo: 'M 220 340 C 250 360 290 372 320 365 C 355 372 385 365 400 378 C 415 395 408 420 390 430 C 365 442 330 438 305 430 C 278 440 248 432 225 418 C 200 408 188 390 192 372 C 195 358 208 348 220 340 Z',
  /* Luzon, Philippines */
  luzon: 'M 598 52 C 612 42 635 45 648 58 C 665 52 682 62 685 78 C 695 88 692 108 680 120 C 695 128 702 148 692 162 C 680 175 660 178 645 170 C 632 180 610 178 600 165 C 585 158 580 140 588 126 C 575 115 575 98 582 84 C 575 72 580 58 598 52 Z',
  /* Visayas islands (simplified cluster) */
  visayas: 'M 650 185 C 665 180 685 185 690 198 C 700 193 715 200 712 213 C 718 222 712 235 700 238 C 688 245 668 242 658 232 C 645 238 628 230 630 218 C 628 208 637 195 650 185 Z',
  /* Mindanao */
  mindanao: 'M 648 252 C 668 242 695 245 712 258 C 730 252 752 262 755 278 C 762 295 752 318 735 325 C 718 338 692 335 672 325 C 652 332 628 320 622 302 C 614 285 622 268 636 258 Z',
  /* Java / Indonesia top (simplified) */
  java: 'M 160 430 C 200 422 260 418 310 422 C 355 415 410 420 445 430 C 465 440 460 455 440 460 C 400 468 350 465 300 462 C 250 468 195 462 162 455 C 145 448 145 438 160 430 Z',
}

/* ─── Pin component ──────────────────────────────────── */
function Pin({ loc, i }: { loc: typeof locations[0]; i: number }) {
  return (
    <motion.g
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: i * 0.15 + 0.6, type: 'spring', stiffness: 220 }}
    >
      {/* Outer pulse ring 1 */}
      <motion.circle
        cx={loc.x} cy={loc.y}
        r={loc.primary ? 14 : 10}
        fill="none"
        stroke={loc.primary ? '#090F15' : '#6C6D74'}
        strokeWidth="1"
        initial={{ scale: 1, opacity: 0.7 }}
        animate={{ scale: [1, 2.2, 1], opacity: [0.7, 0, 0.7] }}
        transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.3, ease: 'easeOut' }}
      />
      {/* Outer pulse ring 2 */}
      <motion.circle
        cx={loc.x} cy={loc.y}
        r={loc.primary ? 14 : 10}
        fill="none"
        stroke={loc.primary ? '#090F15' : '#6C6D74'}
        strokeWidth="1"
        initial={{ scale: 1, opacity: 0.5 }}
        animate={{ scale: [1, 3.2, 1], opacity: [0.5, 0, 0.5] }}
        transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.3 + 0.8, ease: 'easeOut' }}
      />
      {/* Core dot */}
      <circle
        cx={loc.x} cy={loc.y}
        r={loc.primary ? 6 : 4}
        fill={loc.primary ? '#090F15' : '#6C6D74'}
      />
      <circle
        cx={loc.x} cy={loc.y}
        r={loc.primary ? 3 : 2}
        fill={loc.primary ? '#D3D1CE' : '#B3B7BA'}
      />
    </motion.g>
  )
}

/* ─── Connection lines ───────────────────────────────── */
function ConnectionLine({ x1, y1, x2, y2, delay }: { x1: number, y1: number, x2: number, y2: number, delay: number }) {
  return (
    <motion.line
      x1={x1} y1={y1} x2={x2} y2={y2}
      stroke="rgba(9,15,21,0.15)"
      strokeWidth="1"
      strokeDasharray="5 5"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ delay, duration: 1.2, ease: 'easeInOut' }}
    />
  )
}

/* ─── Map Section ────────────────────────────────────── */
export default function MapSection() {
  const manila    = locations[0]
  const kl        = locations[3]
  const singapore = locations[5]

  return (
    <section
      id="locations"
      className="py-24 relative overflow-hidden dark-section"
    >
      {/* Ambient orbs */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full blur-[120px] pointer-events-none"
        style={{ background: 'rgba(38,46,54,0.6)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full blur-[100px] pointer-events-none"
        style={{ background: 'rgba(108,109,116,0.15)' }} />
      <div className="absolute inset-0"
        style={{ backgroundImage: 'linear-gradient(rgba(211,209,206,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(211,209,206,0.025) 1px, transparent 1px)', backgroundSize: '72px 72px' }} />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-apres-ski text-xs font-semibold tracking-[0.2em] uppercase mb-3"
          >
            Our Footprint
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif font-light text-arctic mb-4"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)' }}
          >
            Rooted in{' '}
            <em className="italic"
              style={{ background: 'linear-gradient(135deg, #D3D1CE, #B3B7BA)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Southeast Asia.
            </em>
            <br />
            <span className="text-slopes font-light not-italic" style={{ fontSize: '0.65em' }}>
              Serving businesses worldwide.
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slopes text-base max-w-lg mx-auto leading-relaxed"
          >
            Our VA hubs are in the Philippines and Malaysia — both in UTC+8 — giving
            your business flexible, timezone-aligned support across Asia-Pacific and beyond.
          </motion.p>
        </div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl overflow-hidden mb-8"
          style={{
            background: 'linear-gradient(145deg, #0D1620 0%, #0A1118 100%)',
            border: '1px solid rgba(211,209,206,0.08)',
            boxShadow: '0 40px 100px rgba(0,0,0,0.5)',
          }}
        >
          <svg
            viewBox="0 0 800 500"
            className="w-full"
            style={{ display: 'block' }}
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern id="seamap-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(211,209,206,0.04)" strokeWidth="0.5" />
              </pattern>
              <radialGradient id="sea-glow" cx="50%" cy="50%" r="60%">
                <stop offset="0%" stopColor="#1a2535" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#090F15" stopOpacity="0" />
              </radialGradient>
              {/* Glow filter for pins */}
              <filter id="pin-glow">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Ocean */}
            <rect width="800" height="500" fill="#090F15" />
            <rect width="800" height="500" fill="url(#seamap-grid)" />
            <ellipse cx="400" cy="250" rx="380" ry="240" fill="url(#sea-glow)" />

            {/* Latitude reference lines */}
            {[5, 10, 15, 20].map((lat) => {
              const y = (22 - lat) / 26 * 500
              return (
                <g key={lat}>
                  <line x1="0" y1={y} x2="800" y2={y} stroke="rgba(211,209,206,0.05)" strokeWidth="0.6" strokeDasharray="4 8" />
                  <text x="8" y={y - 4} fill="rgba(211,209,206,0.18)" fontSize="9" fontFamily="Inter, sans-serif">{lat}°N</text>
                </g>
              )
            })}

            {/* Longitude reference lines */}
            {[100, 105, 110, 115, 120, 125].map((lon) => {
              const x = (lon - 96) / 32 * 800
              return (
                <g key={lon}>
                  <line x1={x} y1="0" x2={x} y2="500" stroke="rgba(211,209,206,0.05)" strokeWidth="0.6" strokeDasharray="4 8" />
                  <text x={x + 4} y="14" fill="rgba(211,209,206,0.18)" fontSize="9" fontFamily="Inter, sans-serif">{lon}°E</text>
                </g>
              )
            })}

            {/* Country fills */}
            {Object.values(countryPaths).map((d, i) => (
              <path key={i} d={d}
                fill="rgba(38,46,54,0.75)"
                stroke="rgba(179,183,186,0.18)"
                strokeWidth="0.8"
              />
            ))}

            {/* Hover/highlight fills for PH and MY */}
            {/* Philippines highlight */}
            <path d={countryPaths.luzon} fill="rgba(211,209,206,0.08)" />
            <path d={countryPaths.visayas} fill="rgba(211,209,206,0.08)" />
            <path d={countryPaths.mindanao} fill="rgba(211,209,206,0.08)" />
            {/* Malaysia highlight */}
            <path d={countryPaths.peninsular} fill="rgba(211,209,206,0.08)" />
            <path d={countryPaths.sabah} fill="rgba(211,209,206,0.08)" />

            {/* Connection lines */}
            <ConnectionLine x1={manila.x} y1={manila.y} x2={kl.x} y2={kl.y} delay={1.2} />
            <ConnectionLine x1={kl.x} y1={kl.y} x2={singapore.x} y2={singapore.y} delay={1.6} />
            <ConnectionLine x1={singapore.x} y1={singapore.y} x2={manila.x} y2={manila.y} delay={2.0} />

            {/* Location pins */}
            {locations.map((loc, i) => (
              <Pin key={loc.name} loc={loc} i={i} />
            ))}

            {/* City labels */}
            {locations.map((loc) => (
              <motion.text
                key={`label-${loc.name}`}
                x={loc.x + (loc.primary ? 12 : 9)}
                y={loc.y + 4}
                fill={loc.primary ? '#D3D1CE' : '#6C6D74'}
                fontSize={loc.primary ? '11' : '9'}
                fontFamily="Inter, sans-serif"
                fontWeight={loc.primary ? '600' : '400'}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4 }}
              >
                {loc.name}
              </motion.text>
            ))}

            {/* Country labels */}
            <motion.text x="640" y="100" fill="rgba(179,183,186,0.35)" fontSize="13"
              fontFamily="Inter, sans-serif" fontWeight="500" letterSpacing="2"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
              PHILIPPINES
            </motion.text>
            <motion.text x="85" y="420" fill="rgba(179,183,186,0.35)" fontSize="13"
              fontFamily="Inter, sans-serif" fontWeight="500" letterSpacing="2"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
              MALAYSIA
            </motion.text>
          </svg>

          {/* Legend */}
          <div className="absolute bottom-4 left-4 rounded-xl px-4 py-3"
            style={{ background: 'rgba(9,15,21,0.80)', backdropFilter: 'blur(12px)', border: '1px solid rgba(211,209,206,0.08)' }}>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-midnight border border-arctic/40" />
                <span className="text-slopes">Primary Hub</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ background: '#6C6D74' }} />
                <span className="text-apres-ski">City Office</span>
              </div>
            </div>
          </div>

          {/* Total count badge */}
          <div className="absolute bottom-4 right-4 rounded-xl px-4 py-3 text-right"
            style={{ background: 'rgba(9,15,21,0.80)', backdropFilter: 'blur(12px)', border: '1px solid rgba(211,209,206,0.08)' }}>
            <p className="text-arctic text-sm font-semibold">730+</p>
            <p className="text-apres-ski text-xs">Active VAs</p>
          </div>
        </motion.div>

        {/* Country spotlight cards */}
        <div className="grid md:grid-cols-2 gap-5 mb-5">
          {/* Philippines */}
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl p-8 relative overflow-hidden"
            style={{ background: 'linear-gradient(145deg, #262E36 0%, #090F15 100%)', border: '1px solid rgba(211,209,206,0.08)' }}
          >
            <div className="absolute top-0 right-0 w-48 h-48 rounded-full blur-[60px] pointer-events-none"
              style={{ background: 'rgba(179,183,186,0.06)' }} />
            <div className="flex items-start justify-between mb-6">
              <div>
                <p className="text-apres-ski text-xs font-semibold tracking-[0.15em] uppercase mb-1.5">🇵🇭 Philippines</p>
                <h3 className="text-arctic font-serif font-light text-2xl">Primary VA Hub</h3>
                <p className="text-slopes text-sm mt-1">Metro Manila · Cebu · Davao</p>
              </div>
              <div className="rounded-2xl px-3 py-1.5 text-xs font-semibold text-arctic"
                style={{ background: 'rgba(211,209,206,0.10)', border: '1px solid rgba(211,209,206,0.15)' }}>
                UTC+8
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: <Users size={13} />, val: '497+', label: 'Active VAs' },
                { icon: <Clock size={13} />, val: '24/7', label: 'Availability' },
                { icon: <Building2 size={13} />, val: '3', label: 'City Hubs' },
                { icon: <Wifi size={13} />, val: '100%', label: 'Remote Ready' },
              ].map((item) => (
                <div key={item.label} className="rounded-xl p-3"
                  style={{ background: 'rgba(211,209,206,0.05)', border: '1px solid rgba(211,209,206,0.06)' }}>
                  <div className="flex items-center gap-1.5 text-apres-ski mb-1">{item.icon}<span className="text-[10px] uppercase tracking-wide">{item.label}</span></div>
                  <p className="text-arctic font-semibold text-lg">{item.val}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Malaysia */}
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="rounded-3xl p-8 relative overflow-hidden"
            style={{ background: 'linear-gradient(145deg, #1a2230 0%, #0D1520 100%)', border: '1px solid rgba(179,183,186,0.10)' }}
          >
            <div className="absolute top-0 right-0 w-48 h-48 rounded-full blur-[60px] pointer-events-none"
              style={{ background: 'rgba(108,109,116,0.08)' }} />
            <div className="flex items-start justify-between mb-6">
              <div>
                <p className="text-apres-ski text-xs font-semibold tracking-[0.15em] uppercase mb-1.5">🇲🇾 Malaysia</p>
                <h3 className="text-arctic font-serif font-light text-2xl">Regional Hub</h3>
                <p className="text-slopes text-sm mt-1">Kuala Lumpur · Penang · Johor</p>
              </div>
              <div className="rounded-2xl px-3 py-1.5 text-xs font-semibold text-arctic"
                style={{ background: 'rgba(179,183,186,0.08)', border: '1px solid rgba(179,183,186,0.12)' }}>
                UTC+8
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: <Users size={13} />, val: '172+', label: 'Active VAs' },
                { icon: <Clock size={13} />, val: '24/7', label: 'Availability' },
                { icon: <Building2 size={13} />, val: '3', label: 'City Hubs' },
                { icon: <Wifi size={13} />, val: '100%', label: 'Remote Ready' },
              ].map((item) => (
                <div key={item.label} className="rounded-xl p-3"
                  style={{ background: 'rgba(179,183,186,0.04)', border: '1px solid rgba(179,183,186,0.06)' }}>
                  <div className="flex items-center gap-1.5 text-apres-ski mb-1">{item.icon}<span className="text-[10px] uppercase tracking-wide">{item.label}</span></div>
                  <p className="text-arctic font-semibold text-lg">{item.val}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Singapore note */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="rounded-2xl px-6 py-4 flex items-center gap-4"
          style={{ background: 'rgba(38,46,54,0.50)', border: '1px solid rgba(211,209,206,0.07)' }}
        >
          <MapPin size={16} className="text-apres-ski flex-shrink-0" />
          <p className="text-slopes text-sm">
            <span className="text-arctic font-medium">Singapore</span> — client delivery hub and regional operations base, serving APAC markets. 61+ VAs.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
