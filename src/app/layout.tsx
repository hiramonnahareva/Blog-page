// src/app/layout.tsx
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: { default: 'CODEFORM — Development Studio', template: '%s | CODEFORM' },
  description: 'Full-stack development studio building digital products, APIs and ready-to-ship templates.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
