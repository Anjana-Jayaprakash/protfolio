'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { FaLinkedinIn, FaGithub, FaInstagram } from 'react-icons/fa'
import { HiOutlineArrowNarrowDown } from 'react-icons/hi'
import { BiMouse } from 'react-icons/bi'

const socialLinks = [
  { icon: FaLinkedinIn, href: 'https://www.linkedin.com/in/anjana-jp/', label: 'LinkedIn' },
  { icon: FaGithub, href: 'https://github.com/Anjana-Jayaprakash', label: 'GitHub' },
  { icon: FaInstagram, href: 'https://www.instagram.com/_nabi.llera_/', label: 'Instagram' },
]

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center pt-16">
      <div className="max-w-6xl mx-auto px-6 w-full">
        <div className="grid md:grid-cols-[1fr_auto_1fr] gap-8 items-center">
          {/* Social Links */}
          <motion.div 
            className="hidden md:flex flex-col items-center gap-4"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex flex-col gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a 
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-title hover:text-primary transition-colors text-lg"
                    aria-label={social.label}
                  >
                    <Icon />
                  </a>
                )
              })}
            </div>
          </motion.div>

          {/* Content */}
          <motion.div 
            className="text-center md:text-left order-2 md:order-1"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-title mb-3">
              Hi, I'm <span className="text-primary">Anjana</span>
            </h1>
            <p className="text-lg text-text-light mb-2">Anjana Jayaprakash</p>
            <h2 className="text-lg md:text-xl text-primary font-medium mb-4">
              Data Scientist
            </h2>
            <p className="text-text max-w-md mb-8 leading-relaxed">
              MSc Data Science & Analytics graduate with hands-on experience in machine learning, data analytics, and BI reporting. Transforming data into actionable insights.
            </p>
            
            <a href="#contact" className="btn-primary">
              Contact Me
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </a>
          </motion.div>

          {/* Profile Image */}
          <motion.div 
            className="relative order-1 md:order-2 flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              {/* Blob Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary-dark blob-animation" />
              
              {/* Profile Image */}
              <div className="absolute inset-2 overflow-hidden blob-animation">
                <Image
                  src="/images/perfil.png"
                  alt="Anjana Jayaprakash - Data Scientist"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </motion.div>

          {/* Empty column for layout */}
          <div className="hidden md:block order-3" />
        </div>

        {/* Scroll Down */}
        <motion.div 
          className="flex justify-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <a href="#about" className="flex items-center gap-2 text-title hover:text-primary transition-colors text-sm font-medium">
            <BiMouse className="text-2xl animate-bounce-slow" />
            <span>Scroll down</span>
            <HiOutlineArrowNarrowDown className="animate-bounce" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
