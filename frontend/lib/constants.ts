export const GRID_CONFIG = {
  CELL_SIZE: 48,
  GAP: 2,
  MIN_CELL_SIZE: 30,
  MAX_CELL_SIZE: 60,
} as const

export const GAME_CONFIG = {
  DEFAULT_GRID_SIZE: { rows: 5, cols: 5 },
  DEFAULT_CHECKPOINT_COUNT: 3,
} as const

export const PATH_COLORS = {
  DEFAULT: 'bg-blue-200',
  ACTIVE: 'bg-blue-300',
  START: 'ring-green-500',
  END: 'ring-red-500',
} as const

export const API_ENDPOINTS = {
  PUZZLES_TODAY: '/api/puzzles/today',
  GAME_SUBMIT: '/api/game/submit',
  LEADERBOARD: '/api/leaderboard',
} as const
