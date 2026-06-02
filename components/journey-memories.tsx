'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { config } from '@/lib/config'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export function MemoriesSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const photos = config.memories.photos

  const nextPhoto = () => {
    setCurrentIndex((prev) => (prev + 1) % photos.length)
  }

  const prevPhoto = () => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length)
  }

  return (
    <section
      className="min-h-screen w-full flex items-center justify-center relative overflow-hidden py-20"
      style={{ backgroundColor: '#f0f3ff' }}
    >
      
      <motion.div
        className="absolute w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, #d8b8e8, transparent)',
          bottom: '-10%',
          right: '-5%',
          filter: 'blur(40px)',
        }}
        animate={{ y: [0, -40, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl font-bold mb-4 text-center"
          style={{ color: '#e88ba3' }}
        >
          {config.memories.title}
        </motion.h2>

        <motion.div
          className="h-1 w-32 mx-auto rounded-full mb-12"
          style={{
            background: 'linear-gradient(90deg, #e88ba3, #d8b8e8, #b8d8f0)',
          }}
          animate={{
            boxShadow: [
              '0 0 20px rgba(232, 139, 163, 0.8)',
              '0 0 40px rgba(216, 184, 232, 0.8)',
              '0 0 20px rgba(232, 139, 163, 0.8)',
            ],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Main featured photo */}
          <div className="lg:col-span-2">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative rounded-2xl overflow-hidden h-96"
              style={{
                border: '4px solid #e88ba3',
                boxShadow: '0 0 30px rgba(232, 139, 163, 0.4)',
              }}
            >
              <Image
                src={photos[currentIndex].url}
                alt={photos[currentIndex].caption}
                fill
                className="object-cover"
              />
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center mt-6 text-xl font-semibold"
              style={{ color: '#e88ba3' }}
            >
              {photos[currentIndex].caption}
            </motion.p>
          </div>

          {/* Navigation and thumbnails */}
          <div className="space-y-6">
            <div className="flex gap-4 justify-center lg:justify-end">
              <motion.button
                onClick={prevPhoto}
                className="p-3 rounded-full"
                style={{
                  background: 'linear-gradient(135deg, #e88ba3, #d8b8e8)',
                  color: '#ffffff',
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronLeft size={24} />
              </motion.button>
              <motion.button
                onClick={nextPhoto}
                className="p-3 rounded-full"
                style={{
                  background: 'linear-gradient(135deg, #b8d8f0, #b8f0d8)',
                  color: '#ffffff',
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronRight size={24} />
              </motion.button>
            </div>

            {/* Photo thumbnails */}
            <div className="grid grid-cols-2 gap-3">
              {photos.map((photo, idx) => (
                <motion.div
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className="relative h-24 rounded-lg overflow-hidden cursor-pointer"
                  style={{
                    border: currentIndex === idx ? '3px solid #e88ba3' : '2px solid #d8b8e8',
                    boxShadow:
                      currentIndex === idx ? '0 0 20px rgba(232, 139, 163, 0.6)' : 'none',
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Image src={photo.url} alt={photo.caption} fill className="object-cover" />
                </motion.div>
              ))}
            </div>

            <div className="text-center font-semibold" style={{ color: '#e88ba3' }}>
              {currentIndex + 1} / {photos.length}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
