'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { config } from '@/lib/config'

export function PhotoMemories() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextPhoto = () => {
    setCurrentIndex((prev) => (prev + 1) % config.couplePhotos.length)
  }

  const prevPhoto = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? config.couplePhotos.length - 1 : prev - 1
    )
  }

  return (
    <section className="w-full py-20 px-4 bg-gradient-to-br from-peach-50 via-white to-purple-50">
      <div className="max-w-6xl mx-auto">
        {/* Section title */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Our Memories
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto" />
        </motion.div>

        {/* Photo carousel */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Main photo */}
          <motion.div
            className="relative group"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <motion.img
                key={currentIndex}
                src={config.couplePhotos[currentIndex].url}
                alt={config.couplePhotos[currentIndex].caption}
                className="w-full h-96 object-cover"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              />

              {/* Hover glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-pink-300/0 via-purple-300/0 to-peach-300/0 group-hover:from-pink-300/20 group-hover:via-purple-300/20 group-hover:to-peach-300/20 transition-all duration-300" />
            </div>

            {/* Caption */}
            <motion.p
              className="text-center text-lg text-foreground/70 mt-6 font-light"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {config.couplePhotos[currentIndex].caption}
            </motion.p>

            {/* Navigation buttons */}
            <div className="flex justify-center gap-4 mt-8">
              <motion.button
                onClick={prevPhoto}
                className="p-3 bg-primary text-primary-foreground rounded-full hover:bg-primary/80 transition-colors shadow-lg"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <ChevronLeft size={24} />
              </motion.button>

              <motion.button
                onClick={nextPhoto}
                className="p-3 bg-primary text-primary-foreground rounded-full hover:bg-primary/80 transition-colors shadow-lg"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <ChevronRight size={24} />
              </motion.button>
            </div>
          </motion.div>

          {/* Grid of all photos */}
          <motion.div
            className="grid grid-cols-2 gap-4"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {config.couplePhotos.map((photo, idx) => (
              <motion.button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`relative rounded-2xl overflow-hidden border-4 transition-all ${
                  idx === currentIndex
                    ? 'border-primary shadow-lg scale-105'
                    : 'border-white hover:border-primary/50'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <img
                  src={photo.url}
                  alt={photo.caption}
                  className="w-full h-32 object-cover"
                />
                <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors" />
              </motion.button>
            ))}
          </motion.div>
        </div>

        {/* Photo counter */}
        <motion.div
          className="text-center mt-8 text-foreground/60"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {currentIndex + 1} / {config.couplePhotos.length}
        </motion.div>
      </div>
    </section>
  )
}
