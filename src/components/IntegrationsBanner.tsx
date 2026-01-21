'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { integrationsContent } from '@/content'

export default function IntegrationsBanner() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const content = integrationsContent

  return (
    <section ref={ref} className="relative py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-cs-dark-950 via-cs-purple-950/20 to-cs-dark-950" />

      <div className="relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 px-6"
        >
          <p className="text-cs-dark-400 text-lg">
            {content.header_text}
          </p>
        </motion.div>

        {/* Marquee */}
        <div className="relative">
          {/* Gradient Masks */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-cs-dark-950 to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-cs-dark-950 to-transparent z-10" />

          {/* First Row */}
          <div className="flex animate-marquee mb-4">
            {[...content.integrations, ...content.integrations].map((integration, index) => (
              <div
                key={`row1-${index}`}
                className="flex items-center gap-3 px-6 py-3 mx-2 bg-white/5 rounded-full border border-white/5 whitespace-nowrap hover:bg-white/10 hover:border-white/10 transition-colors cursor-pointer"
              >
                <span className="text-2xl">{integration.logo}</span>
                <span className="text-cs-dark-300 font-medium">{integration.name}</span>
              </div>
            ))}
          </div>

          {/* Second Row (Reverse) */}
          <div className="flex animate-marquee" style={{ animationDirection: 'reverse', animationDuration: '35s' }}>
            {[...content.integrations.slice().reverse(), ...content.integrations.slice().reverse()].map((integration, index) => (
              <div
                key={`row2-${index}`}
                className="flex items-center gap-3 px-6 py-3 mx-2 bg-white/5 rounded-full border border-white/5 whitespace-nowrap hover:bg-white/10 hover:border-white/10 transition-colors cursor-pointer"
              >
                <span className="text-2xl">{integration.logo}</span>
                <span className="text-cs-dark-300 font-medium">{integration.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12 px-6"
        >
          <p className="text-cs-dark-300">
            <span className="text-gradient font-bold text-2xl">{content.footer_stat.value}</span>
            <span className="ml-2">{content.footer_stat.text}</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
