'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { HiOutlineMail } from 'react-icons/hi'

export default function Project() {
  return (
    <section className="section">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-primary-dark p-8 md:p-12"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl" />
          </div>

          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
                Looking for a Data Scientist?
              </h2>
              <p className="text-white/80 mb-6">
                I'm available for Data Scientist roles in the UK. Let's discuss how I can help transform your data into actionable insights.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-white text-primary px-6 py-3 rounded-lg font-medium hover:shadow-lg transition-all"
              >
                Contact Me
                <HiOutlineMail className="text-lg" />
              </a>
            </div>

            <div className="hidden md:flex justify-end">
              <div className="relative w-80 h-52">
                {/* <Image
                  src="/images/project.png"
                  alt="Data Science Project"
                  fill
                  className="object-contain"
                /> */}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
