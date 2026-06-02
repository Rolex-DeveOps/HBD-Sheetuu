import React from 'react'
import { motion } from 'framer-motion'

interface FloatingHeartsProps {
  count?: number
  duration?: number
}

export function FloatingHearts({ count = 20, duration = 6 }: FloatingHeartsProps) {
  const hearts = Array.from({ length: count }, (_, i) => ({
    id: i,
    delay: Math.random() * 0.5,
    x: Math.random() * 100,
    duration: 4 + Math.random() * 2,
  }))

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute text-red-400 text-2xl"
          style={{
            left: `${heart.x}%`,
            bottom: 0,
          }}
          initial={{ opacity: 0, y: 0, scale: 0 }}
          animate={{
            opacity: [0, 1, 0],
            y: -1000,
            scale: [0.5, 1, 0.8],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            ease: 'easeOut',
          }}
        >
          ❤️
        </motion.div>
      ))}
    </div>
  )
}
