'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { pricingContent } from '@/content'
import { getIcon, Check, ArrowRight } from '@/lib/icon-mapper'

export default function PricingSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [isAnnual, setIsAnnual] = useState(true)
  const content = pricingContent

  return (
    <section ref={ref} className="relative py-32 overflow-hidden" id="pricing">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-cs-dark-950 via-cs-purple-950/10 to-cs-dark-950" />
        <div className="orb orb-teal w-[400px] h-[400px] top-0 left-1/4" />
        <div className="orb orb-coral w-[300px] h-[300px] bottom-0 right-1/4" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full text-sm font-medium bg-cs-teal-500/10 text-cs-teal-400 border border-cs-teal-500/20 mb-6">
            {content.section_badge}
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            {content.headline.line1}
            <span className="text-gradient"> {content.headline.line2}</span>
          </h2>
          <p className="text-xl text-cs-dark-300 mb-8">
            {content.subtitle}
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-4 p-1 bg-white/5 rounded-full">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                !isAnnual ? 'bg-cs-purple-500 text-white' : 'text-cs-dark-400 hover:text-white'
              }`}
            >
              {content.billing_toggle.monthly}
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                isAnnual ? 'bg-cs-purple-500 text-white' : 'text-cs-dark-400 hover:text-white'
              }`}
            >
              {content.billing_toggle.annual}
              <span className="ml-2 text-xs text-cs-teal-400">{content.billing_toggle.annual_discount}</span>
            </button>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {content.plans.map((plan, index) => {
            const PlanIcon = getIcon(plan.icon)
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className={`relative group ${plan.highlighted ? 'md:-mt-8 md:mb-8' : ''}`}
              >
                {/* Highlighted Badge */}
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-cs-purple-500 to-cs-coral-500 rounded-full text-sm font-medium text-white z-10">
                    Most Popular
                  </div>
                )}

                <div className={`h-full rounded-3xl p-8 transition-all duration-500 ${
                  plan.highlighted
                    ? 'bg-gradient-to-b from-cs-purple-900/50 to-cs-dark-900/50 border-2 border-cs-purple-500/30'
                    : 'bg-cs-dark-900/50 border border-white/5 hover:border-cs-purple-500/20'
                }`}>
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                    plan.highlighted
                      ? 'bg-gradient-to-br from-cs-purple-500 to-cs-coral-500'
                      : 'bg-white/5'
                  }`}>
                    <PlanIcon className={`w-7 h-7 ${plan.highlighted ? 'text-white' : 'text-cs-purple-400'}`} />
                  </div>

                  {/* Plan Name */}
                  <h3 className="font-display text-2xl font-bold text-white mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-cs-dark-400 mb-6">
                    {plan.description}
                  </p>

                  {/* Price */}
                  <div className="mb-8">
                    <span className="font-display text-4xl font-bold text-white">
                      {isAnnual ? plan.price_annual : plan.price_monthly}
                    </span>
                    <span className="text-cs-dark-400 ml-1">
                      {plan.period}
                    </span>
                  </div>

                  {/* CTA Button */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full py-4 rounded-xl font-semibold mb-8 flex items-center justify-center gap-2 group ${
                      plan.highlighted
                        ? 'btn-primary'
                        : 'bg-white/5 text-white hover:bg-white/10 transition-colors'
                    }`}
                  >
                    <span>{plan.cta}</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </motion.button>

                  {/* Features */}
                  <ul className="space-y-4">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-cs-teal-400 mt-0.5 flex-shrink-0" />
                        <span className="text-cs-dark-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Hover Glow */}
                {plan.highlighted && (
                  <div className="absolute inset-0 rounded-3xl bg-cs-purple-500/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
                )}
              </motion.div>
            )
          })}
        </div>

        {/* Bottom Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center text-cs-dark-400 mt-12"
        >
          {content.footer_note}
        </motion.p>
      </div>
    </section>
  )
}
