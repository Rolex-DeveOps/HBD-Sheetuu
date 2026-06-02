'use client'

import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { LetterSection } from '@/components/journey-letter'
import { JourneyPromises } from '@/components/journey-promises'
import { JourneyReasons } from '@/components/journey-reasons'
import { MemoriesSection } from '@/components/journey-memories'
import { JourneyGallery } from '@/components/journey-gallery'
import { JourneyTimeline } from '@/components/journey-timeline'
import { PuzzleSection } from '@/components/journey-puzzle'
import { JourneyFinalLetter } from '@/components/journey-final-letter'
import { CelebrationSection } from '@/components/journey-celebration'
import { JourneyBackground } from '@/components/journey-background'
import { MusicPlayer } from '@/components/music-player'

export default function JourneyPage() {
  const mainRef = useRef<HTMLDivElement>(null)
  const [currentSection, setCurrentSection] = useState(0)

  const sections = [
    { name: 'Letter', ref: React.createRef() },
    { name: 'Memories', ref: React.createRef() },
    { name: 'Puzzle', ref: React.createRef() },
    { name: 'Celebration', ref: React.createRef() },
  ]

  return (
    <main ref={mainRef} className="w-full overflow-x-hidden">
      {/* Journey Background with morphing blobs and floating hearts */}
      

      {/* Progress indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 z-50 bg-gradient-to-r"
        style={{
          backgroundImage:
            'linear-gradient(90deg, #ff006e, #8338ec, #3a86ff, #fb5607, #ffbe0b, #00ff88)',
        }}
     
      />

      {/* Letter Section */}
      <LetterSection />

      {/* Promises Section */}
      <JourneyPromises />

      {/* Reasons I Love You Section */}
      <JourneyReasons />

      {/* Memories Section */}
      <MemoriesSection />

      {/* Gallery Section */}
      <JourneyGallery />

      {/* Timeline Section */}
      <JourneyTimeline />

      {/* Puzzle Section */}
      <PuzzleSection />

      {/* Final Letter Section */}
      <JourneyFinalLetter />

      {/* Celebration Section */}
      <CelebrationSection />

      {/* Music Player */}
      <MusicPlayer />
    </main>
  )
}
