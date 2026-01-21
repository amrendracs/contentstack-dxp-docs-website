'use client'

import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState } from 'react'
import { dxpShowcaseContent } from '@/content'
import { getIcon, ArrowRight, CheckCircle, Terminal, Globe, Layers } from '@/lib/icon-mapper'

export default function DXPShowcase() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const content = dxpShowcaseContent
  const [activeTab, setActiveTab] = useState(content.tabs[0])

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-cs-dark-950 via-cs-purple-950/10 to-cs-dark-950" />
        <div className="orb orb-purple w-[600px] h-[600px] -top-40 right-0" />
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
          <p className="text-xl text-cs-dark-300">
            {content.subtitle}
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {content.tabs.map((tab) => {
            const TabIcon = getIcon(tab.icon)
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                  activeTab.id === tab.id
                    ? `bg-${tab.color}-500/20 text-white border border-${tab.color}-500/30`
                    : 'bg-white/5 text-cs-dark-300 hover:bg-white/10 hover:text-white border border-transparent'
                }`}
              >
                <TabIcon className="w-5 h-5" />
                {tab.label}
              </button>
            )
          })}
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid lg:grid-cols-2 gap-12 items-start"
          >
            {/* Left: Info */}
            <div>
              <h3 className="font-display text-3xl md:text-4xl font-bold text-white mb-6">
                {activeTab.title}
              </h3>
              <p className="text-lg text-cs-dark-300 mb-8 leading-relaxed">
                {activeTab.description}
              </p>

              {/* Features List */}
              <ul className="space-y-4 mb-8">
                {activeTab.features.map((feature, index) => (
                  <motion.li
                    key={feature}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-cs-teal-400 mt-0.5 flex-shrink-0" />
                    <span className="text-cs-dark-200">{feature}</span>
                  </motion.li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary flex items-center gap-2 group"
              >
                <span>Learn More</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>

            {/* Right: Code Example */}
            <div className="relative">
              {/* Terminal Header */}
              <div className="bg-cs-dark-900 rounded-t-2xl px-4 py-3 flex items-center gap-3 border border-white/5 border-b-0">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="flex-1 text-center">
                  <span className="text-xs text-cs-dark-400 font-mono">example.{activeTab.code_language}</span>
                </div>
                <Terminal className="w-4 h-4 text-cs-dark-500" />
              </div>

              {/* Code Block */}
              <div className="code-block rounded-b-2xl p-6 overflow-x-auto max-h-[400px] overflow-y-auto">
                <pre className="text-sm leading-relaxed">
                  <code className="text-cs-dark-200">
                    {activeTab.code_example}
                  </code>
                </pre>
              </div>

              {/* Floating decorations */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 w-20 h-20 rounded-2xl bg-gradient-to-br from-cs-purple-500/20 to-cs-coral-500/20 backdrop-blur-sm border border-white/10 flex items-center justify-center"
              >
                <Layers className="w-8 h-8 text-cs-purple-400" />
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-4 -left-4 w-16 h-16 rounded-xl bg-gradient-to-br from-cs-teal-500/20 to-cs-coral-500/20 backdrop-blur-sm border border-white/10 flex items-center justify-center"
              >
                <Globe className="w-6 h-6 text-cs-teal-400" />
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
