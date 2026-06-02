'use client'

import React from 'react'
import { motion } from 'framer-motion'

export function JourneyBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Morphing Blob 1 - Top Left */}
     

   

      {/* Floating Hearts - Multiple positions */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={`heart-${i}`}
          className="absolute text-6xl"
          initial={{ opacity: 0.2, y: 0 }}
          animate={{
            opacity: [0.2, 0.8, 0.8, 0.2],
            y: [-50, -400],
            x: Math.sin(i) * 80,
          }}
          transition={{
            duration: 12 + i * 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            left: `${20 + i * 30}%`,
            filter: 'drop-shadow(0 0 20px rgba(255, 0, 110, 0.3))',
          }}
        >
          ❤️
        </motion.div>
      ))}

      {/* Mesh Gradient Background */}
      <motion.div
        className="absolute inset-0 opacity-10"
        style={{
          background: 'linear-gradient(135deg, rgba(255, 0, 110, 0.3) 0%, rgba(131, 56, 236, 0.3) 50%, rgba(58, 134, 255, 0.3) 100%)',
          backgroundSize: '400% 400%',
        }}
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  )
}
