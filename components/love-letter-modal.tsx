'use client'

import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { config } from '@/lib/config'

interface LoveLetterModalProps {
  isOpen: boolean
  onClose: () => void
}

export function LoveLetterModal({ isOpen, onClose }: LoveLetterModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <motion.div
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3, type: 'spring', stiffness: 300, damping: 30 }}
            >
              {/* Letter Card */}
              <div className="relative bg-gradient-to-br from-white/95 via-white/90 to-pink-50/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-12 border border-white/50">
                {/* Decorative corners */}
                <div className="absolute top-4 left-4 text-3xl opacity-40">✦</div>
                <div className="absolute bottom-4 right-4 text-3xl opacity-40">✦</div>

                {/* Close button */}
                <motion.button
                  onClick={onClose}
                  className="absolute top-6 right-6 p-2 hover:bg-red-100 rounded-full transition-colors z-10"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <X size={24} className="text-primary" />
                </motion.button>

                {/* Content */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-center mb-8"
                >
                  <h2 className="text-4xl md:text-5xl font-bold text-primary mb-2">
                    {config.loveLetterTitle}
                  </h2>
                  <div className="w-16 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto" />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-center space-y-4 mb-8"
                >
                  <p className="text-lg text-foreground/80 whitespace-pre-line leading-relaxed font-light">
                    {config.loveLetterText}
                  </p>
                </motion.div>

                {/* Decorative line */}
                <div className="flex justify-center gap-2 mb-6">
                  <motion.span
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    💕
                  </motion.span>
                </div>

                {/* Signature */}
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-right"
                >
                  <p className="text-primary font-script text-2xl mb-2">Forever Yours</p>
                  <p className="text-3xl">❤️</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
