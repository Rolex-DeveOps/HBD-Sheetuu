'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { config } from '@/lib/config'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'

export function JourneyGallery() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3, delayChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.8 } },
  }

  const goToPrevious = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? config.gallery.photos.length - 1 : prev - 1
    )
  }

  const goToNext = () => {
    setCurrentIndex((prev) =>
      prev === config.gallery.photos.length - 1 ? 0 : prev + 1
    )
  }

  const currentPhoto = config.gallery.photos[currentIndex]

  return (
    <motion.section
      className="min-h-screen w-full py-20 px-6 flex items-center justify-center relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #fef8f3 0%, #f5f1e8 100%)',
      }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      <motion.div
        className="absolute w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, #800020, transparent)',
          top: '-10%',
          left: '-10%',
          filter: 'blur(50px)',
          opacity: 0.3,
        }}
        animate={{ y: [0, 50, 0] }}
        transition={{ duration: 18, repeat: Infinity }}
      />

      <motion.div
        className="absolute w-80 h-80 rounded-full"
        style={{
          background: 'radial-gradient(circle, #d4af37, transparent)',
          bottom: '-10%',
          right: '-5%',
          filter: 'blur(50px)',
          opacity: 0.3,
        }}
        animate={{ y: [0, -50, 0] }}
        transition={{ duration: 20, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-5xl mx-auto w-full">
        <motion.h2
          className="text-5xl md:text-6xl font-bold text-center mb-4"
          style={{ color: '#800020' }}
          variants={itemVariants}
        >
          {config.gallery.title}
        </motion.h2>

        <motion.div
          className="h-1 w-32 mx-auto mb-12 rounded-full"
          style={{
            background: 'linear-gradient(90deg, #800020, #d4af37)',
            boxShadow: '0 0 20px rgba(128, 0, 32, 0.6)',
          }}
          variants={itemVariants}
        />

        <motion.div
          className="bg-white rounded-3xl overflow-hidden shadow-2xl"
          style={{
            boxShadow: '0 0 30px rgba(128, 0, 32, 0.3)',
          }}
          variants={itemVariants}
        >
          {/* Main photo */}
          <div className="relative h-96 md:h-[500px] overflow-hidden bg-gray-200">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Image
                  src={currentPhoto.url}
                  alt={currentPhoto.caption}
                  fill
                  className="object-cover"
                  priority
                />
              </motion.div>
            </AnimatePresence>

            {/* Navigation buttons */}
            <motion.button
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white bg-opacity-80 hover:bg-opacity-100 transition"
              style={{ color: '#800020' }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft size={28} />
            </motion.button>

            <motion.button
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white bg-opacity-80 hover:bg-opacity-100 transition"
              style={{ color: '#800020' }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight size={28} />
            </motion.button>
          </div>

          {/* Caption section */}
          <div className="p-8 md:p-10">
            <motion.h3
              key={`caption-${currentIndex}`}
              className="text-3xl font-bold mb-2"
              style={{ color: '#800020' }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {currentPhoto.caption}
            </motion.h3>

            <motion.p
              key={`date-${currentIndex}`}
              className="text-lg text-gray-600 mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              {currentPhoto.date}
            </motion.p>

            {/* Thumbnail indicators */}
            <div className="flex gap-3 overflow-x-auto pb-2">
              {config.gallery.photos.map((photo, index) => (
                <motion.button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className="relative min-w-[80px] h-20 rounded-lg overflow-hidden transition flex-shrink-0"
                  style={{
                    border:
                      currentIndex === index ? '3px solid #800020' : '2px solid #ddd',
                    boxShadow:
                      currentIndex === index
                        ? '0 0 15px rgba(128, 0, 32, 0.6)'
                        : 'none',
                  }}
                  whileHover={{ scale: 1.05 }}
                >
                  <Image
                    src={photo.url}
                    alt={`Thumbnail ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </motion.button>
              ))}
            </div>

            {/* Photo counter */}
            <motion.p
              className="text-center text-gray-500 text-sm mt-6 font-semibold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {currentIndex + 1} / {config.gallery.photos.length}
            </motion.p>
          </div>
        </motion.div>
      </div>
    </motion.section>
  )
}