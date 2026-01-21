'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { footerContent, siteConfig } from '@/content'
import { getIcon, Mail, MapPin } from '@/lib/icon-mapper'

export default function Footer() {
  const content = footerContent
  const site = siteConfig

  return (
    <footer className="relative pt-24 pb-12 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-cs-dark-950" />
      <div className="absolute inset-0 grid-pattern opacity-10" />

      {/* Top Gradient Line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cs-purple-500/50 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-16">
          {/* Brand Column */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cs-purple-500 to-cs-coral-500 flex items-center justify-center">
                <span className="text-white font-bold text-xl">C</span>
              </div>
              <span className="font-display font-semibold text-xl text-white">
                {site.logo_text}<span className="text-gradient">{site.logo_highlight}</span>
              </span>
            </Link>
            <p className="text-cs-dark-400 mb-6 max-w-xs">
              {content.brand.description}
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <a href={`mailto:${content.brand.email}`} className="flex items-center gap-3 text-sm text-cs-dark-400 hover:text-white transition-colors">
                <Mail className="w-4 h-4" />
                {content.brand.email}
              </a>
              <div className="flex items-center gap-3 text-sm text-cs-dark-400">
                <MapPin className="w-4 h-4" />
                {content.brand.location}
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              {content.social_links.map((social) => {
                const SocialIcon = getIcon(social.icon)
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-cs-dark-400 hover:text-white transition-colors"
                    aria-label={social.label}
                  >
                    <SocialIcon className="w-5 h-5" />
                  </motion.a>
                )
              })}
            </div>
          </div>

          {/* Links Columns */}
          {content.link_columns.map((column) => (
            <div key={column.title}>
              <h3 className="font-display font-semibold text-white mb-4">{column.title}</h3>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-cs-dark-400 hover:text-white transition-colors glow-line"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="bg-glass rounded-2xl p-8 mb-16">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h3 className="font-display text-xl font-semibold text-white mb-2">
                {content.newsletter.title}
              </h3>
              <p className="text-cs-dark-400">
                {content.newsletter.subtitle}
              </p>
            </div>
            <div className="flex gap-3">
              <input
                type="email"
                placeholder={content.newsletter.placeholder}
                className="px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-cs-dark-500 focus:outline-none focus:border-cs-purple-500/50 transition-colors w-64"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary"
              >
                <span>{content.newsletter.button_text}</span>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pt-8 border-t border-white/5">
          <p className="text-sm text-cs-dark-500">
            © {new Date().getFullYear()} {content.bottom_bar.copyright}
          </p>
          <div className="flex flex-wrap gap-6">
            {content.bottom_bar.links.map((link) => (
              <Link
                key={link}
                href="#"
                className="text-sm text-cs-dark-500 hover:text-white transition-colors"
              >
                {link}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
