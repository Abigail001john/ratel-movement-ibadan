'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Calendar, MapPin, Users, Filter } from 'lucide-react'
import api from '@/lib/api'
import { format } from 'date-fns'

export default function EventsPage() {
  const [events, setEvents] = useState([])
  const [zones, setZones] = useState([])
  const [filters, setFilters] = useState({
    status: 'UPCOMING',
    zoneId: ''
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchZones()
  }, [])

  useEffect(() => {
    fetchEvents()
  }, [filters])

  const fetchZones = async () => {
    try {
      const response = await api.get('/zones')
      setZones(response.data.zones)
    } catch (error) {
      console.error('Failed to fetch zones:', error)
    }
  }

  const fetchEvents = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (filters.status) params.append('status', filters.status)
      if (filters.zoneId) params.append('zoneId', filters.zoneId)
      
      const response = await api.get(`/events?${params.toString()}`)
      setEvents(response.data.events)
    } catch (error) {
      console.error('Failed to fetch events:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Events</h1>
          <p className="text-xl text-gray-600">Join our community cleanups across Ibadan</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex items-center mb-4">
            <Filter className="w-5 h-5 mr-2 text-gray-600" />
            <h3 className="text-lg font-semibold">Filter Events</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                value={filters.status}
                onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                className="input-field"
              >
                <option value="UPCOMING">Upcoming</option>
                <option value="COMPLETED">Completed</option>
                <option value="">All</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Zone
              </label>
              <select
                value={filters.zoneId}
                onChange={(e) => setFilters({ ...filters, zoneId: e.target.value })}
                className="input-field"
              >
                <option value="">All Zones</option>
                {zones.map((zone: any) => (
                  <option key={zone.id} value={zone.id}>
                    {zone.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Events Grid */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading events...</p>
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">No events found</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event: any) => (
              <div key={event.id} className="card hover:shadow-xl transition-shadow">
                <div className="mb-4 flex justify-between items-start">
                  <span className={`badge ${event.status === 'UPCOMING' ? 'badge-green' : 'badge-blue'}`}>
                    {event.status}
                  </span>
                  {event.isCitywide && (
                    <span className="badge badge-orange">Citywide</span>
                  )}
                </div>
                
                <h3 className="text-xl font-bold mb-3">{event.title}</h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-600 text-sm">
                    <Calendar className="w-4 h-4 mr-2 flex-shrink-0" />
                    <span>{format(new Date(event.eventDate), 'PPP')} at {event.startTime}</span>
                  </div>
                  <div className="flex items-center text-gray-600 text-sm">
                    <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
                    <span>{event.zone?.name || 'Multiple zones'}</span>
                  </div>
                  <div className="flex items-center text-gray-600 text-sm">
                    <Users className="w-4 h-4 mr-2 flex-shrink-0" />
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
      </div>
    </div>
  )
}
