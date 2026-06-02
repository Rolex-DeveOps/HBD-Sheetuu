import React, { ReactNode } from 'react'

interface GlassCardProps {
  children: ReactNode
  className?: string
}

export function GlassCard({ children, className = '' }: GlassCardProps) {
  return (
    <div
      className={`backdrop-blur-md bg-white/30 rounded-2xl border border-white/40 shadow-xl ${className}`}
    >
      {children}
    </div>
  )
}
