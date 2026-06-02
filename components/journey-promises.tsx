'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { config } from '@/lib/config'

export function JourneyPromises() {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <section
      className="min-h-screen w-full flex items-center justify-center relative overflow-hidden py-20 px-6"
      style={{
        background: 'linear-gradient(135deg, #f5f1e8 0%, #fef8f3 100%)',
      }}
    >
      {/* Animated background orbs */}
      <motion.div
        className="absolute w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, #b76e79, transparent)',
          top: '-10%',
          left: '-5%',
          filter: 'blur(40px)',
        }}
        animate={{ y: [0, 40, 0], x: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, #d4af37, transparent)',
          bottom: '-10%',
          right: '-5%',
          filter: 'blur(40px)',
        }}
        animate={{ y: [0, -40, 0], x: [0, -30, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-2xl mx-auto w-full">
        {!isOpen ? (
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-12"
            >
              <h2
                className="text-6xl font-bold mb-4 "
                style={{ color: '#b76e79' }}
              >
                {config.promises.title}
              </h2>

              <motion.div
                className="h-1 w-32 mx-auto rounded-full"
                style={{
                  background:
                    'linear-gradient(90deg, #b76e79, #d4af37, #c9a0a0)',
                }}
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(183, 110, 121, 0.8)',
                    '0 0 40px rgba(212, 175, 55, 0.8)',
                    '0 0 20px rgba(183, 110, 121, 0.8)',
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />

              <p className="text-center text-gray-700 text-lg md:text-xl mt-8">
                These are the promises I make to you, forever bound by love.
              </p>
            </motion.div>

            <motion.button
              onClick={() => setIsOpen(true)}
              className="px-12 py-4 rounded-full font-bold text-lg mx-auto block"
              style={{
                background: 'linear-gradient(135deg, #b76e79, #c9a0a0)',
                color: '#ffffff',
                boxShadow: '0 0 20px rgba(183, 110, 121, 0.35)',
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Read Our Promises 💕
            </motion.button>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-10 shadow-2xl"
            style={{
              border: '3px solid #b76e79',
              boxShadow: '0 0 30px rgba(183, 110, 121, 0.3)',
            }}
          >
            <div className="flex justify-between items-center mb-6">
              <h3
                className="text-3xl md:text-4xl font-bold"
                style={{ color: '#b76e79' }}
              >
                {config.promises.title}
              </h3>

              <motion.button
                onClick={() => setIsOpen(false)}
                className="p-2"
                style={{ color: '#b76e79' }}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.95 }}
              >
                <X size={30} />
              </motion.button>
            </div>

            <motion.div
              className="h-1 w-20 mb-8 rounded-full"
              style={{
                background: 'linear-gradient(90deg, #b76e79, #d4af37)',
              }}
            />

            <motion.p
              className="text-lg leading-relaxed text-gray-800 whitespace-pre-line "
              style={{
  fontFamily: 'Mukta',
  lineHeight: '2.2',
}}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.03 }}
            >
              {config.promises.content.split('').map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.01 }}
                >
                  {char}
                </motion.span>
              ))}
            </motion.p>

            <motion.button
              onClick={() => setIsOpen(false)}
              className="mt-8 px-8 py-3 rounded-full font-semibold mx-auto block"
              style={{
                background: 'linear-gradient(135deg, #b76e79, #d4af37)',
                color: '#ffffff',
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Close 💕
            </motion.button>
          </motion.div>
        )}
      </div>
    </section>
  )
}