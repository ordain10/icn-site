import { EnvelopeIcon } from '@heroicons/react/24/outline'

export default function Page() {
  return (
    <div className="fade-in max-w-4xl mx-auto py-16 px-6 flex flex-col items-center text-center">
      <EnvelopeIcon className="h-16 w-16 text-deepBlue mb-6" />
      <h1 className="text-4xl font-bold text-deepBlue mb-6">Contact Us</h1>
      <p className="text-lg text-gray-700 mb-4">
        We’d love to hear from you — whether you have a story idea, partnership proposal, or general inquiry.
      </p>
      <p className="text-lg text-gray-700">
        Email: info@icn.co.zw<br />
        Phone: +263 787 507 669<br />
        Address: Harare, Zimbabwe
      </p>
    </div>
  )
}
