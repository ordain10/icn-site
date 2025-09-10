import Link from 'next/link'
import { TvIcon, NewspaperIcon, AcademicCapIcon, VideoCameraIcon, ChatBubbleLeftRightIcon, PlayCircleIcon } from '@heroicons/react/24/outline'
import { FilmIcon, UsersIcon } from '@heroicons/react/24/outline'

export default function Home() {
  return (
    <div>

      {/* Hero Section */}
      <section className="bg-deepBlue text-white text-center py-20 px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Empowering Minds. Bridging Knowledge. Shaping Societies.
        </h1>
        <div className="space-x-4">
          <Link href="/platforms">
            <button className="bg-transparent border border-white text-white px-4 py-2 rounded hover:bg-white/20 transition">
              Watch Live
            </button>
          </Link>
          <Link href="/platforms">
            <button className="bg-transparent border border-white text-white px-4 py-2 rounded hover:bg-white/20 transition">
              Join ICN Learn
            </button>
          </Link>
          <Link href="/newsroom">
            <button className="bg-transparent border border-white text-white px-4 py-2 rounded hover:bg-white/20 transition">
              Explore Newsroom
            </button>
          </Link>
        </div>
      </section>

      {/* Quick Access Grid */}
      <section className="grid grid-cols-2 md:grid-cols-3 gap-4 p-8 max-w-6xl mx-auto">
        {[
          { name: 'ICN TV', icon: TvIcon, link: '/platforms' },
          { name: 'ICN Newsroom', icon: NewspaperIcon, link: '/newsroom' },
          { name: 'ICN Learn', icon: AcademicCapIcon, link: '/platforms' },
          { name: 'ICN Studios', icon: VideoCameraIcon, link: '/platforms' },
          { name: 'ICN Talks', icon: ChatBubbleLeftRightIcon, link: '/platforms' },
          { name: 'ICN Live', icon: PlayCircleIcon, link: '/platforms' }
        ].map((item) => (
          <Link key={item.name} href={item.link}>
            <div className="bg-coolGray p-6 text-center rounded shadow hover:bg-gold hover:text-white cursor-pointer transition flex flex-col items-center group">
              <item.icon className="h-12 w-12 mb-3 text-deepBlue group-hover:text-white transition-colors" />
              <span className="font-medium">{item.name}</span>
            </div>
          </Link>
        ))}
      </section>

      {/* Vision & Mission */}
      <section className="bg-white py-16 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-3xl font-bold text-deepBlue mb-4">Our Vision</h2>
          <p className="mb-6">
            To be the leading African platform for knowledge exchange, innovation, and cultural storytelling.
          </p>
          <h2 className="text-3xl font-bold text-deepBlue mb-4">Our Mission</h2>
          <p>
            We connect people, ideas, and opportunities through media, education, and technology — empowering communities to thrive.
          </p>
        </div>
        <div className="bg-coolGray h-64 rounded shadow flex items-center justify-center">
          <span className="text-deepBlue font-bold">[ Vision Image Placeholder ]</span>
        </div>
      </section>

      {/* Featured Content */}
      <section className="bg-coolGray py-16 px-6">
        <h2 className="text-3xl font-bold text-center text-deepBlue mb-10">Featured Content</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-white rounded shadow p-4">
            <div className="h-40 bg-gray-300 mb-4"></div>
            <h3 className="font-bold mb-2">Documentary: Voices of Africa</h3>
            <p className="text-sm">A journey through the untold stories shaping our continent.</p>
          </div>
          <div className="bg-white rounded shadow p-4">
            <div className="h-40 bg-gray-300 mb-4"></div>
            <h3 className="font-bold mb-2">ICN Learn: Digital Skills</h3>
            <p className="text-sm">Empowering youth with the tools for tomorrow’s economy.</p>
          </div>
          <div className="bg-white rounded shadow p-4">
            <div className="h-40 bg-gray-300 mb-4"></div>
            <h3 className="font-bold mb-2">Newsroom Spotlight</h3>
            <p className="text-sm">Breaking stories and in‑depth analysis from across Africa.</p>
          </div>
        </div>
      </section>

      {/* Strategic Pillars */}

      <section className="bg-white py-16 px-6">
        <h2 className="text-3xl font-bold text-center text-deepBlue mb-10">Our Strategic Pillars</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { title: 'Media Excellence', desc: 'Producing high‑quality, impactful content.', icon: FilmIcon },
            { title: 'Education Access', desc: 'Making learning resources available to all.', icon: AcademicCapIcon },
            { title: 'Community Engagement', desc: 'Building strong, informed, and connected communities.', icon: UsersIcon }
          ].map((pillar) => (
            <div key={pillar.title} className="p-6 bg-coolGray rounded shadow hover:bg-gold hover:text-white transition flex flex-col items-center text-center group">
              <pillar.icon className="h-12 w-12 mb-3 text-deepBlue group-hover:text-white transition-colors" />
              <h3 className="font-bold mb-2">{pillar.title}</h3>
              <p className="text-sm">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Join the Movement CTA */}
      <section className="bg-deepBlue text-white text-center py-16 px-6">
        <h2 className="text-3xl font-bold mb-4">Join the Movement</h2>
        <p className="mb-6">Be part of Africa’s transformation through knowledge, media, and innovation.</p>
        <button className="bg-vibrantRed px-6 py-3 rounded hover:opacity-90">Get Involved</button>
      </section>

    </div>
  )
}
