'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { siteConfig } from '@/content'
import { getIcon, Menu, X, ChevronDown } from '@/lib/icon-mapper'

export default function Navbar() {
  const content = siteConfig
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-cs-dark-950/80 backdrop-blur-xl border-b border-white/5' 
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <motion.div 
                whileHover={{ rotate: 180 }}
                transition={{ duration: 0.5 }}
                className="w-10 h-10 rounded-xl bg-gradient-to-br from-cs-purple-500 to-cs-coral-500 flex items-center justify-center"
              >
                <span className="text-white font-bold text-xl">C</span>
              </motion.div>
              <span className="font-display font-semibold text-xl text-white">
                {content.logo_text}<span className="text-gradient">{content.logo_highlight}</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {content.navigation.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-cs-dark-200 hover:text-white transition-colors rounded-lg hover:bg-white/5"
                  >
                    {item.label}
                    {item.submenu && (
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${
                        activeDropdown === item.label ? 'rotate-180' : ''
                      }`} />
                    )}
                  </Link>

                  {/* Dropdown Menu */}
                  <AnimatePresence>
                    {item.submenu && activeDropdown === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 pt-4 w-80"
                      >
                        <div className="bg-cs-dark-900/95 backdrop-blur-xl rounded-2xl border border-white/10 p-3 shadow-2xl">
                          {item.submenu.map((subItem) => {
                            const SubIcon = getIcon(subItem.icon)
                            return (
                              <Link
                                key={subItem.label}
                                href={subItem.href}
                                className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors group"
                              >
                                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cs-purple-500/20 to-cs-coral-500/20 flex items-center justify-center group-hover:from-cs-purple-500/30 group-hover:to-cs-coral-500/30 transition-colors">
                                  <SubIcon className="w-5 h-5 text-cs-purple-400" />
                                </div>
                                <div>
                                  <div className="font-medium text-white group-hover:text-cs-purple-300 transition-colors">
                                    {subItem.label}
                                  </div>
                                  <div className="text-sm text-cs-dark-400">
                                    {subItem.description}
                                  </div>
                                </div>
                              </Link>
                            )
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-4">
              <Link 
                href="#login" 
                className="text-sm font-medium text-cs-dark-200 hover:text-white transition-colors"
              >
                {content.cta_buttons.login_text}
              </Link>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary text-sm"
              >
                <span>{content.cta_buttons.primary_cta}</span>
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-white" />
              ) : (
                <Menu className="w-5 h-5 text-white" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-cs-dark-950/95 backdrop-blur-xl border-t border-white/5"
            >
              <div className="px-6 py-8 space-y-4">
                {content.navigation.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="block py-3 text-lg font-medium text-cs-dark-200 hover:text-white transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="pt-6 space-y-4">
                  <button className="w-full btn-secondary text-sm">{content.cta_buttons.login_text}</button>
                  <button className="w-full btn-primary text-sm"><span>{content.cta_buttons.primary_cta}</span></button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  )
}
