'use client'

import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'
import { config } from '@/lib/config'

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const startMusic = async () => {
    if (!audioRef.current) return

    try {
      await audioRef.current.play()
      setIsPlaying(true)
    } catch (err) {
      console.log('Autoplay blocked:', err)
      setIsPlaying(false)
    }
  }

  const toggleMusic = async () => {
    if (!audioRef.current) return

    if (audioRef.current.paused) {
      try {
        await audioRef.current.play()
        setIsPlaying(true)
      } catch (err) {
        console.log('Audio play error:', err)
      }
    } else {
      audioRef.current.pause()
      setIsPlaying(false)
    }
  }

  useEffect(() => {
    startMusic()
  }, [])

  return (
    <>
      <audio ref={audioRef} src={config.music.url} loop preload="auto" />

      <motion.button
        onClick={toggleMusic}
        className="fixed bottom-8 right-8 z-40 p-4 bg-gradient-to-br from-pink-500 to-purple-500 text-white rounded-full shadow-2xl hover:shadow-3xl transition-all"
        style={{
          boxShadow: isPlaying
            ? '0 0 30px rgba(255, 0, 110, 0.6)'
            : '0 0 15px rgba(255, 0, 110, 0.3)',
        }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, type: 'spring', stiffness: 300 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
        title={isPlaying ? 'Pause Music' : 'Play Music'}
      >
        <motion.div
          animate={{ rotate: isPlaying ? 360 : 0 }}
          transition={{
            duration: isPlaying ? 2 : 0,
            repeat: isPlaying ? Infinity : 0,
            ease: 'linear',
          }}
        >
          {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
        </motion.div>
      </motion.button>
    </>
  )
}