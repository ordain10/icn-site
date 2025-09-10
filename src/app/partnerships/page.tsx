import { HandshakeIcon } from '@heroicons/react/24/outline'

export default function Page() {
  return (
    <div className="fade-in max-w-4xl mx-auto py-16 px-6 flex flex-col items-center text-center">
      <HandshakeIcon className="h-16 w-16 text-deepBlue mb-6" />
      <h1 className="text-4xl font-bold text-deepBlue mb-6">Partnerships</h1>
      <p className="text-lg text-gray-700 mb-4">
        We work with NGOs, educational institutions, media houses, and private sector partners to amplify impact.
      </p>
      <p className="text-lg text-gray-700">
        Together, we can create programs, campaigns, and content that drive positive change across Africa.
      </p>
    </div>
  )
}
