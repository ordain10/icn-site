import './globals.css'
import Link from 'next/link'

export const metadata = {
  title: 'ICN',
  description: 'Empowering Minds. Bridging Knowledge. Shaping Societies.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="text-gray-900">
        {/* Global pastel gradient background */}
        <div
          className="fixed inset-0 -z-10 bg-gradient-to-b from-[#A7D8F0] via-[#B8E3D0] via-[#6CC5C6] to-[#C8B8E3] bg-fixed"
          aria-hidden="true"
        />

        {/* Header */}
        <header className="bg-deepBlue/85 backdrop-blur-sm text-white py-4 sticky top-0 z-50 shadow-md">
          <nav className="max-w-6xl mx-auto flex justify-between items-center px-4">
            <div className="font-bold text-xl tracking-wide">ICN</div>
            <ul className="flex space-x-6">
              {[
                ['Home', '/'],
                ['About', '/about'],
                ['Platforms', '/platforms'],
                ['Services', '/services'],
                ['Newsroom', '/newsroom'],
                ['Careers', '/careers'],
                ['Partnerships', '/partnerships'],
                ['Contact', '/contact'],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="hover:text-gold transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        {/* Main content */}
        <main className="min-h-screen max-w-6xl mx-auto px-4 py-16 space-y-20">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-deepBlue text-white py-8 mt-16">
          <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm">&copy; {new Date().getFullYear()} ICN. All rights reserved.</p>
            <ul className="flex space-x-4">
              <li><Link href="/privacy" className="hover:text-gold transition-colors">Privacy</Link></li>
              <li><Link href="/terms" className="hover:text-gold transition-colors">Terms</Link></li>
            </ul>
          </div>
        </footer>
      </body>
    </html>
  )
}
