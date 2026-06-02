'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

interface PuzzleTile {
  id: number
  correctPosition: number
  currentPosition: number
  image: string
  imageAlt: string
}

interface ImagePuzzleProps {
  imageUrl: string
  gridSize?: number
  onComplete?: () => void
}

export function ImagePuzzle({ imageUrl, gridSize = 3, onComplete }: ImagePuzzleProps) {
  const [tiles, setTiles] = useState<PuzzleTile[]>([])
  const [moves, setMoves] = useState(0)
  const [isComplete, setIsComplete] = useState(false)
  const [selectedTile, setSelectedTile] = useState<number | null>(null)

  // Initialize puzzle tiles
  useEffect(() => {
    const totalTiles = gridSize * gridSize
    const initialTiles = Array.from({ length: totalTiles }, (_, i) => ({
      id: i,
      correctPosition: i,
      currentPosition: i,
      image: imageUrl,
      imageAlt: `Puzzle tile ${i}`,
    }))

    // Shuffle tiles
    const shuffled = [...initialTiles]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i].currentPosition, shuffled[j].currentPosition] = [
        shuffled[j].currentPosition,
        shuffled[i].currentPosition,
      ]
    }

    setTiles(shuffled)
  }, [gridSize, imageUrl])

  // Check if puzzle is complete
  useEffect(() => {
    if (tiles.length === 0) return
    const complete = tiles.every((tile) => tile.currentPosition === tile.correctPosition)
    if (complete && !isComplete) {
      setIsComplete(true)
      onComplete?.()
    }
  }, [tiles, isComplete, onComplete])

  const handleTileClick = (tileId: number) => {
    if (isComplete) return

    if (selectedTile === null) {
      setSelectedTile(tileId)
    } else if (selectedTile === tileId) {
      setSelectedTile(null)
    } else {
      // Swap tiles
      const newTiles = tiles.map((tile) => {
        if (tile.id === selectedTile) {
          return { ...tile, currentPosition: tiles.find((t) => t.id === tileId)?.currentPosition || 0 }
        }
        if (tile.id === tileId) {
          return { ...tile, currentPosition: tiles.find((t) => t.id === selectedTile)?.currentPosition || 0 }
        }
        return tile
      })

      setTiles(newTiles)
      setMoves(moves + 1)
      setSelectedTile(null)
    }
  }

  const handleReset = () => {
    setMoves(0)
    setIsComplete(false)
    setSelectedTile(null)
    const totalTiles = gridSize * gridSize
    const initialTiles = Array.from({ length: totalTiles }, (_, i) => ({
      id: i,
      correctPosition: i,
      currentPosition: i,
      image: imageUrl,
      imageAlt: `Puzzle tile ${i}`,
    }))

    const shuffled = [...initialTiles]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i].currentPosition, shuffled[j].currentPosition] = [
        shuffled[j].currentPosition,
        shuffled[i].currentPosition,
      ]
    }

    setTiles(shuffled)
  }

  const tileSize = 100 / gridSize

  return (
    <div className="flex flex-col items-center justify-center gap-8">
      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <p className="text-2xl font-bold text-gray-800">Moves: {moves}</p>
        {isComplete && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="mt-4"
          >
            <p className="text-3xl font-bold text-pink-500 mb-2">Puzzle Complete! 🎉</p>
            <p className="text-xl text-gray-600">You arranged our beautiful memory in {moves} moves!</p>
          </motion.div>
        )}
      </motion.div>

      {/* Puzzle Grid */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative w-96 h-96 rounded-xl overflow-hidden shadow-2xl"
        style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          boxShadow: '0 0 60px rgba(255, 0, 110, 0.3)',
        }}
      >
        <div
          className="grid h-full w-full gap-1 p-2"
          style={{
            gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
            gridTemplateRows: `repeat(${gridSize}, 1fr)`,
            background: 'rgba(0, 0, 0, 0.3)',
          }}
        >
          {tiles
            .sort((a, b) => a.currentPosition - b.currentPosition)
            .map((tile) => (
              <motion.div
                key={tile.id}
                onClick={() => handleTileClick(tile.id)}
                className={`relative cursor-pointer rounded-lg overflow-hidden border-2 transition-all ${
                  selectedTile === tile.id ? 'border-yellow-400 shadow-lg scale-95' : 'border-gray-300 hover:border-gray-500'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  backgroundImage: `url(${imageUrl})`,
                  backgroundPosition: `${((tile.correctPosition % gridSize) / (gridSize - 1)) * 100}% ${(Math.floor(tile.correctPosition / gridSize) / (gridSize - 1)) * 100}%`,
                  backgroundSize: `${gridSize * 100}% ${gridSize * 100}%`,
                  backgroundRepeat: 'no-repeat',
                }}
              >
                {/* Scrambled effect - rotate tiles randomly */}
                {!isComplete && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-purple-400 to-pink-400 opacity-20"
                    animate={{
                      rotate: [0, 2, -2, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                    }}
                  />
                )}

                {/* Correct tile indicator */}
                {tile.currentPosition === tile.correctPosition && (
                  <motion.div
                    className="absolute inset-0 bg-green-400 opacity-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.3 }}
                  />
                )}
              </motion.div>
            ))}
        </div>
      </motion.div>

      {/* Controls */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex gap-4"
      >
        <button
          onClick={handleReset}
          disabled={isComplete}
          className="px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold rounded-lg hover:shadow-lg transition-all disabled:opacity-50"
        >
          Reset Puzzle
        </button>
      </motion.div>
    </div>
  )
}
