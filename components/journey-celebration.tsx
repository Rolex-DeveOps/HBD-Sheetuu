'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { config } from '@/lib/config'
import { ParticleEffects } from './particle-effects'

export function CelebrationSection() {
  const celebrationColors = ['#ff006e', '#8338ec', '#3a86ff', '#fb5607', '#ffbe0b', '#00ff88']

  return (
    <section
      className="min-h-screen w-full flex items-center justify-center relative overflow-hidden py-20"
      style={{ backgroundColor: '#1a1a2e' }}
    >
      <ParticleEffects colors={celebrationColors} />

      {/* Rainbow gradient background */}
      <motion.div
        className="absolute inset-0 opacity-30"
        style={{
          background: 'linear-gradient(45deg, #ff006e, #8338ec, #3a86ff, #fb5607, #ffbe0b, #00ff88)',
          backgroundSize: '300% 300%',
        }}
        animate={{
          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
        }}
      />

      {/* Animated orbs */}
      {celebrationColors.map((color, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            background: `radial-gradient(circle, ${color}, transparent)`,
            width: `${300 + i * 50}px`,
            height: `${300 + i * 50}px`,
            filter: 'blur(40px)',
            top: `${-50 + i * 20}%`,
            left: `${-50 + i * 30}%`,
          }}
          animate={{
            y: [0, Math.random() * 100 - 50, 0],
            x: [0, Math.random() * 100 - 50, 0],
          }}
          transition={{
            duration: 10 + i * 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-20 text-center max-w-2xl px-6">
        {/* Floating celebration emojis */}
        <div className="absolute -top-32 left-1/2 transform -translate-x-1/2">
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              className="absolute text-6xl"
              initial={{ opacity: 0, y: 0 }}
              animate={{
                opacity: [0, 1, 0],
                y: [-150, 150],
                x: [Math.sin(i) * 100, Math.cos(i) * 100],
              }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.8,
              }}
              style={{
                left: `${i * 80 - 160}px`,
              }}
            >
              {['🎉', '✨', '💕', '🎊', '⭐'][i]}
            </motion.div>
          ))}
        </div>

        {/* Main celebration message */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.h2
            className="text-8xl md:text-9xl font-bold mb-8"
            animate={{
              scale: [1, 1.05, 1],
              textShadow: [
                '0 0 30px rgba(255, 0, 110, 0.5)',
                '0 0 60px rgba(131, 56, 236, 0.8)',
                '0 0 30px rgba(255, 0, 110, 0.5)',
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            style={{
              background: 'linear-gradient(135deg, #ff006e, #8338ec, #3a86ff, #fb5607)',
              backgroundSize: '300% 300%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              animation: 'gradient-shift 8s ease infinite',
            }}
          >
            ❤️
          </motion.h2>
        </motion.div>

        {/* Celebration title */}
        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-6xl font-bold mb-6 text-white"
        >
          {config.celebration.title}
        </motion.h3>

        {/* Decorative line */}
        <motion.div
          className="h-1 w-40 mx-auto mb-8 rounded-full"
          style={{
            background: 'linear-gradient(90deg, #ff006e, #8338ec, #3a86ff, #fb5607)',
          }}
          animate={{
            boxShadow: [
              '0 0 20px rgba(255, 0, 110, 0.8)',
              '0 0 50px rgba(131, 56, 236, 0.8)',
              '0 0 20px rgba(255, 0, 110, 0.8)',
            ],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        {/* Message */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-2xl md:text-3xl text-gray-100 mb-12 font-light leading-relaxed"
        >
          {config.celebration.message}
        </motion.p>

        {/* Color burst display */}
        <motion.div
          className="mb-12 flex justify-center gap-3 flex-wrap"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {celebrationColors.map((color, i) => (
            <motion.div
              key={i}
              className="w-6 h-6 rounded-full"
              style={{
                backgroundColor: color,
                boxShadow: `0 0 20px ${color}`,
              }}
              animate={{
                scale: [1, 1.3, 1],
                boxShadow: [`0 0 20px ${color}`, `0 0 40px ${color}`, `0 0 20px ${color}`],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.1,
              }}
            />
          ))}
        </motion.div>

        {/* Back to start button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <Link href="/">
            <motion.button
              className="px-12 py-5 rounded-full font-bold text-xl"
              style={{
                background: 'linear-gradient(135deg, #ff006e, #8338ec, #3a86ff)',
                color: '#ffffff',
                boxShadow: '0 0 40px rgba(255, 0, 110, 0.6)',
              }}
              whileHover={{
                scale: 1.05,
                boxShadow: '0 0 60px rgba(255, 0, 110, 0.8)',
              }}
              whileTap={{ scale: 0.95 }}
            >
              Back to Beginning 🏠
            </motion.button>
          </Link>
        </motion.div>

        {/* Bottom decorative stars */}
        <motion.div className="mt-16 flex justify-center gap-6 text-4xl">
          {['⭐', '✨', '🌟', '💫', '✨'].map((star, i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 360, 0],
              }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            >
              {star}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
