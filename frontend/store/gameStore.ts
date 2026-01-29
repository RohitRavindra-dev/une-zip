import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { PathPoint } from '@/types'

interface GameState {
  path: PathPoint[]
  isDrawing: boolean
  isTimerRunning: boolean
  seconds: number
  isCompleted: boolean
  startTime: number | null
  setPath: (path: PathPoint[]) => void
  addToPath: (point: PathPoint) => void
  setIsDrawing: (isDrawing: boolean) => void
  startTimer: () => void
  pauseTimer: () => void
  resetTimer: () => void
  incrementSeconds: () => void
  setCompleted: (completed: boolean) => void
  resetGame: () => void
}

export const useGameStore = create<GameState>()(
  persist(
    (set) => ({
      path: [],
      isDrawing: false,
      isTimerRunning: false,
      seconds: 0,
      isCompleted: false,
      startTime: null,
      setPath: (path) => set({ path }),
      addToPath: (point) =>
        set((state) => ({
          path: [...state.path, point],
        })),
      setIsDrawing: (isDrawing) => set({ isDrawing }),
      startTimer: () =>
        set((state) => {
          if (!state.isTimerRunning && !state.isCompleted) {
            return {
              isTimerRunning: true,
              startTime: state.startTime || Date.now(),
            }
          }
          return state
        }),
      pauseTimer: () => set({ isTimerRunning: false }),
      resetTimer: () =>
        set({
          seconds: 0,
          isTimerRunning: false,
          startTime: null,
        }),
      incrementSeconds: () =>
        set((state) => ({
          seconds: state.seconds + 1,
        })),
      setCompleted: (completed) =>
        set({
          isCompleted: completed,
          isTimerRunning: !completed,
        }),
      resetGame: () =>
        set({
          path: [],
          isDrawing: false,
          isCompleted: false,
          isTimerRunning: false,
        }),
    }),
    {
      name: 'une-zip-game-storage',
      partialize: (state) => ({
        seconds: state.seconds,
        startTime: state.startTime,
        isTimerRunning: state.isTimerRunning,
      }),
    }
  )
)
