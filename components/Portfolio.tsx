'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import { HiArrowRight } from 'react-icons/hi'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const projects = [
  {
    id: 1,
    title: 'Customer Churn Prediction',
    description: 'Built predictive models (Logistic Regression, Random Forest, XGBoost) achieving 80% accuracy. Applied SHAP for interpretability and Fairlearn for bias mitigation, delivering a responsible AI framework for customer retention.',
    image: '/images/portfolio1.jpg',
    tags: ['Python', 'Machine Learning', 'SHAP', 'Fairlearn'],
    link: 'https://github.com/Anjana-Jayaprakash',
  },
  {
    id: 2,
    title: 'User Engagement Dashboard',
    description: 'Designed interactive Power BI dashboards to track customer usage and retention. Provided actionable insights to product teams, improving engagement strategies by 20%.',
    image: '/images/portfolio2.jpg',
    tags: ['Power BI', 'DAX', 'Data Visualization'],
    link: 'https://github.com/Anjana-Jayaprakash',
  },
]

export default function Portfolio() {
  return (
    <section id="portfolio" className="section">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Portfolio</h2>
          <p className="section-subtitle">Most recent work</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Swiper
            modules={[Navigation, Pagination]}
            navigation
            pagination={{ clickable: true }}
            spaceBetween={30}
            slidesPerView={1}
            className="portfolio-swiper pb-12"
          >
            {projects.map((project) => (
              <SwiperSlide key={project.id}>
                <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="relative h-64 md:h-80">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-6 md:p-8 flex flex-col justify-center">
                      <h3 className="text-xl font-semibold text-title mb-3">
                        {project.title}
                      </h3>
                      <p className="text-text mb-4 leading-relaxed text-sm">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tags.map((tag) => (
                          <span 
                            key={tag} 
                            className="px-3 py-1 bg-primary-light text-primary text-xs rounded-full font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all w-fit"
                      >
                        View on GitHub
                        <HiArrowRight />
                      </a>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  )
}
