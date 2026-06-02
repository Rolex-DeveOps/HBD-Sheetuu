'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { config } from '@/lib/config'

export function JourneyReasons() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <motion.section
      className="min-h-screen w-full py-20 px-6 flex flex-col items-center justify-center relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #f0f3ff 0%, #f8f5ff 100%)',
      }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      {/* Decorative orbs with enhanced animation */}
      <motion.div
        className="absolute w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, #e88ba3, transparent)',
          top: '-20%',
          left: '10%',
          filter: 'blur(50px)',
        }}
        animate={{ y: [0, 80, 0], x: [0, 40, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, #d8b8e8, transparent)',
          bottom: '-20%',
          right: '10%',
          filter: 'blur(50px)',
        }}
        animate={{ y: [0, -80, 0], x: [0, -40, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-80 h-80 rounded-full"
        style={{
          background: 'radial-gradient(circle, #b8d8f0, transparent)',
          top: '40%',
          right: '5%',
          filter: 'blur(40px)',
        }}
        animate={{ y: [0, -60, 0], x: [0, 60, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.h2
          className="text-5xl md:text-6xl font-bold text-center mb-4"
          style={{ color: '#e88ba3' }}
          variants={itemVariants}
        >
          Reasons I Love You
        </motion.h2>

        <motion.div
          className="h-1 w-48 mx-auto mb-16 rounded-full"
          style={{
            background: 'linear-gradient(90deg, #e88ba3, #d8b8e8, #b8d8f0, #b8f0d8)',
            boxShadow: '0 0 30px rgba(232, 139, 163, 0.8)',
          }}
          variants={itemVariants}
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
        >
          {config.reasons.map((item, index) => (
            <motion.div
              key={index}
              className="group h-full relative"
              variants={itemVariants}
            >
              {/* Card container with 3D effect */}
              <motion.div
                className="relative h-full rounded-2xl p-8 overflow-hidden cursor-pointer"
                style={{
                  background: `linear-gradient(135deg, ${item.color}20 0%, ${item.color}05 100%)`,
                  border: `2.5px solid ${item.color}`,
                }}
                whileHover={{
                  scale: 1.05,
                  rotateX: 5,
                  rotateY: -5,
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              >
                {/* Background accent that moves on hover */}
                <motion.div
                  className="absolute inset-0 -z-10"
                  style={{
                    background: `linear-gradient(135deg, ${item.color}15, ${item.color}05)`,
                  }}
                  whileHover={{
                    x: [-20, 20],
                    y: [-20, 20],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatType: 'mirror',
                  }}
                />

                {/* Glowing background on hover */}
                <motion.div
                  className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-0 group-hover:opacity-30 blur-3xl"
                  style={{
                    background: item.color,
                  }}
                  transition={{ duration: 0.3 }}
                />

                {/* Top corner decoration */}
                <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    style={{
                      width: '100%',
                      height: '100%',
                      border: `2px solid ${item.color}`,
                      borderRadius: '50%',
                    }}
                  />
                </div>

                {/* Content wrapper */}
                <div className="relative z-10 flex flex-col h-full">
                  {/* Header with number and emoji */}
                  <div className="flex items-start justify-between mb-6">
                    {/* Number badge */}
                    <motion.div
                      className="flex items-center justify-center w-14 h-14 rounded-xl font-bold text-white text-lg"
                      style={{
                        background: `linear-gradient(135deg, ${item.color}, ${item.color}cc)`,
                        boxShadow: `0 8px 24px ${item.color}40`,
                      }}
                      whileHover={{
                        scale: 1.2,
                        rotate: 12,
                        boxShadow: `0 12px 32px ${item.color}60`,
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {index + 1}
                    </motion.div>

                    {/* Heart emoji on hover */}
                    <motion.div
                      className="text-4xl"
                      initial={{ opacity: 0, scale: 0 }}
                      whileHover={{ opacity: 1, scale: 1, rotate: 12 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                    >
                      ❤️
                    </motion.div>
                  </div>

                  {/* Main text content */}
                  <motion.h3
                    className="text-lg md:text-xl font-bold mb-6 leading-snug flex-grow"
                    style={{ color: item.color }}
                    animate={{
                      textShadow: [
                        `0 0 0px ${item.color}00`,
                        `0 0 15px ${item.color}40`,
                        `0 0 0px ${item.color}00`,
                      ],
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    {item.reason}
                  </motion.h3>

                  {/* Bottom decorative line that expands */}
                  <motion.div
                    className="flex gap-2 items-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                  >
                    <motion.div
                      className="h-1.5 rounded-full flex-grow"
                      style={{
                        background: `linear-gradient(90deg, ${item.color}, transparent)`,
                        boxShadow: `0 0 12px ${item.color}`,
                      }}
                      whileHover={{ scaleX: 1.2 }}
                    />
                    <motion.span
                      className="text-2xl"
                      animate={{ rotate: [0, 10, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.15 }}
                    >
                      ✨
                    </motion.span>
                  </motion.div>
                </div>

                {/* Hover border animation */}
                <motion.div
                  className="absolute inset-0 rounded-2xl pointer-events-none"
                  style={{
                    border: `2.5px solid ${item.color}`,
                    opacity: 0,
                  }}
                  whileHover={{
                    opacity: 1,
                    boxShadow: `0 0 30px ${item.color}, inset 0 0 30px ${item.color}15`,
                  }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  )
}
