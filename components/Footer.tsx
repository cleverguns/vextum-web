'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Twitter, Linkedin, Instagram, Facebook, Mail, MapPin } from 'lucide-react'

const footerLinks = {
  Services: [
    { label: 'Executive Assistance', href: '#' },
    { label: 'Social Media VA', href: '#' },
    { label: 'Customer Support VA', href: '#' },
    { label: 'Research & Data Entry', href: '#' },
    { label: 'Network Admin VA', href: '#' },
  ],
  Company: [
    { label: 'About Vextum', href: '#' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Our Team', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Press Kit', href: '#' },
  ],
  'For VAs': [
    { label: 'Apply Now', href: '#apply' },
    { label: 'Training Program', href: '#' },
    { label: 'VA Resources', href: '#' },
    { label: 'Community', href: '#' },
    { label: 'Referral Program', href: '#' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
  ],
}

const socials = [
  { icon: <Twitter size={15} />, href: '#', label: 'Twitter' },
  { icon: <Linkedin size={15} />, href: '#', label: 'LinkedIn' },
  { icon: <Instagram size={15} />, href: '#', label: 'Instagram' },
  { icon: <Facebook size={15} />, href: '#', label: 'Facebook' },
]

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #090F15 0%, #090F15 85%, #0D1520 100%)', borderTop: '1px solid rgba(211,209,206,0.07)' }}
    >
      {/* Subtle ambient gradient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(38,46,54,0.5) 0%, transparent 70%)' }} />

      {/* Decorative top strip — brand colors as thin lines */}
      <div className="flex h-0.5 w-full">
        <div className="flex-1" style={{ background: '#D3D1CE' }} />
        <div className="flex-1" style={{ background: '#B3B7BA' }} />
        <div className="flex-1" style={{ background: '#6C6D74' }} />
        <div className="flex-1" style={{ background: '#262E36' }} />
        <div className="flex-1" style={{ background: '#090F15' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-5 w-fit">
              <div className="relative w-9 h-9">
                <Image src="/logos/vextum-icon.png" alt="Vextum icon" fill className="object-contain" />
              </div>
              <div className="relative h-6 w-28">
                <Image src="/logos/vextum-wordmark.png" alt="Vextum" fill className="object-contain object-left" />
              </div>
            </Link>

            <p className="text-apres-ski text-sm leading-relaxed mb-6 max-w-xs">
              Vextum connects aspiring Virtual Assistants with world-class clients —
              empowering careers and scaling businesses across 15+ countries.
            </p>

            {/* Contact */}
            <div className="space-y-2.5 mb-7">
              <a href="mailto:hello@vextum.com"
                className="flex items-center gap-2.5 text-apres-ski hover:text-arctic text-sm transition-colors duration-200">
                <Mail size={13} />
                hello@vextum.com
              </a>
              <div className="flex items-center gap-2.5 text-apres-ski text-sm">
                <MapPin size={13} />
                Metro Manila, Philippines · Kuala Lumpur, Malaysia
              </div>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-2">
              {socials.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center
                    text-apres-ski hover:text-arctic transition-all duration-200 hover:-translate-y-0.5"
                  style={{ background: 'rgba(38,46,54,0.60)', border: '1px solid rgba(211,209,206,0.08)' }}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group} className="lg:col-span-1">
              <p className="text-arctic text-xs font-semibold tracking-[0.15em] uppercase mb-4">{group}</p>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href}
                      className="text-apres-ski hover:text-slopes text-sm transition-colors duration-200">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderTop: '1px solid rgba(211,209,206,0.07)' }}>
          <p className="text-apres-ski text-xs">
            © {new Date().getFullYear()} Vextum. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#B3B7BA' }} />
            <p className="text-apres-ski text-xs">
              Built with precision in{' '}
              <span className="text-slopes font-medium">Manila</span>
              {' '}·{' '}
              <span className="text-slopes font-medium">Kuala Lumpur</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
