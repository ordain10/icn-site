import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-deepBlue text-white">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-xl font-bold">ICN</h1>
        <nav className="space-x-4">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/platforms">Platforms</Link>
          <Link href="/services">Services</Link>
          <Link href="/newsroom">Newsroom</Link>
          <Link href="/careers">Careers</Link>
          <Link href="/partnerships">Partnerships</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </header>
  )
}
