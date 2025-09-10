import { NewspaperIcon } from '@heroicons/react/24/outline'

export default function Page() {
  return (
    <div className="fade-in max-w-4xl mx-auto py-16 px-6 flex flex-col items-center text-center">
      <NewspaperIcon className="h-16 w-16 text-deepBlue mb-6" />
      <h1 className="text-4xl font-bold text-deepBlue mb-6">ICN Newsroom</h1>
      <p className="text-lg text-gray-700 mb-4">
        Delivering timely, accurate, and impactful stories from Zimbabwe, Africa, and the world.
      </p>
      <p className="text-lg text-gray-700">
        Covering politics, business, culture, science, and human interest with truth and context.
      </p>
    </div>
  )
}
