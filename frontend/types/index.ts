export interface GridCell {
  row: number
  col: number
  checkpoint?: number
}

export interface Puzzle {
  id: string
  gridSize: {
    rows: number
    cols: number
  }
  checkpointCount: number
  gridData: (number | null)[][]
}

export interface PathPoint {
  row: number
  col: number
}
