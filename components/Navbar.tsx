'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Services',     href: '#services' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Locations',    href: '#locations' },
  { label: 'Results',      href: '#results' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass shadow-apple py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-9 h-9">
            <Image
              src="/logos/vextum-icon.png"
              alt="Vextum"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div className="relative h-6 w-28 hidden sm:block">
            <Image
              src="/logos/vextum-wordmark.png"
              alt="Vextum"
              fill
              className="object-contain object-left"
              priority
            />
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="relative text-apres-ski hover:text-midnight text-sm font-medium tracking-wide transition-colors duration-200 group"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-midnight/40 group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
        </nav>

        {/* CTAs */}
        <div className="hidden md:flex items-center gap-2">
          <Link
            href="#apply"
            className="text-sm font-medium text-mountainside hover:text-midnight transition-colors duration-200 px-4 py-2 rounded-full hover:bg-midnight/04"
          >
            Apply as VA
          </Link>
          <Link
            href="#hire"
            className="text-sm font-semibold bg-midnight text-arctic px-5 py-2.5 rounded-full
              hover:bg-mountainside transition-all duration-300
              shadow-apple hover:shadow-apple-lg hover:scale-[1.03]"
          >
            Hire a VA
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
          className="md:hidden text-midnight p-1.5 rounded-xl hover:bg-midnight/06 transition-colors"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden glass border-t border-midnight/07"
          >
            <div className="px-6 py-6 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block text-mountainside hover:text-midnight text-sm font-medium py-3 border-b border-midnight/05"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <div className="flex flex-col gap-3 pt-5">
                <Link href="#apply" onClick={() => setMobileOpen(false)}
                  className="text-sm font-medium text-midnight text-center py-3 border border-midnight/15 rounded-full hover:bg-midnight/04 transition-colors">
                  Apply as VA
                </Link>
                <Link href="#hire" onClick={() => setMobileOpen(false)}
                  className="text-sm font-semibold bg-midnight text-arctic text-center py-3 rounded-full hover:bg-mountainside transition-colors">
                  Hire a VA
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
