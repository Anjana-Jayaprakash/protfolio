'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { HiDownload } from 'react-icons/hi'

const stats = [
  { number: '03+', label: 'Years\nexperience' },
  { number: '02+', label: 'Completed\nprojects' },
  { number: '02', label: 'Companies\nworked' },
]

export default function About() {
  return (
    <section id="about" className="section">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">My introduction</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* About Image */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="relative w-72 h-72 md:w-80 md:h-96 rounded-3xl overflow-hidden shadow-xl">
              <Image
                src="/images/about.png"
                alt="About Anjana"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <p className="text-text leading-relaxed mb-8">
              Data Scientist with MSc in Data Science & Analytics (Distinction)
              and hands-on experience in machine learning model development,
              data analytics, and BI reporting. Skilled in Python, SQL, and
              Power BI with a strong understanding of model lifecycle,
              experimentation, and responsible AI. Based in Hatfield,
              Hertfordshire, UK.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <h3 className="text-2xl font-bold text-title mb-1">
                    {stat.number}
                  </h3>
                  <p className="text-xs text-text whitespace-pre-line">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Download CV Button */}
            <a
              href="/Anjana_J_Datascientist.pdf"
              download
              className="btn-primary"
            >
              Download CV
              <HiDownload className="text-lg" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
