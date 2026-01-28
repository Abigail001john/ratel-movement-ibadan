'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Calendar, MapPin, Users } from 'lucide-react'
import api from '@/lib/api'
import { format } from 'date-fns'

export default function UpcomingEvents() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    try {
      const response = await api.get('/events?status=UPCOMING&limit=3')
      setEvents(response.data.events)
    } catch (error) {
      console.error('Failed to fetch events:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-600">Loading events...</p>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Upcoming Cleanups
            </h2>
            <p className="text-xl text-gray-600">
              Join us in making Ibadan cleaner
            </p>
          </div>
          <Link href="/events" className="btn-outline hidden md:inline-block">
            View All Events
          </Link>
        </div>

        {events.length === 0 ? (
          <p className="text-center text-gray-600">No upcoming events yet. Check back soon!</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {events.map((event: any) => (
              <div key={event.id} className="card hover:shadow-xl transition-shadow">
                <div className="mb-4">
                  <span className="badge badge-green">
                    {event.zone?.name || 'Citywide'}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3">{event.title}</h3>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-600">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{format(new Date(event.eventDate), 'PPP')}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>{event.meetingPoint}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Users className="w-4 h-4 mr-2" />
                    <span>{event.registeredCount} registered</span>
                  </div>
                </div>
                <Link href={`/events/${event.id}`} className="btn-primary w-full block text-center">
                  View Details
                </Link>
              </div>
            ))}
          </div>
        )}

        <div className="text-center mt-8 md:hidden">
          <Link href="/events" className="btn-outline">
            View All Events
          </Link>
        </div>
      </div>
    </section>
  )
}
