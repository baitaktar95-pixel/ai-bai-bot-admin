import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI_Bai_Bot Admin',
  description: 'Admin panel for AI_Bai_Bot',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <script src="https://telegram.org/js/telegram-web-app.js"></script>
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
