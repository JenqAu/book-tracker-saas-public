import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Book Tracker - Manage Your Reading List',
  description: 'Track your books, manage your reading list, and discover new favorites. A modern SaaS application for book lovers.',
  keywords: ['books', 'reading', 'tracker', 'library', 'book management'],
  authors: [{ name: 'Book Tracker Team' }],
  creator: 'Book Tracker',
  publisher: 'Book Tracker',
  openGraph: {
    title: 'Book Tracker - Manage Your Reading List',
    description: 'Track your books, manage your reading list, and discover new favorites.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
