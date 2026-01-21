'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { featuresContent } from '@/content'
import { getIcon } from '@/lib/icon-mapper'

export default function Features() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const content = featuresContent

  return (
    <section ref={ref} className="relative py-32 overflow-hidden" id="platform">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="orb orb-purple w-[400px] h-[400px] top-0 right-0" />
        <div className="orb orb-teal w-[300px] h-[300px] bottom-0 left-0" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="inline-block px-4 py-1 rounded-full text-sm font-medium bg-cs-purple-500/10 text-cs-purple-400 border border-cs-purple-500/20 mb-6">
            {content.section_badge}
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            {content.headline.line1}
            <br />
            <span className="text-gradient">{content.headline.line2}</span>
          </h2>
          <p className="text-xl text-cs-dark-300">
            {content.subtitle}
          </p>
        </motion.div>

        {/* Main Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {content.features.map((feature, index) => {
            const FeatureIcon = getIcon(feature.icon)
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="feature-card group cursor-pointer"
              >
                <div className={`w-14 h-14 rounded-2xl ${feature.icon_bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <FeatureIcon className={`w-7 h-7 ${feature.icon_color}`} />
                </div>
                <h3 className="font-display text-xl font-semibold text-white mb-3 group-hover:text-gradient transition-all duration-300">
                  {feature.title}
                </h3>
                <p className="text-cs-dark-400 leading-relaxed">
                  {feature.description}
                </p>
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.color} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-b-2xl`} />
              </motion.div>
            )
          })}
        </div>

        {/* Additional Features */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-glass rounded-3xl p-8 md:p-12"
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {content.additional_features.map((feature, index) => {
              const FeatureIcon = getIcon(feature.icon)
              return (
                <motion.div
                  key={feature.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cs-purple-500/20 to-cs-coral-500/20 flex items-center justify-center flex-shrink-0">
                    <FeatureIcon className="w-5 h-5 text-cs-purple-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">{feature.label}</h4>
                    <p className="text-sm text-cs-dark-400">{feature.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
