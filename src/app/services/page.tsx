import { Cog6ToothIcon } from '@heroicons/react/24/outline'

export default function Page() {
  const services = [
    'Broadcast and live streaming production',
    'Content creation and storytelling',
    'Educational program design and delivery',
    'Media training and consultancy',
    'Event coverage and promotion'
  ]

  return (
    <div className="fade-in max-w-4xl mx-auto py-16 px-6 text-center">
      <Cog6ToothIcon className="h-16 w-16 text-deepBlue mb-6" />
      <h1 className="text-4xl font-bold text-deepBlue mb-6">Our Services</h1>
      <ul className="list-disc list-inside space-y-2 text-lg text-gray-700 text-left inline-block">
        {services.map((s) => <li key={s}>{s}</li>)}
      </ul>
    </div>
  )
}
