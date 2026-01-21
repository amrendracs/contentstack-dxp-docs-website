'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ctaContent } from '@/content'
import { getIcon, ArrowRight } from '@/lib/icon-mapper'

export default function CTASection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const content = ctaContent

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-cs-purple-950/50 via-cs-dark-950 to-cs-coral-950/50" />
        <div className="orb orb-purple w-[600px] h-[600px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <div className="orb orb-coral w-[400px] h-[400px] top-0 left-0" />
        <div className="orb orb-teal w-[300px] h-[300px] bottom-0 right-0" />
      </div>

      <div className="relative max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8"
          >
            {(() => {
              const BadgeIcon = getIcon(content.badge.icon)
              return <BadgeIcon className="w-4 h-4 text-cs-coral-400" />
            })()}
            <span className="text-sm font-medium text-cs-dark-200">
              {content.badge.text}
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-display text-4xl md:text-6xl lg:text-7xl font-bold mb-8"
          >
            {content.headline.line1}
            <br />
            <span className="text-gradient">{content.headline.line2}</span>
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-xl text-cs-dark-300 max-w-2xl mx-auto mb-12"
          >
            {content.subtitle}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <motion.a
              href={content.primary_cta.href}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary flex items-center gap-2 group text-lg"
            >
              <span>{content.primary_cta.text}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.a>
            <motion.a
              href={content.secondary_cta.href}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-secondary flex items-center gap-2 text-lg"
            >
              <span>{content.secondary_cta.text}</span>
            </motion.a>
          </motion.div>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap justify-center gap-8"
          >
            {content.benefits.map((benefit) => {
              const BenefitIcon = getIcon(benefit.icon)
              return (
                <div key={benefit.text} className="flex items-center gap-2 text-cs-dark-300">
                  <BenefitIcon className="w-5 h-5 text-cs-teal-400" />
                  <span>{benefit.text}</span>
                </div>
              )
            })}
          </motion.div>
        </motion.div>

        {/* Decorative Elements */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute top-10 right-10 w-32 h-32 rounded-3xl border border-white/5 opacity-20"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-10 left-10 w-24 h-24 rounded-2xl border border-white/5 opacity-20"
        />
      </div>
    </section>
  )
}
