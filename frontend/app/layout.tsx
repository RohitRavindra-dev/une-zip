import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Une-Zip',
  description: 'A daily puzzle game where you connect checkpoints',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
