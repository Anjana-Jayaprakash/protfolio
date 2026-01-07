'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiX, HiCheck, HiArrowRight } from 'react-icons/hi'
import { BiData, BiLineChart, BiBrain } from 'react-icons/bi'

const services = [
  {
    id: 'analysis',
    icon: BiData,
    title: 'Data\nAnalysis',
    features: [
      'Data cleaning and preprocessing',
      'Exploratory data analysis (EDA)',
      'Statistical analysis and insights',
      'Large dataset handling (10k+ rows)',
      'Data validation and quality assurance',
    ],
  },
  {
    id: 'ml',
    icon: BiBrain,
    title: 'Machine\nLearning',
    features: [
      'Predictive model development',
      'Classification & regression models',
      'Model evaluation and optimization',
      'Responsible AI implementation',
      'SHAP & Fairlearn for explainability',
    ],
  },
  {
    id: 'bi',
    icon: BiLineChart,
    title: 'Business\nIntelligence',
    features: [
      'Power BI dashboard development',
      'Interactive data visualizations',
      'Automated reporting pipelines',
      'DAX calculations and measures',
      'Stakeholder reporting and insights',
    ],
  },
]

export default function Services() {
  const [activeModal, setActiveModal] = useState<string | null>(null)

  return (
    <section id="services" className="section bg-white/50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Services</h2>
          <p className="section-subtitle">What I offer</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow text-center"
              >
                <Icon className="text-4xl text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-title whitespace-pre-line mb-4">
                  {service.title}
                </h3>
                <button
                  onClick={() => setActiveModal(service.id)}
                  className="inline-flex items-center gap-2 text-sm text-primary font-medium hover:gap-3 transition-all"
                >
                  View More
                  <HiArrowRight />
                </button>
              </motion.div>
            )
          })}
        </div>

        {/* Modals */}
        <AnimatePresence>
          {activeModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
              onClick={() => setActiveModal(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-2xl p-8 max-w-md w-full relative"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setActiveModal(null)}
                  className="absolute top-4 right-4 text-xl text-text hover:text-primary transition-colors"
                >
                  <HiX />
                </button>

                {services
                  .filter((s) => s.id === activeModal)
                  .map((service) => {
                    const Icon = service.icon
                    return (
                      <div key={service.id}>
                        <Icon className="text-4xl text-primary mb-4" />
                        <h3 className="text-xl font-semibold text-title mb-6 whitespace-pre-line">
                          {service.title}
                        </h3>
                        <ul className="space-y-3">
                          {service.features.map((feature, i) => (
                            <li key={i} className="flex items-start gap-3 text-text">
                              <HiCheck className="text-primary mt-1 flex-shrink-0" />
                              <span className="text-sm">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )
                  })}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
