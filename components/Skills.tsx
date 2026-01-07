'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiChevronDown, HiChevronUp } from 'react-icons/hi'
import { BiData, BiChart, BiBrain } from 'react-icons/bi'

const skillCategories = [
  {
    id: 'programming',
    title: 'Programming & Data Analysis',
    subtitle: 'More than 4 years',
    icon: BiData,
    skills: [
      { name: 'Python', level: 90 },
      { name: 'SQL', level: 85 },
      { name: 'Pandas & NumPy', level: 88 },
      { name: 'Scikit-learn', level: 82 },
    ],
  },
  {
    id: 'ml',
    title: 'Machine Learning & AI',
    subtitle: 'More than 2 years',
    icon: BiBrain,
    skills: [
      { name: 'Logistic Regression', level: 85 },
      { name: 'Random Forest & XGBoost', level: 80 },
      { name: 'SHAP & Fairlearn', level: 75 },
      { name: 'Model Evaluation', level: 85 },
    ],
  },
  {
    id: 'bi',
    title: 'Business Intelligence',
    subtitle: 'More than 3 years',
    icon: BiChart,
    skills: [
      { name: 'Power BI', level: 90 },
      { name: 'DAX', level: 85 },
      { name: 'Excel', level: 88 },
      { name: 'Data Visualization', level: 85 },
    ],
  },
]

export default function Skills() {
  const [openCategory, setOpenCategory] = useState<string>('programming')

  return (
    <section id="skills" className="section bg-white/50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Skills</h2>
          <p className="section-subtitle">My technical level</p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {skillCategories.map((category, categoryIndex) => {
            const Icon = category.icon
            const isOpen = openCategory === category.id

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => setOpenCategory(isOpen ? '' : category.id)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <Icon className="text-2xl text-primary" />
                    <div>
                      <h3 className="font-semibold text-title">{category.title}</h3>
                      <p className="text-sm text-text-light">{category.subtitle}</p>
                    </div>
                  </div>
                  {isOpen ? (
                    <HiChevronUp className="text-xl text-primary" />
                  ) : (
                    <HiChevronDown className="text-xl text-text" />
                  )}
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 space-y-4">
                        {category.skills.map((skill, skillIndex) => (
                          <div key={skill.name}>
                            <div className="flex justify-between mb-2">
                              <span className="text-sm font-medium text-title">{skill.name}</span>
                              <span className="text-sm text-text">{skill.level}%</span>
                            </div>
                            <div className="h-2 bg-primary-light rounded-full overflow-hidden">
                              <motion.div
                                className="h-full bg-primary rounded-full"
                                initial={{ width: 0 }}
                                animate={{ width: `${skill.level}%` }}
                                transition={{ duration: 0.8, delay: skillIndex * 0.1 }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
