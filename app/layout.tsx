import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'First $1000: No Audience, No Marketing (Hinglish Guide)',
  description: 'Reality-based Hinglish guide + calculator + tracker to hit your first $1000 online without audience or marketing.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900">
        <header className="border-b sticky top-0 z-10 bg-white/80 backdrop-blur">
          <nav className="mx-auto max-w-5xl px-4 py-3 flex items-center gap-4">
            <a href="/" className="font-bold text-brand-700">$1000 Hinglish Playbook</a>
            <div className="ml-auto flex gap-4 text-sm">
              <a href="/plan" className="hover:text-brand-700">30-Day Plan</a>
              <a href="/platforms" className="hover:text-brand-700">Platforms</a>
              <a href="/calculator" className="hover:text-brand-700">Calculator</a>
              <a href="/tools" className="hover:text-brand-700">Tools</a>
            </div>
          </nav>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        <footer className="mx-auto max-w-5xl px-4 py-10 text-sm text-gray-500">
          <p>Hinglish, realistic, and action-first. No audience, no marketing, no selling.</p>
        </footer>
      </body>
    </html>
  )
}
