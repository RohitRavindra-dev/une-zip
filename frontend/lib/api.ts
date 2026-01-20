const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

export async function fetchTodayPuzzle(): Promise<any> {
  const response = await fetch(`${API_URL}/api/puzzles/today`)
  if (!response.ok) {
    throw new Error('Failed to fetch puzzle')
  }
  return response.json()
}

export async function submitGame(data: {
  puzzleId: string
  username: string
  path: Array<{ row: number; col: number }>
  completionTime: number
  country?: string
  email?: string
  company?: string
}): Promise<any> {
  const response = await fetch(`${API_URL}/api/game/submit`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })
  if (!response.ok) {
    throw new Error('Failed to submit game')
  }
  return response.json()
}

export async function fetchLeaderboard(puzzleId: string, limit: number = 10): Promise<any> {
  const response = await fetch(`${API_URL}/api/leaderboard?puzzleId=${puzzleId}&limit=${limit}`)
  if (!response.ok) {
    throw new Error('Failed to fetch leaderboard')
  }
  return response.json()
}
