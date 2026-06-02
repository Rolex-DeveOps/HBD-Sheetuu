'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { config } from '@/lib/config'

export function JourneyTimeline() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.4, delayChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <motion.section
      className="min-h-screen w-full py-20 px-6 flex items-center justify-center relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #f5f1e8 0%, #fef5e7 100%)',
      }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      {/* Decorative orbs */}
      <motion.div
        className="absolute w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, #008080, transparent)',
          top: '-10%',
          left: '10%',
          filter: 'blur(50px)',
          opacity: 0.2,
        }}
        animate={{ y: [0, 60, 0] }}
        transition={{ duration: 20, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-80 h-80 rounded-full"
        style={{
          background: 'radial-gradient(circle, #d4af37, transparent)',
          bottom: '-10%',
          right: '10%',
          filter: 'blur(50px)',
          opacity: 0.2,
        }}
        animate={{ y: [0, -60, 0] }}
        transition={{ duration: 22, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-3xl mx-auto w-full">
        <motion.h2
          className="text-5xl md:text-6xl font-bold text-center mb-4"
          style={{ color: '#008080' }}
          variants={itemVariants}
        >
          {config.timeline.title}
        </motion.h2>

        <motion.div
          className="h-1 w-32 mx-auto mb-16 rounded-full"
          style={{
            background: 'linear-gradient(90deg, #008080, #d4af37)',
            boxShadow: '0 0 20px rgba(0, 128, 128, 0.6)',
          }}
          variants={itemVariants}
        />

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <motion.div
            className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full"
            style={{
              background: 'linear-gradient(180deg, #008080, #b76e79, #d4af37)',
              boxShadow: '0 0 20px rgba(0, 128, 128, 0.4)',
            }}
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            transition={{ duration: 2, ease: 'easeOut' }}
          />

          {/* Timeline items */}
          {config.timeline.events.map((event, index) => (
            <motion.div
              key={index}
              className={`mb-12 flex ${index % 2 === 0 ? 'justify-start pr-1/2' : 'justify-end pl-1/2'}`}
              variants={itemVariants}
            >
              <div className={`w-1/2 ${index % 2 === 0 ? 'pr-12' : 'pl-12'}`}>
                {/* Circle dot */}
                <motion.div
                  className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full flex items-center justify-center text-xl -mt-4"
                  style={{
                    background: '#f5f1e8',
                    border: '4px solid #008080',
                    boxShadow: '0 0 15px rgba(0, 128, 128, 0.6)',
                  }}
                  whileHover={{ scale: 1.3 }}
                >
                  {event.emoji}
                </motion.div>

                {/* Card */}
                <motion.div
                  className="bg-white rounded-2xl p-6 shadow-lg"
                  style={{
                    boxShadow: '0 0 20px rgba(0, 128, 128, 0.2)',
                    border: '1px solid rgba(0, 128, 128, 0.2)',
                  }}
                  whileHover={{
                    scale: 1.05,
                    boxShadow: '0 0 30px rgba(0, 128, 128, 0.4)',
                  }}
                >
                  <motion.h3
                    className="text-2xl font-bold mb-2"
                    style={{ color: '#008080' }}
                  >
                    {event.date}
                  </motion.h3>
                  <p className="text-gray-700 text-lg">{event.description}</p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
