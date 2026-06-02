'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ParticleEffects } from '@/components/particle-effects'

export default function WelcomePage() {
  const colors = ['#ff006e', '#8338ec', '#3a86ff', '#fb5607']

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.8,
        delayChildren: 1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.5, ease: 'easeOut' },
    },
  }

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center relative overflow-hidden"
      style={{ backgroundColor: '#0f0620' }}
    >
      <ParticleEffects colors={colors}/>

      {/* Animated background orbs - SLOW */}
      <motion.div
        className="absolute w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, #ff006e, transparent)',
          top: '-10%',
          left: '-5%',
          filter: 'blur(40px)',
        }}
        animate={{
          y: [0, 60, 0],
          x: [0, 40, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, #8338ec, transparent)',
          bottom: '-10%',
          right: '-5%',
          filter: 'blur(40px)',
        }}
        animate={{
          y: [0, -60, 0],
          x: [0, -40, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute w-80 h-80 rounded-full"
        style={{
          background: 'radial-gradient(circle, #3a86ff, transparent)',
          top: '50%',
          right: '10%',
          filter: 'blur(40px)',
        }}
        animate={{
          y: [0, -60, 0],
          x: [0, 50, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Content */}
      <motion.div
        className="relative z-20 text-center px-6 max-w-2xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Floating hearts - SLOW with 10+ hearts */}
        <div className="absolute -top-32 left-1/2 transform -translate-x-1/2 w-96">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
            <motion.div
              key={i}
              className="absolute text-5xl md:text-6xl"
              initial={{ opacity: 0, y: 0 }}
              animate={{
                opacity: [0, 0.8, 1, 0.8, 0],
                y: [-50, -400],
                x: Math.sin(i) * 100,
              }}
              transition={{
                duration: 8 + i * 1,
                repeat: Infinity,
                delay: i * 0.8,
                ease: 'easeInOut',
              }}
              style={{
                left: `${(i / 11) * 100}%`,
              }}
            >
              ❤️❤️❤️
            </motion.div>
          ))}
        </div>

        {/* Main title with gradient and glow */}
        <motion.h1
          className="text-6xl md:text-7xl font-bold mb-8"
          style={{
            background: 'linear-gradient(135deg, #ff006e, #8338ec, #3a86ff, #fb5607)',
            backgroundSize: '300% 300%',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            animation: 'gradient-shift 8s ease infinite',
          }}
          variants={itemVariants}
        >
          Happy Birthday, My Love! 💕
        </motion.h1>

        {/* Decorative animated line */}
        <motion.div
          className="h-1 w-24 mx-auto mb-8 rounded-full"
          style={{
            background: 'linear-gradient(90deg, #ff006e, #8338ec, #3a86ff)',
            boxShadow: '0 0 20px rgba(255, 0, 110, 0.8)',
          }}
          variants={itemVariants}
          animate={{
            boxShadow: [
              '0 0 20px rgba(255, 0, 110, 0.8)',
              '0 0 40px rgba(131, 56, 236, 0.8)',
              '0 0 20px rgba(255, 0, 110, 0.8)',
            ],
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />

        {/* Wish text with typewriter effect */}
        <motion.p
          className="text-xl md:text-2xl text-gray-100 mb-12 leading-relaxed font-light"
          variants={itemVariants}
        >
          You make every day special. Happy Birthday to the most amazing person in my life!
          <motion.span
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="ml-2"
          >
            
          </motion.span>
        </motion.p>

        {/* Star burst animation - SLOW */}
        <div className="relative h-20 mb-12">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <motion.span
              key={i}
              className="absolute text-4xl"
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1.2, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 0.7,
              }}
              style={{
                top: '50%',
                left: '36%',
                transform: `translate(-50%, -50%) rotate(${(i * 360) / 6}deg) translateY(-50px)`,
              }}
            >
              ✨ ✨ ✨
            </motion.span>
          ))}
        </div>

        {/* Explore button with hover effects */}
        <motion.div variants={itemVariants}>
          <Link href="/journey">
            <motion.button
              className="px-12 py-5 rounded-full font-bold text-xl relative overflow-hidden group"
              style={{
                background: 'linear-gradient(135deg, #ff006e, #8338ec)',
                color: '#ffffff',
                boxShadow: '0 0 30px rgba(255, 0, 110, 0.6)',
              }}
              whileHover={{
                scale: 1.05,
                boxShadow: '0 0 50px rgba(255, 0, 110, 0.8)',
              }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.span
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{
                  background: 'linear-gradient(135deg, #8338ec, #3a86ff)',
                }}
              />
              <motion.span
                className="relative z-10 flex items-center justify-center gap-2"
              >
                Explore Our Journey 🚀
              </motion.span>
            </motion.button>
          </Link>
        </motion.div>

        {/* Bottom decorative bouncing dots - SLOW */}
        <motion.div
          className="mt-20 flex justify-center gap-6"
          variants={itemVariants}
        >
          {colors.map((color, i) => (
            <motion.div
              key={i}
              className="w-4 h-4 rounded-full"
              style={{
                backgroundColor: color,
                boxShadow: `0 0 15px ${color}`,
              }}
              animate={{
                y: [0, -25, 0],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  )
}
