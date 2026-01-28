'use client'

import { useEffect, useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Calendar, Trophy, Clock, Camera, MapPin, CheckCircle, XCircle } from 'lucide-react'
import api from '@/lib/api'
import { format } from 'date-fns'

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const [stats, setStats] = useState<any>(null)
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth/login')
    } else if (user) {
      fetchDashboardData()
    }
  }, [user, authLoading])

  const fetchDashboardData = async () => {
    try {
      const [statsRes, eventsRes] = await Promise.all([
        api.get('/users/me/stats'),
        api.get('/users/me/events?limit=5')
      ])
      setStats(statsRes.data)
      setEvents(eventsRes.data.events)
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Loading dashboard...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">
            Welcome, {user?.firstName}! 🦡
          </h1>
          <p className="text-xl text-gray-600 mt-2">
            {user?.zone?.name} Zone • {user?.role}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <Calendar className="w-8 h-8 text-blue-600" />
              <span className="text-3xl font-bold text-gray-900">{stats?.totalEvents || 0}</span>
            </div>
            <p className="text-gray-600 font-medium">Events Attended</p>
          </div>

          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <Clock className="w-8 h-8 text-green-600" />
              <span className="text-3xl font-bold text-gray-900">{stats?.totalHours || 0}</span>
            </div>
            <p className="text-gray-600 font-medium">Hours Contributed</p>
          </div>

          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <Trophy className="w-8 h-8 text-yellow-600" />
              <span className="text-3xl font-bold text-gray-900">{stats?.level || 1}</span>
            </div>
            <p className="text-gray-600 font-medium">Level</p>
          </div>

          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <Camera className="w-8 h-8 text-purple-600" />
              <span className="text-3xl font-bold text-gray-900">{stats?.photosUploaded || 0}</span>
            </div>
            <p className="text-gray-600 font-medium">Photos Uploaded</p>
          </div>
        </div>

        {/* My Events */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">My Events</h2>
            <Link href="/events" className="text-primary hover:text-primary-600 font-semibold">
              Browse Events →
            </Link>
          </div>

          {events.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600 mb-4">You haven't registered for any events yet</p>
              <Link href="/events" className="btn-primary">
                Find Events
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {events.map((event: any) => (
                <div key={event.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{event.title}</h3>
                    {event.attended ? (
                      <span className="badge badge-green flex items-center">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Attended
                      </span>
                    ) : event.status === 'UPCOMING' ? (
                      <span className="badge badge-blue">Registered</span>
                    ) : (
                      <span className="badge badge-red flex items-center">
                        <XCircle className="w-4 h-4 mr-1" />
                        Missed
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {format(new Date(event.eventDate), 'PPP')}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {event.zone?.name}
                    </div>
                    {event.hoursContributed > 0 && (
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {event.hoursContributed} hours
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6">
          <Link href="/events" className="card hover:shadow-xl transition-shadow text-center">
            <Calendar className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Find Events</h3>
            <p className="text-gray-600">Register for upcoming cleanups</p>
          </Link>

          <Link href="/gallery" className="card hover:shadow-xl transition-shadow text-center">
            <Camera className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Upload Photos</h3>
            <p className="text-gray-600">Share your cleanup photos</p>
          </Link>

          <Link href="/profile" className="card hover:shadow-xl transition-shadow text-center">
            <Trophy className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">My Profile</h3>
            <p className="text-gray-600">View achievements and badges</p>
          </Link>
        </div>
      </div>
    </div>
  )
}
