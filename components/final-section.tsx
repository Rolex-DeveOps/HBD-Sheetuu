'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { config } from '@/lib/config'
import { FloatingHearts } from './floating-hearts'

interface FinalSectionProps {
  onReplay: () => void
}

export function FinalSection({ onReplay }: FinalSectionProps) {
  return (
    <section className="relative w-full min-h-screen overflow-hidden bg-gradient-to-br from-pink-100 via-purple-100 to-peach-100 flex items-center justify-center py-20">
      <FloatingHearts count={30} duration={6} />

      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-30">
        <motion.div
          className="absolute top-20 left-1/4 w-40 h-40 rounded-full bg-pink-200 blur-3xl"
          animate={{
            y: [0, -40, 0],
            x: [0, 30, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-20 right-1/4 w-48 h-48 rounded-full bg-purple-200 blur-3xl"
          animate={{
            y: [0, 40, 0],
            x: [0, -30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <motion.div
            className="text-6xl md:text-8xl mb-8"
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            💕
          </motion.div>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary mb-6">
            Happy Birthday
          </h2>

          <p className="text-xl md:text-2xl text-foreground/70 whitespace-pre-line leading-relaxed font-light mb-8">
            {config.messages.finalMessage}
          </p>

          <motion.div
            className="flex justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.button
              onClick={onReplay}
              className="px-8 py-4 bg-primary text-primary-foreground rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {config.messages.replayStory}
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Decorative text */}
        <motion.p
          className="text-lg text-primary/60 mt-12 font-light"
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
        >
          Forever and always ❤️
        </motion.p>
      </div>
    </section>
  )
}
