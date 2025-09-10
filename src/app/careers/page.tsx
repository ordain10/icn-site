import { BriefcaseIcon } from '@heroicons/react/24/outline'

export default function Page() {
  return (
    <div className="fade-in max-w-4xl mx-auto py-16 px-6 flex flex-col items-center text-center">
      <BriefcaseIcon className="h-16 w-16 text-deepBlue mb-6" />
      <h1 className="text-4xl font-bold text-deepBlue mb-6">Careers at ICN</h1>
      <p className="text-lg text-gray-700 mb-4">
        Join a team passionate about media, education, and innovation.
      </p>
      <p className="text-lg text-gray-700">
        Whether you’re a journalist, educator, producer, or tech specialist, there’s a place for you to make an impact.
      </p>
    </div>
  )
}
