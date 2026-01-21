'use client'

import { motion } from 'framer-motion'
import { heroContent } from '@/content'
import { getIcon, ArrowRight, Play } from '@/lib/icon-mapper'

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

export default function Hero() {
  const content = heroContent

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Grid Pattern */}
        <div className="absolute inset-0 grid-pattern opacity-40" />
        
        {/* Gradient Orbs */}
        <div className="orb orb-purple w-[600px] h-[600px] -top-40 -left-40" />
        <div className="orb orb-coral w-[500px] h-[500px] top-1/2 right-0 translate-x-1/2" />
        <div className="orb orb-teal w-[400px] h-[400px] bottom-0 left-1/4" />
        
        {/* Floating Shapes */}
        <motion.div
          animate={{ 
            y: [0, -30, 0],
            rotate: [0, 5, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-40 right-20 w-24 h-24 rounded-2xl bg-gradient-to-br from-cs-purple-500/20 to-cs-coral-500/20 backdrop-blur-sm border border-white/10"
        />
        <motion.div
          animate={{ 
            y: [0, 20, 0],
            rotate: [0, -5, 0],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-40 left-20 w-16 h-16 rounded-full bg-gradient-to-br from-cs-teal-500/20 to-cs-purple-500/20 backdrop-blur-sm border border-white/10"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-20">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="max-w-4xl mx-auto text-center"
        >
          {/* Badge */}
          <motion.div
            variants={fadeInUp}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8"
          >
            {(() => {
              const BadgeIcon = getIcon(content.badge.icon)
              return <BadgeIcon className="w-4 h-4 text-cs-coral-400" />
            })()}
            <span className="text-sm font-medium text-cs-dark-200">
              {content.badge.text}
            </span>
            <ArrowRight className="w-4 h-4 text-cs-dark-400" />
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            variants={fadeInUp}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] tracking-tight mb-8"
          >
            {content.headline.line1}
            <br />
            <span className="text-gradient">{content.headline.line2}</span>
            <br />
            {content.headline.line3}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeInUp}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-cs-dark-300 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            {content.subtitle}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeInUp}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <motion.a
              href={content.primary_cta.href}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary flex items-center gap-2 group"
            >
              <span>{content.primary_cta.text}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.a>
            <motion.a
              href={content.secondary_cta.href}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-secondary flex items-center gap-2"
            >
              <Play className="w-5 h-5" />
              <span>{content.secondary_cta.text}</span>
            </motion.a>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={fadeInUp}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-8 md:gap-16 mb-20"
          >
            {content.stats.map((stat) => {
              const StatIcon = getIcon(stat.icon)
              return (
                <div key={stat.label} className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cs-purple-500/20 to-cs-coral-500/20 flex items-center justify-center">
                    <StatIcon className="w-6 h-6 text-cs-purple-400" />
                  </div>
                  <div className="text-left">
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-sm text-cs-dark-400">{stat.label}</div>
                  </div>
                </div>
              )
            })}
          </motion.div>

          {/* Trusted By */}
          <motion.div
            variants={fadeInUp}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <p className="text-sm text-cs-dark-500 uppercase tracking-wider mb-8">
              {content.trusted_by.label}
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-50">
              {content.trusted_by.brands.map((brand) => (
                <div key={brand} className="text-xl font-display font-semibold text-cs-dark-300">
                  {brand}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cs-dark-950 to-transparent" />
    </section>
  )
}
