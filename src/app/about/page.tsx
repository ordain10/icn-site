import { InformationCircleIcon } from '@heroicons/react/24/outline'

export default function Page() {
  return (
    <div className="fade-in max-w-4xl mx-auto py-16 px-6 flex flex-col items-center text-center">
      <InformationCircleIcon className="h-16 w-16 text-deepBlue mb-6" />
      <h1 className="text-4xl font-bold text-deepBlue mb-6">About ICN</h1>
      <p className="text-lg text-gray-700 mb-4">
        InfoCurrent Network (ICN) is a Zimbabwe‑based platform dedicated to empowering minds, bridging knowledge, and shaping societies.
      </p>
      <p className="text-lg text-gray-700 mb-4">
        Our vision is to be the leading African hub for knowledge exchange, innovation, and cultural storytelling.
      </p>
      <p className="text-lg text-gray-700">
        From live broadcasting to e‑learning, from investigative journalism to community engagement, ICN delivers value that resonates locally and globally.
      </p>
    </div>
  )
}
