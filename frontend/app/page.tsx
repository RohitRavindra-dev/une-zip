'use client'

import { useState, useCallback, useEffect, useMemo } from 'react'
import Grid from '@/components/Grid'
import { APP_STRINGS, GAME_STRINGS, HEADER_STRINGS, HOW_TO_PLAY_STRINGS } from '@/lib/strings'
import { isValidPathMove } from '@/lib/gameLogic'
import { PathPoint } from '@/types'

const mockPuzzle = {
  gridSize: { rows: 7, cols: 7 },
  checkpointCount: 9,
  gridData: [
    [null, null, 7, null, null, null, null],
    [null, null, 2, null, null, null, null],
    [null, null, 9, null, null, null, null],
    [4, null, 1, null, 3, null, 5],
    [null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null],
  ],
}

function formatTime(seconds: number) {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  const paddedSecs = secs.toString().padStart(2, '0')
  return `${mins}:${paddedSecs}`
}

export default function Home() {
  const [path, setPath] = useState<PathPoint[]>([])
  const [isDrawing, setIsDrawing] = useState(false)
  const [seconds, setSeconds] = useState(0)
  const [howToOpen, setHowToOpen] = useState(true)

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSeconds((prev) => prev + 1)
    }, 1000)

    return () => clearInterval(intervalId)
  }, [])

  const addToPath = useCallback((row: number, col: number) => {
    setPath((prev) => {
      const newPoint = { row, col }

      if (prev.length === 0) {
        const checkpoint = mockPuzzle.gridData[row]?.[col]
        if (checkpoint !== 1) {
          return prev
        }
        setIsDrawing(true)
        return [newPoint]
      }

      if (prev.length >= 2) {
        const previousPoint = prev[prev.length - 2]
        const currentPoint = prev[prev.length - 1]
        if (previousPoint.row === row && previousPoint.col === col) {
          const nextPath = prev.slice(0, prev.length - 1)
          if (nextPath.length === 0) {
            setIsDrawing(false)
          }
          return nextPath
        }
        if (currentPoint.row === row && currentPoint.col === col) {
          return prev
        }
      }

      if (!isValidPathMove(prev, newPoint)) {
        return prev
      }

      return [...prev, newPoint]
    })
  }, [])

  const handleCellClick = useCallback((row: number, col: number) => {
    addToPath(row, col)
  }, [addToPath])

  const handleCellHover = useCallback((row: number, col: number) => {
    if (isDrawing) {
      addToPath(row, col)
    }
  }, [isDrawing, addToPath])

  const handleMouseLeave = useCallback(() => {
    setIsDrawing(false)
  }, [])

  const handleClearPath = useCallback(() => {
    setPath([])
    setIsDrawing(false)
    setSeconds(0)
  }, [])

  const handleUndo = useCallback(() => {
    setPath((prev) => {
      if (prev.length <= 1) {
        setIsDrawing(false)
        return []
      }
      return prev.slice(0, prev.length - 1)
    })
  }, [])

  const formattedTime = useMemo(() => formatTime(seconds), [seconds])

  return (
    <main className="min-h-screen bg-[#f4f2ee]">
      <div className="max-w-3xl mx-auto px-4 py-3 sm:py-4">
        <header className="flex items-center justify-between mb-4 sm:mb-6">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span className="text-lg">&larr;</span>
            <span className="font-medium">{APP_STRINGS.APP_NAME}</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-sm text-gray-700">
              <span className="mr-1">⏱</span>
              <span>{formattedTime}</span>
            </div>
            <button
              onClick={handleClearPath}
              className="hidden sm:inline-flex px-4 py-1.5 rounded-full border border-gray-300 text-sm font-medium bg-white hover:bg-gray-50 transition-colors"
            >
              {HEADER_STRINGS.CLEAR_LABEL}
            </button>
          </div>
        </header>

        <div className="bg-white rounded-3xl shadow-md p-3 sm:p-5">
          <div className="flex justify-between items-center mb-3 sm:mb-4">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
              <span>⏱ {formattedTime}</span>
              <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-gray-100 text-gray-700">
                {HEADER_STRINGS.DIFFICULTY_LABEL} NORMAL
              </span>
            </div>
            <button
              onClick={handleClearPath}
              className="inline-flex sm:hidden px-3 py-1 rounded-full border border-gray-300 text-xs font-medium bg-white hover:bg-gray-50 transition-colors"
            >
              {HEADER_STRINGS.CLEAR_LABEL}
            </button>
          </div>

          <div className="flex justify-center">
            <Grid
              gridSize={mockPuzzle.gridSize}
              gridData={mockPuzzle.gridData}
              path={path}
              onCellClick={handleCellClick}
              onCellHover={handleCellHover}
              onMouseLeave={handleMouseLeave}
            />
          </div>

          <div className="mt-3 sm:mt-4 flex gap-3">
            <button
              onClick={handleUndo}
              className="flex-1 px-4 py-2 rounded-full bg-gray-100 text-sm font-medium text-gray-700 border border-gray-200 hover:bg-gray-200 transition-colors"
              disabled={path.length === 0}
            >
              {GAME_STRINGS.UNDO_LABEL}
            </button>
            <button
              className="flex-1 px-4 py-2 rounded-full bg-gray-100 text-sm font-medium text-gray-400 border border-gray-200 cursor-not-allowed"
            >
              {GAME_STRINGS.HINT_LABEL}
            </button>
          </div>
        </div>

        <section className="mt-4 sm:mt-6">
          <button
            onClick={() => setHowToOpen((open) => !open)}
            className="w-full flex items-center justify-between px-4 py-3 bg-white rounded-t-2xl shadow-sm text-sm font-medium text-gray-800"
          >
            <span>{HOW_TO_PLAY_STRINGS.TITLE}</span>
            <span className="text-lg">{howToOpen ? '▴' : '▾'}</span>
          </button>
          {howToOpen && (
            <div className="bg-white rounded-b-2xl shadow-sm px-4 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <span className="inline-flex h-7 w-7 rounded-full bg-black text-white text-xs items-center justify-center">
                    1
                  </span>
                  <span className="inline-flex h-7 w-7 rounded-full bg-black text-white text-xs items-center justify-center -ml-1">
                    2
                  </span>
                  <span className="inline-flex h-7 w-7 rounded-full bg-black text-white text-xs items-center justify-center -ml-1">
                    3
                  </span>
                </div>
                <div>
                  <div className="font-medium">
                    {HOW_TO_PLAY_STRINGS.CONNECT_IN_ORDER_TITLE}
                  </div>
                  <div className="text-gray-600 text-xs sm:text-sm">
                    {HOW_TO_PLAY_STRINGS.CONNECT_IN_ORDER_DESC}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-xl border border-gray-300 flex items-center justify-center bg-gradient-to-br from-purple-500 to-fuchsia-500 text-white text-2xl">
                  ∪∩
                </div>
                <div>
                  <div className="font-medium">
                    {HOW_TO_PLAY_STRINGS.FILL_EVERY_CELL_TITLE}
                  </div>
                  <div className="text-gray-600 text-xs sm:text-sm">
                    {HOW_TO_PLAY_STRINGS.FILL_EVERY_CELL_DESC}
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
