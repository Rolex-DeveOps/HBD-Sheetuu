'use client'

import React from 'react'
import { motion } from 'framer-motion'

interface AnimatedBackgroundProps {
  colors: string[]
  children?: React.ReactNode
}

export function AnimatedBackground({ colors, children }: AnimatedBackgroundProps) {
  return (
    <div className="relative w-full h-full overflow-hidden">
      <div className="absolute inset-0">
        {colors.map((color, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full blur-3xl opacity-30"
            style={{
              background: color,
              width: `${300 + i * 100}px`,
              height: `${300 + i * 100}px`,
            }}
            animate={{
              x: [Math.random() * 100 - 50, Math.random() * 100 - 50],
              y: [Math.random() * 100 - 50, Math.random() * 100 - 50],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
            initial={{
              x: Math.random() * 100 - 50,
              y: Math.random() * 100 - 50,
            }}
          />
        ))}
      </div>
      <div className="absolute inset-0 backdrop-blur-3xl" />
      <div className="relative z-10">{children}</div>
    </div>
  )
}
