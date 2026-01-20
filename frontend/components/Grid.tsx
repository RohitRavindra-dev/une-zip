'use client'

interface GridProps {
  gridSize: { rows: number; cols: number }
  gridData: (number | null)[][]
  path?: Array<{ row: number; col: number }>
}

export default function Grid({ gridSize, gridData, path = [] }: GridProps) {
  const cellSize = 40
  const gap = 2

  return (
    <div className="flex justify-center items-center p-4">
      <div
        className="grid bg-gray-200 p-2 rounded"
        style={{
          gridTemplateColumns: `repeat(${gridSize.cols}, ${cellSize}px)`,
          gridTemplateRows: `repeat(${gridSize.rows}, ${cellSize}px)`,
          gap: `${gap}px`,
        }}
      >
        {Array.from({ length: gridSize.rows }).map((_, row) =>
          Array.from({ length: gridSize.cols }).map((_, col) => {
            const checkpoint = gridData[row]?.[col] ?? null
            const isInPath = path.some((p) => p.row === row && p.col === col)
            const isPathStart = path.length > 0 && path[0].row === row && path[0].col === col
            const isPathEnd = path.length > 0 && path[path.length - 1].row === row && path[path.length - 1].col === col

            return (
              <div
                key={`${row}-${col}`}
                className={`
                  flex items-center justify-center
                  rounded
                  ${isInPath ? 'bg-blue-200' : 'bg-white'}
                  ${isPathStart ? 'ring-2 ring-green-500' : ''}
                  ${isPathEnd ? 'ring-2 ring-red-500' : ''}
                  ${isInPath && !checkpoint ? 'bg-blue-300' : ''}
                `}
                style={{
                  width: `${cellSize}px`,
                  height: `${cellSize}px`,
                }}
              >
                {checkpoint && (
                  <span className="text-lg font-bold text-gray-800">
                    {checkpoint}
                  </span>
                )}
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
