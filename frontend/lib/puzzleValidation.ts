import { PathPoint } from '@/types'

export function isPuzzleComplete(
  path: PathPoint[],
  gridSize: { rows: number; cols: number },
  checkpointCount: number,
  gridData: (number | null)[][]
): boolean {
  if (path.length === 0) return false

  const totalCells = gridSize.rows * gridSize.cols
  if (path.length !== totalCells) return false

  const lastPoint = path[path.length - 1]
  const lastCheckpoint = gridData[lastPoint.row]?.[lastPoint.col]
  if (lastCheckpoint !== checkpointCount) return false

  const visitedCheckpoints = new Set<number>()
  for (const point of path) {
    const checkpoint = gridData[point.row]?.[point.col]
    if (checkpoint !== null) {
      visitedCheckpoints.add(checkpoint)
    }
  }

  for (let i = 1; i <= checkpointCount; i++) {
    if (!visitedCheckpoints.has(i)) {
      return false
    }
  }

  return true
}
