'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'
import { HiStar } from 'react-icons/hi'

import 'swiper/css'
import 'swiper/css/pagination'

const testimonials = [
  {
    id: 1,
    name: 'Raul Harris',
    title: 'Client',
    image: '/images/testimonial1.jpg',
    text: 'I get a good impression, I carry out my project with all the possible quality and attention and support 24 hours a day.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Sara Smith',
    title: 'Client',
    image: '/images/testimonial2.jpg',
    text: 'A really good job, all the aspects were followed step by step and through daily communication we reached the best result.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Mark Johnson',
    title: 'Client',
    image: '/images/testimonial3.jpg',
    text: 'Excellent work! Very professional and the final product exceeded my expectations. Highly recommended.',
    rating: 5,
  },
]

export default function Testimonial() {
  return (
    <section className="section bg-white/50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Testimonial</h2>
          <p className="section-subtitle">My clients say</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <Swiper
            modules={[Pagination]}
            pagination={{ clickable: true }}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
            }}
            className="testimonial-swiper pb-12"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <div className="bg-white rounded-2xl p-6 shadow-sm h-full">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-semibold text-title">{testimonial.name}</h4>
                      <p className="text-sm text-text-light">{testimonial.title}</p>
                    </div>
                  </div>

                  <div className="flex gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <HiStar key={i} className="text-yellow-400" />
                    ))}
                  </div>

                  <p className="text-text text-sm leading-relaxed">
                    {testimonial.text}
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  )
}

