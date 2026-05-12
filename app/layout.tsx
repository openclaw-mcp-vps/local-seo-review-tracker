import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Local SEO Review Tracker — Monitor Competitor Google Reviews',
  description: 'Track Google My Business reviews for local competitors, get alerts on new reviews, and analyze sentiment trends. Perfect for local business owners and marketing agencies.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="962a4bcf-496c-4747-84a8-b568e09b8891"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
