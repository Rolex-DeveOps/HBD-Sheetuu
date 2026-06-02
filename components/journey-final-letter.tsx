'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { config } from '@/lib/config'
import { X } from 'lucide-react'

export function JourneyFinalLetter() {
  const [isOpen, setIsOpen] = useState(false)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.5, delayChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 1 } },
  }

  return (
    <motion.section
      className="min-h-screen w-full py-20 px-6 flex items-center justify-center relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #fef5e7 0%, #f5f1e8 100%)',
      }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
    >
      {/* Decorative orbs */}
      <motion.div
        className="absolute w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, #c0504d, transparent)',
          top: '10%',
          right: '-10%',
          filter: 'blur(50px)',
          opacity: 0.2,
        }}
        animate={{ y: [0, 70, 0], x: [0, 30, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-80 h-80 rounded-full"
        style={{
          background: 'radial-gradient(circle, #d4af37, transparent)',
          bottom: '-10%',
          left: '-5%',
          filter: 'blur(50px)',
          opacity: 0.2,
        }}
        animate={{ y: [0, -70, 0], x: [0, -30, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        <motion.h2
          className="text-5xl md:text-6xl font-bold text-center mb-4"
          style={{ color: '#c0504d' }}
          variants={itemVariants}
        >
          One More Thing...
        </motion.h2>

        <motion.div
          className="h-1 w-32 mx-auto mb-12 rounded-full"
          style={{
            background: 'linear-gradient(90deg, #c0504d, #d4af37)',
            boxShadow: '0 0 20px rgba(192, 80, 77, 0.6)',
          }}
          variants={itemVariants}
        />

        <motion.p
          className="text-center text-gray-700 text-lg md:text-xl mb-8 leading-relaxed"
          variants={itemVariants}
        >
          A final letter to remind you of my eternal love
        </motion.p>

        <motion.button
          onClick={() => setIsOpen(true)}
          className="mx-auto block px-10 py-4 rounded-full font-semibold text-lg"
          style={{
            background: 'linear-gradient(135deg, #c0504d, #d4af37)',
            color: '#fff',
            boxShadow: '0 0 20px rgba(192, 80, 77, 0.5)',
          }}
          whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(192, 80, 77, 0.8)' }}
          whileTap={{ scale: 0.95 }}
          variants={itemVariants}
        >
          Read My Final Letter 💌
        </motion.button>

        {/* Modal */}
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-3xl p-8 md:p-12 max-w-2xl w-full max-h-[85vh] overflow-y-auto"
              style={{
                boxShadow: '0 0 40px rgba(192, 80, 77, 0.3)',
              }}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-4xl font-bold" style={{ color: '#c0504d' }}>
                  {config.finalLetter.title}
                </h3>
                <motion.button
                  onClick={() => setIsOpen(false)}
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  className="p-2"
                  style={{ color: '#c0504d' }}
                >
                  <X size={32} />
                </motion.button>
              </div>

              <div
                className="h-1 w-16 mb-8 rounded-full"
                style={{
                  background: 'linear-gradient(90deg, #c0504d, #d4af37)',
                  boxShadow: '0 0 15px rgba(192, 80, 77, 0.6)',
                }}
              />

              <motion.div
                className="prose prose-lg max-w-none text-gray-800"
                style={{
  fontFamily: 'Mukta',
  lineHeight: '2.2',
}}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {config.finalLetter.content.split('\n').map((line, i) => (
                  <p key={i} className="mb-4 text-base md:text-lg leading-relaxed">
                    {line}
                  </p>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </motion.section>
  )
}
