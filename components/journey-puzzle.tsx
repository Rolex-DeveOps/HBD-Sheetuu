'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { config } from '@/lib/config'
import { ImagePuzzle } from './image-puzzle'
import { Confetti } from './confetti'
import puzzleImage from '@/images/puzzle.jpg'

export function PuzzleSection() {
  const [showConfetti, setShowConfetti] = useState(false)

  const handlePuzzleComplete = () => {
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 3000)
  }

  return (
    <section
      className="min-h-screen w-full flex items-center justify-center relative overflow-hidden py-20"
      style={{ backgroundColor: '#0a0e27' }}
    >
      {showConfetti && <Confetti />}

      {/* Animated neon background */}
      <motion.div
        className="absolute w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, #00ff88, transparent)',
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
          background: 'radial-gradient(circle, #ff006e, transparent)',
          bottom: '-10%',
          right: '-5%',
          filter: 'blur(40px)',
        }}
        animate={{ y: [0, -40, 0], x: [0, -30, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2
            className="text-6xl font-bold mb-4"
            style={{
              color: '#00ff88',
              textShadow: '0 0 20px rgba(0, 255, 136, 0.8)',
            }}
          >
            {config.puzzle.title}
          </h2>
          <p className="text-xl" style={{ color: '#00d4ff' }}>
            Arrange our beautiful memory together!
          </p>
        </motion.div>

        {/* Image Puzzle Component */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <ImagePuzzle
            imageUrl={puzzleImage.src}
            gridSize={3}
            onComplete={handlePuzzleComplete}
          />
        </motion.div>
      </div>
    </section>
  )
}
