'use client'

import Link from 'next/link'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaGithub } from 'react-icons/fa'

const footerLinks = [
  { name: 'Services', href: '#services' },
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'Contact', href: '#contact' },
]

const socialLinks = [
  { icon: FaLinkedinIn, href: 'https://www.linkedin.com/in/anjana-jp/', label: 'LinkedIn' },
  { icon: FaGithub, href: 'https://github.com/Anjana-Jayaprakash', label: 'GitHub' },
  { icon: FaInstagram, href: 'https://www.instagram.com/_nabi.llera_/', label: 'Instagram' },
  { icon: FaFacebookF, href: 'https://www.facebook.com/Katturumb33', label: 'Facebook' },
]

export default function Footer() {
  return (
    <footer className="bg-primary pt-12 pb-6">
      <div className="max-w-6xl mx-auto px-6">
        {/* Top Section */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold text-white mb-2">Anjana Jayaprakash</h2>
          <p className="text-white/70 text-sm">Data Scientist</p>
        </div>

        {/* Navigation Links */}
        <nav className="flex justify-center gap-8 mb-8">
          {footerLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-white/80 hover:text-white transition-colors text-sm"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Social Links */}
        <div className="flex justify-center gap-4 mb-8">
          {socialLinks.map((social) => {
            const Icon = social.icon
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-primary transition-all"
                aria-label={social.label}
              >
                <Icon className="text-sm" />
              </a>
            )
          })}
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-6 text-center">
          <p className="text-white/60 text-sm">
            © {new Date().getFullYear()} Anjana Jayaprakash. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
