'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { config } from '@/lib/config'

export function LetterSection() {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <section
      className="min-h-screen w-full flex items-center justify-center relative overflow-hidden py-20"
      style={{ backgroundColor: '#fef5e7' }}
    >
      {/* Animated background orbs */}
     
      <motion.div
        className="absolute w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, #c0504d, transparent)',
          bottom: '-10%',
          right: '-5%',
          filter: 'blur(40px)',
        }}
        animate={{ y: [0, -40, 0], x: [0, -30, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-2xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-6xl font-bold mb-4" style={{ color: '#d4af37' }}>
            {config.letter.title}
          </h2>
          <motion.div
            className="h-1 w-32 mx-auto rounded-full"
            style={{
              background: 'linear-gradient(90deg, #d4af37, #c0504d, #f77f00)',
            }}
            animate={{
              boxShadow: [
                '0 0 20px rgba(212, 175, 55, 0.8)',
                '0 0 40px rgba(192, 80, 77, 0.8)',
                '0 0 20px rgba(212, 175, 55, 0.8)',
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        </motion.div>

        {!isOpen ? (
          <motion.button
            onClick={() => setIsOpen(true)}
            className="px-12 py-4 rounded-full font-bold text-lg mx-auto block"
            style={{
              background: 'linear-gradient(135deg, #d4af37, #c0504d)',
              color: '#ffffff',
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Open My Letter 💌
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg p-12 shadow-2xl"
            style={{
              border: '3px solid #d4af37',
              boxShadow: '0 0 30px rgba(212, 175, 55, 0.3)',
            }}
          >
            <motion.p
              className="text-lg leading-relaxed text-gray-800 whitespace-pre-line"
              style={{
  fontFamily: 'Mukta',
  lineHeight: '2.2',
}}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.03 }}
            >
              {config.letter.content.split('').map((char, i) => (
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
                background: 'linear-gradient(135deg, #f77f00, #fcbf49)',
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
