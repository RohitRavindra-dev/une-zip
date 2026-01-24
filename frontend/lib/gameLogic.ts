import { PathPoint } from '@/types'

export function isAdjacent(point1: PathPoint, point2: PathPoint): boolean {
  const rowDiff = Math.abs(point1.row - point2.row)
  const colDiff = Math.abs(point1.col - point2.col)
  return (rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1)
}

export function isPathContinuous(path: PathPoint[]): boolean {
  if (path.length <= 1) return true

  for (let i = 1; i < path.length; i++) {
    if (!isAdjacent(path[i - 1], path[i])) {
      return false
    }
  }
  return true
}

export function hasNoDuplicates(path: PathPoint[]): boolean {
  const seen = new Set<string>()
  for (const point of path) {
    const key = `${point.row},${point.col}`
    if (seen.has(key)) {
      return false
    }
    seen.add(key)
  }
  return true
}

export function isValidPathMove(
  currentPath: PathPoint[],
  newPoint: PathPoint
): boolean {
  if (currentPath.length === 0) return true

  const lastPoint = currentPath[currentPath.length - 1]
  return isAdjacent(lastPoint, newPoint) && 
         !currentPath.some(p => p.row === newPoint.row && p.col === newPoint.col)
}
