import { TvIcon, NewspaperIcon, AcademicCapIcon, VideoCameraIcon, ChatBubbleLeftRightIcon, PlayCircleIcon } from '@heroicons/react/24/outline'

export default function Page() {
  const platforms = [
    { name: 'ICN TV', icon: TvIcon, desc: 'Live and on‑demand programming that informs, educates, and inspires.' },
    { name: 'ICN Newsroom', icon: NewspaperIcon, desc: 'Breaking news, in‑depth analysis, and investigative reporting.' },
    { name: 'ICN Learn', icon: AcademicCapIcon, desc: 'Accessible online courses and training for growth.' },
    { name: 'ICN Studios', icon: VideoCameraIcon, desc: 'Creative production for documentaries, podcasts, and branded content.' },
    { name: 'ICN Talks', icon: ChatBubbleLeftRightIcon, desc: 'Conversations with thought leaders and innovators.' },
    { name: 'ICN Live', icon: PlayCircleIcon, desc: 'Real‑time coverage of events and cultural moments.' }
  ]

  return (
    <div className="fade-in max-w-6xl mx-auto py-16 px-6 grid md:grid-cols-3 gap-8">
      {platforms.map((p) => (
        <div key={p.name} className="bg-coolGray p-6 rounded shadow flex flex-col items-center text-center hover:bg-gold hover:text-white transition group">
          <p.icon className="h-12 w-12 mb-4 text-deepBlue group-hover:text-white transition-colors" />
          <h2 className="font-bold mb-2">{p.name}</h2>
          <p className="text-sm">{p.desc}</p>
        </div>
      ))}
    </div>
  )
}
