'use client'

import { useState, useCallback, useEffect, useMemo } from 'react'
import Grid from '@/components/Grid'
import { APP_STRINGS, GAME_STRINGS, HEADER_STRINGS, HOW_TO_PLAY_STRINGS } from '@/lib/strings'
import { isValidPathMove, isAdjacent } from '@/lib/gameLogic'
import { isPuzzleComplete } from '@/lib/puzzleValidation'
import { useGameStore } from '@/store/gameStore'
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
  const {
    path,
    isDrawing,
    isTimerRunning,
    seconds,
    isCompleted,
    setPath,
    setIsDrawing,
    startTimer,
    pauseTimer,
    incrementSeconds,
    setCompleted,
    resetGame,
  } = useGameStore()

  const [howToOpen, setHowToOpen] = useState(true)

  useEffect(() => {
    if (!isTimerRunning || isCompleted) return

    const intervalId = setInterval(() => {
      incrementSeconds()
    }, 1000)

    return () => clearInterval(intervalId)
  }, [isTimerRunning, isCompleted, incrementSeconds])

  useEffect(() => {
    if (path.length > 0 && !isCompleted) {
      const completed = isPuzzleComplete(
        path,
        mockPuzzle.gridSize,
        mockPuzzle.checkpointCount,
        mockPuzzle.gridData
      )
      if (completed) {
        setCompleted(true)
        pauseTimer()
      }
    }
  }, [path, isCompleted, setCompleted, pauseTimer])

  const addToPath = useCallback((row: number, col: number): boolean => {
    let wasAdded = false
    const newPoint = { row, col }

    if (path.length === 0) {
      const checkpoint = mockPuzzle.gridData[row]?.[col]
      if (checkpoint !== 1) {
        return false
      }
      setPath([newPoint])
      setIsDrawing(true)
      startTimer()
      return true
    }

    if (path.length >= 2) {
      const previousPoint = path[path.length - 2]
      const currentPoint = path[path.length - 1]
      if (previousPoint.row === row && previousPoint.col === col) {
        const nextPath = path.slice(0, path.length - 1)
        setPath(nextPath)
        if (nextPath.length === 0) {
          setIsDrawing(false)
        }
        return false
      }
      if (currentPoint.row === row && currentPoint.col === col) {
        return false
      }
    }

    if (!isValidPathMove(path, newPoint)) {
      return false
    }

    const newPath = [...path, newPoint]
    setPath(newPath)
    wasAdded = true
    return true
  }, [path, setPath, setIsDrawing, startTimer])

  const handleCellClick = useCallback((row: number, col: number) => {
    const wasAdded = addToPath(row, col)
    if (wasAdded) {
      setIsDrawing(true)
    }
  }, [addToPath])

  const handleCellHover = useCallback((row: number, col: number) => {
    if (isDrawing) {
      addToPath(row, col)
    } else if (path.length > 0) {
      const lastPoint = path[path.length - 1]
      if (isAdjacent(lastPoint, { row, col })) {
        setIsDrawing(true)
        addToPath(row, col)
      }
    }
  }, [isDrawing, addToPath, path])

  const handleMouseLeave = useCallback(() => {
    setIsDrawing(false)
  }, [])

  const handleTouchStart = useCallback((row: number, col: number) => {
    const wasAdded = addToPath(row, col)
    if (wasAdded) {
      setIsDrawing(true)
    }
  }, [addToPath])

  const handleTouchMove = useCallback((row: number, col: number) => {
    if (isDrawing) {
      addToPath(row, col)
    }
  }, [isDrawing, addToPath])

  const handleTouchEnd = useCallback(() => {
    setIsDrawing(false)
  }, [])

  const handleClearPath = useCallback(() => {
    setPath([])
    setIsDrawing(false)
    resetGame()
  }, [setPath, setIsDrawing, resetGame])

  const handleUndo = useCallback(() => {
    if (path.length <= 1) {
      setPath([])
      setIsDrawing(false)
    } else {
      setPath(path.slice(0, path.length - 1))
    }
  }, [path, setPath, setIsDrawing])

  const formattedTime = useMemo(() => formatTime(seconds), [seconds])

  return (
    <main className="min-h-screen bg-[#f4f2ee]">
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-3xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              {APP_STRINGS.APP_NAME}
            </h1>
            <div className="flex-1 flex justify-center items-center">
              <div className="px-4 py-2 rounded-full bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200">
                <div className="text-xl sm:text-2xl font-bold text-gray-900">
                  <span className="mr-2">⏱</span>
                  <span>{formattedTime}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center">
              <button
                onClick={handleClearPath}
                className="hidden sm:inline-flex px-4 py-1.5 rounded-full border border-gray-300 text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
              >
                {HEADER_STRINGS.CLEAR_LABEL}
              </button>
            </div>
          </div>
        </div>
      </header>
      <div className="max-w-3xl mx-auto px-4 py-2 sm:py-3">

        <div className="bg-white rounded-3xl shadow-md p-2 sm:p-4 overflow-hidden">
          <div className="flex justify-center mb-2 sm:mb-3">
            <button
              onClick={handleClearPath}
              className="inline-flex sm:hidden px-3 py-1 rounded-full border border-gray-300 text-xs font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
            >
              {HEADER_STRINGS.CLEAR_LABEL}
            </button>
          </div>

          <div className="flex justify-center overflow-x-auto -mx-2 sm:-mx-4">
            <Grid
              gridSize={mockPuzzle.gridSize}
              gridData={mockPuzzle.gridData}
              path={path}
              onCellClick={handleCellClick}
              onCellHover={handleCellHover}
              onMouseLeave={handleMouseLeave}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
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
                <div className="flex items-center gap-3 relative">
                  <span className="inline-flex h-8 w-8 rounded-full bg-black text-white text-sm font-semibold items-center justify-center relative z-10">
                    1
                  </span>
                  <div className="h-1 w-6 bg-green-500 rounded-full"></div>
                  <span className="inline-flex h-8 w-8 rounded-full bg-black text-white text-sm font-semibold items-center justify-center relative z-10">
                    2
                  </span>
                  <div className="h-1 w-6 bg-green-500 rounded-full"></div>
                  <span className="inline-flex h-8 w-8 rounded-full bg-black text-white text-sm font-semibold items-center justify-center relative z-10">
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
                <div className="h-12 w-12 rounded-xl border border-gray-300 flex items-center justify-center bg-gray-50 p-2">
                  <svg viewBox="0 0 24 24" fill="none" className="w-full h-full text-gray-700">
                    <rect x="2" y="2" width="4" height="4" fill="currentColor" rx="0.5"/>
                    <rect x="8" y="2" width="4" height="4" fill="currentColor" rx="0.5"/>
                    <rect x="14" y="2" width="4" height="4" fill="currentColor" rx="0.5"/>
                    <rect x="20" y="2" width="4" height="4" fill="currentColor" rx="0.5"/>
                    <rect x="2" y="8" width="4" height="4" fill="currentColor" rx="0.5"/>
                    <rect x="8" y="8" width="4" height="4" fill="currentColor" rx="0.5"/>
                    <rect x="14" y="8" width="4" height="4" fill="currentColor" rx="0.5"/>
                    <rect x="20" y="8" width="4" height="4" fill="currentColor" rx="0.5"/>
                    <rect x="2" y="14" width="4" height="4" fill="currentColor" rx="0.5"/>
                    <rect x="8" y="14" width="4" height="4" fill="currentColor" rx="0.5"/>
                    <rect x="14" y="14" width="4" height="4" fill="currentColor" rx="0.5"/>
                    <rect x="20" y="14" width="4" height="4" fill="currentColor" rx="0.5"/>
                    <rect x="2" y="20" width="4" height="4" fill="currentColor" rx="0.5"/>
                    <rect x="8" y="20" width="4" height="4" fill="currentColor" rx="0.5"/>
                    <rect x="14" y="20" width="4" height="4" fill="currentColor" rx="0.5"/>
                    <rect x="20" y="20" width="4" height="4" fill="currentColor" rx="0.5"/>
                    <path d="M4 4 L8 4 L8 8 L12 8 L12 12 L16 12 L16 16 L20 16" stroke="#10b981" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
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
