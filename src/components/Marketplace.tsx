'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { marketplaceContent } from '@/content'
import { getIcon, ExternalLink, Star, Download, CheckCircle, Database, FileCode } from '@/lib/icon-mapper'

export default function Marketplace() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const content = marketplaceContent

  return (
    <section ref={ref} className="relative py-32 overflow-hidden" id="marketplace">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cs-purple-950/20 to-transparent" />
      <div className="absolute inset-0">
        <div className="orb orb-coral w-[500px] h-[500px] top-1/2 left-0 -translate-x-1/2" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16"
        >
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1 rounded-full text-sm font-medium bg-cs-coral-500/10 text-cs-coral-400 border border-cs-coral-500/20 mb-6">
              {content.section_badge}
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              {content.headline.line1}
              <span className="text-gradient-coral"> {content.headline.line2}</span>
            </h2>
            <p className="text-xl text-cs-dark-300">
              {content.subtitle}
            </p>
          </div>
          <motion.a
            href={content.cta.href}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-primary flex items-center gap-2 whitespace-nowrap"
          >
            <span>{content.cta.text}</span>
            <ExternalLink className="w-5 h-5" />
          </motion.a>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap gap-3 mb-12"
        >
          {content.categories.map((category, index) => (
            <button
              key={category}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                index === 0
                  ? 'bg-cs-coral-500 text-white'
                  : 'bg-white/5 text-cs-dark-300 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Apps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {content.apps.map((app, index) => {
            const AppIcon = getIcon(app.icon)
            return (
              <motion.div
                key={app.name}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.05 }}
                className="group relative bg-cs-dark-900/50 backdrop-blur-sm rounded-2xl border border-white/5 p-6 hover:border-cs-coral-500/30 transition-all duration-500 cursor-pointer"
              >
                {/* Verified Badge */}
                {app.verified && (
                  <div className="absolute top-4 right-4">
                    <CheckCircle className="w-5 h-5 text-cs-teal-400" />
                  </div>
                )}

                {/* App Icon */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${app.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <AppIcon className="w-7 h-7 text-white" />
                </div>

                {/* App Info */}
                <div className="mb-4">
                  <span className="text-xs font-medium text-cs-dark-400 uppercase tracking-wider">
                    {app.category}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white mt-1 group-hover:text-cs-coral-300 transition-colors">
                    {app.name}
                  </h3>
                  <p className="text-sm text-cs-dark-400 mt-2 line-clamp-2">
                    {app.description}
                  </p>
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <span className="text-sm font-medium text-white">{app.rating}</span>
                  </div>
                  <div className="flex items-center gap-1 text-cs-dark-400">
                    <Download className="w-4 h-4" />
                    <span className="text-sm">{app.installs}</span>
                  </div>
                </div>

                {/* Hover Glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cs-coral-500/0 to-cs-purple-500/0 group-hover:from-cs-coral-500/5 group-hover:to-cs-purple-500/5 transition-all duration-500" />
              </motion.div>
            )
          })}
        </div>

        {/* Content Models & Starters */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20 grid md:grid-cols-2 gap-8"
        >
          {/* Content Models */}
          <div className="bg-glass rounded-3xl p-8 group hover:border-cs-purple-500/30 transition-all duration-500">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-cs-purple-500/10 flex items-center justify-center">
                <Database className="w-6 h-6 text-cs-purple-400" />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-white">{content.content_models.title}</h3>
                <p className="text-sm text-cs-dark-400">{content.content_models.subtitle}</p>
              </div>
            </div>
            <p className="text-cs-dark-300 mb-6">
              {content.content_models.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {content.content_models.tags.map((model) => (
                <span key={model} className="px-3 py-1 rounded-full text-xs font-medium bg-cs-purple-500/10 text-cs-purple-300 border border-cs-purple-500/20">
                  {model}
                </span>
              ))}
            </div>
          </div>

          {/* Starters */}
          <div className="bg-glass rounded-3xl p-8 group hover:border-cs-teal-500/30 transition-all duration-500">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-cs-teal-500/10 flex items-center justify-center">
                <FileCode className="w-6 h-6 text-cs-teal-400" />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-white">{content.starters.title}</h3>
                <p className="text-sm text-cs-dark-400">{content.starters.subtitle}</p>
              </div>
            </div>
            <p className="text-cs-dark-300 mb-6">
              {content.starters.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {content.starters.tags.map((stack) => (
                <span key={stack} className="px-3 py-1 rounded-full text-xs font-medium bg-cs-teal-500/10 text-cs-teal-300 border border-cs-teal-500/20">
                  {stack}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
