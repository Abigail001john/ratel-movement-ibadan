import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function CTA() {
  return (
    <section className="py-16 bg-gradient-to-r from-secondary to-secondary-600 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Ready to Make a Difference?
        </h2>
        <p className="text-xl mb-8">
          Join over 1,000 volunteers building a cleaner, better Ibadan. 
          Registration takes less than 2 minutes!
        </p>
        <Link href="/auth/register" className="inline-flex items-center bg-white text-secondary hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
          Join the Movement
          <ArrowRight className="ml-2 w-5 h-5" />
        </Link>
      </div>
    </section>
  )
}
