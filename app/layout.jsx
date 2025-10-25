export const metadata = {
  title: 'Pet Market',
  description: 'Simple Latvian pet marketplace',
}

import './globals.css'
import Link from 'next/link'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b bg-white">
          <nav className="container py-4 flex gap-4 items-center">
            <Link href="/" className="font-semibold">PetMarket</Link>
            <div className="ml-auto flex gap-3">
              <Link href="/post" className="btn">Post</Link>
              <Link href="/report" className="text-sm">Report</Link>
            </div>
          </nav>
        </header>
        <main className="container py-6">{children}</main>
        <footer className="container py-10 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} PetMarket — classifieds only.
        </footer>
      </body>
    </html>
  )
}

