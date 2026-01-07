'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { HiOutlineAcademicCap, HiOutlineBriefcase } from 'react-icons/hi'
import { BiCalendar } from 'react-icons/bi'

const qualifications = {
  education: [
    {
      title: 'MSc Data Science & Analytics',
      place: 'University of Hertfordshire, UK',
      date: '2023 - 2025',
      detail: 'Distinction (75.5%)',
    },
    {
      title: 'Bachelor of Technology',
      place: 'Kerala Technological University',
      date: 'Jul 2017 - Jun 2021',
      detail: '72.58%',
    },
    {
      title: 'Plus Two',
      place: 'State Board of Kerala',
      date: 'Jul 2014 - Apr 2016',
      detail: '88.58%',
    },
    {
      title: 'SSLC',
      place: 'State Board of Kerala',
      date: 'Jun 2013 - Apr 2014',
      detail: '97%',
    },
  ],
  work: [
    {
      title: 'Data Analyst Intern',
      place: 'Techgentsia Software Technologies',
      date: '09/2024 - 05/2025',
    },
    {
      title: 'Junior Data Engineer',
      place: 'LTI Mindtree, India',
      date: '08/2021 - 08/2023',
    },
  ],
}

export default function Qualification() {
  const [activeTab, setActiveTab] = useState<'education' | 'work'>('education')

  return (
    <section className="section">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Qualification</h2>
          <p className="section-subtitle">My personal journey</p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center gap-8 mb-12">
          <button
            onClick={() => setActiveTab('education')}
            className={`flex items-center gap-2 text-lg font-medium transition-colors ${
              activeTab === 'education' ? 'text-primary' : 'text-text hover:text-primary'
            }`}
          >
            <HiOutlineAcademicCap className="text-xl" />
            Education
          </button>
          <button
            onClick={() => setActiveTab('work')}
            className={`flex items-center gap-2 text-lg font-medium transition-colors ${
              activeTab === 'work' ? 'text-primary' : 'text-text hover:text-primary'
            }`}
          >
            <HiOutlineBriefcase className="text-xl" />
            Work
          </button>
        </div>

        {/* Timeline */}
        <div className="max-w-2xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-primary-light" />

            {qualifications[activeTab].map((item, index) => (
              <motion.div
                key={`${activeTab}-${index}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative grid grid-cols-[1fr_auto_1fr] gap-4 mb-8"
              >
                {/* Left Content (for even) */}
                {index % 2 === 0 ? (
                  <div className="text-right pr-4">
                    <h3 className="font-semibold text-title">{item.title}</h3>
                    <p className="text-sm text-text mb-1">{item.place}</p>
                    {'detail' in item && (
                      <p className="text-xs text-primary font-medium mb-1">{item.detail}</p>
                    )}
                    <span className="inline-flex items-center gap-1 text-xs text-text-light">
                      <BiCalendar />
                      {item.date}
                    </span>
                  </div>
                ) : (
                  <div />
                )}

                {/* Timeline Dot */}
                <div className="relative flex justify-center">
                  <div className="w-3 h-3 bg-primary rounded-full z-10" />
                </div>

                {/* Right Content (for odd) */}
                {index % 2 !== 0 ? (
                  <div className="pl-4">
                    <h3 className="font-semibold text-title">{item.title}</h3>
                    <p className="text-sm text-text mb-1">{item.place}</p>
                    {'detail' in item && (
                      <p className="text-xs text-primary font-medium mb-1">{item.detail}</p>
                    )}
                    <span className="inline-flex items-center gap-1 text-xs text-text-light">
                      <BiCalendar />
                      {item.date}
                    </span>
                  </div>
                ) : (
                  <div />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
