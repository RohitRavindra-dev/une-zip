'use client'

import { GRID_CONFIG, PATH_COLORS } from '@/lib/constants'

interface GridProps {
  gridSize: { rows: number; cols: number }
  gridData: (number | null)[][]
  path?: Array<{ row: number; col: number }>
  onCellClick?: (row: number, col: number) => void
  onCellHover?: (row: number, col: number) => void
  onMouseLeave?: () => void
}

export default function Grid({
  gridSize,
  gridData,
  path = [],
  onCellClick,
  onCellHover,
  onMouseLeave,
}: GridProps) {
  const { CELL_SIZE, GAP } = GRID_CONFIG

  return (
    <div className="flex justify-center items-center p-2 sm:p-4">
      <div
        className="grid bg-[#e4e6eb] p-3 rounded-3xl shadow-inner"
        onMouseLeave={onMouseLeave}
        style={{
          gridTemplateColumns: `repeat(${gridSize.cols}, ${CELL_SIZE}px)`,
          gridTemplateRows: `repeat(${gridSize.rows}, ${CELL_SIZE}px)`,
          gap: `${GAP}px`,
        }}
      >
        {Array.from({ length: gridSize.rows }).map((_, row) =>
          Array.from({ length: gridSize.cols }).map((_, col) => {
            const checkpoint = gridData[row]?.[col] ?? null
            const isInPath = path.some((p) => p.row === row && p.col === col)
            const isPathStart =
              path.length > 0 && path[0].row === row && path[0].col === col
            const isPathEnd =
              path.length > 0 &&
              path[path.length - 1].row === row &&
              path[path.length - 1].col === col

            return (
              <button
                key={`${row}-${col}`}
                type="button"
                onClick={() => onCellClick?.(row, col)}
                onMouseEnter={() => onCellHover?.(row, col)}
                className={`
                  relative flex items-center justify-center
                  rounded-lg transition-all duration-150
                  border border-gray-200
                  ${
                    isInPath
                      ? 'bg-gradient-to-br from-sky-400 to-blue-500'
                      : 'bg-white hover:bg-gray-50'
                  }
                  ${
                    isPathStart || isPathEnd
                      ? 'shadow-[0_0_0_3px_rgba(59,130,246,0.5)]'
                      : ''
                  }
                  ${checkpoint ? 'cursor-pointer' : 'cursor-crosshair'}
                  active:scale-95
                `}
                style={{
                  width: `${CELL_SIZE}px`,
                  height: `${CELL_SIZE}px`,
                }}
              >
                {isInPath && (
                  <div
                    className={`absolute inset-1 rounded-full ${
                      isPathStart || isPathEnd
                        ? 'bg-gradient-to-br from-sky-500 to-blue-600'
                        : 'bg-gradient-to-br from-sky-300 to-blue-400'
                    }`}
                  />
                )}
                {checkpoint && (
                  <span
                    className="
                      relative inline-flex h-8 w-8 items-center justify-center
                      rounded-full bg-black text-white text-sm font-semibold
                      shadow-md select-none
                    "
                  >
                    {checkpoint}
                  </span>
                )}
              </button>
            )
          })
        )}
      </div>
    </div>
  )
}
