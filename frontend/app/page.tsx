'use client'

import Grid from '@/components/Grid'

const mockPuzzle = {
  gridSize: { rows: 5, cols: 5 },
  checkpointCount: 3,
  gridData: [
    [1, null, null, null, null],
    [null, null, null, null, null],
    [null, null, 2, null, null],
    [null, null, null, null, null],
    [null, null, null, null, 3],
  ],
}

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center mb-8">Une-Zip</h1>
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-6">
            <Grid
              gridSize={mockPuzzle.gridSize}
              gridData={mockPuzzle.gridData}
            />
          </div>
        </div>
      </div>
    </main>
  )
}
