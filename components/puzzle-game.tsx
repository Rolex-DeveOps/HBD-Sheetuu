'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { config } from '@/lib/config'

interface Tile {
  id: number
  position: number
  correctPosition: number
  image: string
}

export function PuzzleGame() {
  const [tiles, setTiles] = useState<Tile[]>([])
  const [isComplete, setIsComplete] = useState(false)
  const [moveCount, setMoveCount] = useState(0)

  useEffect(() => {
    initializePuzzle()
  }, [])

  const initializePuzzle = () => {
    const puzzleSize = 9
    const newTiles: Tile[] = []

    for (let i = 0; i < puzzleSize; i++) {
      newTiles.push({
        id: i,
        position: i,
        correctPosition: i,
        image: config.puzzleImage,
      })
    }

    // Shuffle tiles
    for (let i = newTiles.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newTiles[i].position, newTiles[j].position] = [
        newTiles[j].position,
        newTiles[i].position,
      ]
    }

    setTiles(newTiles)
    setIsComplete(false)
    setMoveCount(0)
  }

  const handleTileClick = (id: number) => {
    if (isComplete) return

    const emptyIndex = tiles.findIndex((t) => t.correctPosition === tiles.length - 1 && t.position === tiles.length - 1)
    const tileIndex = tiles.findIndex((t) => t.id === id)

    if (!canMove(tileIndex, emptyIndex)) return

    const newTiles = [...tiles]
    ;[newTiles[tileIndex].position, newTiles[emptyIndex].position] = [
      newTiles[emptyIndex].position,
      newTiles[tileIndex].position,
    ]

    setTiles(newTiles)
    setMoveCount((prev) => prev + 1)

    // Check if puzzle is complete
    if (newTiles.every((t) => t.position === t.correctPosition)) {
      setIsComplete(true)
    }
  }

  const canMove = (tileIndex: number, emptyIndex: number) => {
    const tilePos = tiles[tileIndex].position
    const emptyPos = tiles[emptyIndex].position
    const size = 3

    const tileRow = Math.floor(tilePos / size)
    const tileCol = tilePos % size
    const emptyRow = Math.floor(emptyPos / size)
    const emptyCol = emptyPos % size

    return (
      (tileRow === emptyRow && Math.abs(tileCol - emptyCol) === 1) ||
      (tileCol === emptyCol && Math.abs(tileRow - emptyRow) === 1)
    )
  }

  const size = 3

  return (
    <section className="w-full py-20 px-4 bg-gradient-to-br from-purple-50 via-white to-peach-50">
      <div className="max-w-4xl mx-auto">
        {/* Section title */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            {config.messages.startPuzzle}
          </h2>
          <p className="text-lg text-foreground/60">Slide the tiles to reveal our memory</p>
        </motion.div>

        {/* Puzzle container */}
        <motion.div
          className="flex flex-col items-center gap-8"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Puzzle grid */}
          <div className="relative bg-white rounded-3xl shadow-2xl p-8 border-4 border-primary/20">
            <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}>
              {tiles.map((tile, idx) => (
                <motion.button
                  key={tile.id}
                  onClick={() => handleTileClick(tile.id)}
                  className={`relative w-24 h-24 rounded-2xl overflow-hidden border-2 border-primary/30 shadow-lg cursor-pointer transition-all ${
                    isComplete ? 'ring-4 ring-gold' : ''
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <img
                    src={tile.image}
                    alt="puzzle piece"
                    className="w-full h-full object-cover"
                    style={{
                      objectPosition: `${(tile.position % size) * 33.33}% ${Math.floor(tile.position / size) * 33.33}%`,
                    }}
                  />

                  {/* Tile number overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 hover:opacity-100 transition-opacity">
                    <span className="text-white text-sm font-bold">{tile.id + 1}</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Stats */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-lg text-foreground/70">
              Moves: <span className="font-bold text-primary">{moveCount}</span>
            </p>
          </motion.div>

          {/* Completion message */}
          <AnimatePresence>
            {isComplete && (
              <motion.div
                className="text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
              >
                <motion.p
                  className="text-2xl font-bold text-primary mb-4"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 0.5, repeat: 3 }}
                >
                  {config.messages.puzzleComplete}
                </motion.p>

                <motion.button
                  onClick={initializePuzzle}
                  className="px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/80 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Try Again
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Reset button */}
          {!isComplete && (
            <motion.button
              onClick={initializePuzzle}
              className="px-6 py-3 bg-secondary text-secondary-foreground rounded-full font-semibold hover:bg-secondary/80 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Reset
            </motion.button>
          )}
        </motion.div>
      </div>
    </section>
  )
}
