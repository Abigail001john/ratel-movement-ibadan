'use client'

import { useEffect, useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Calendar, Users, MapPin, MessageSquare, TrendingUp, Plus } from 'lucide-react'
import api from '@/lib/api'

export default function AdminDashboard() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const [stats, setStats] = useState<any>(null)
  const [recentEvents, setRecentEvents] = useState([])
  const [recentRequests, setRecentRequests] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth/login')
    } else if (user && !['ADMIN', 'STATE_COORDINATOR', 'ZONE_COORDINATOR'].includes(user.role)) {
      router.push('/dashboard')
    } else if (user) {
      fetchAdminData()
    }
  }, [user, authLoading])

  const fetchAdminData = async () => {
    try {
      const [statsRes, eventsRes, requestsRes] = await Promise.all([
        api.get('/analytics/overview'),
        api.get('/events?limit=5'),
        api.get('/requests?limit=5')
      ])
      setStats(statsRes.data)
      setRecentEvents(eventsRes.data.events)
      setRecentRequests(requestsRes.data.requests)
    } catch (error) {
      console.error('Failed to fetch admin data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Loading admin dashboard...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-xl text-gray-600 mt-2">{user?.role}</p>
          </div>
          <Link href="/admin/events/create" className="btn-primary flex items-center">
            <Plus className="w-5 h-5 mr-2" />
            Create Event
          </Link>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-8 h-8 text-blue-600" />
              <span className="text-3xl font-bold text-gray-900">{stats?.volunteers?.total || 0}</span>
            </div>
            <p className="text-gray-600 font-medium">Total Volunteers</p>
          </div>

          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <Calendar className="w-8 h-8 text-green-600" />
              <span className="text-3xl font-bold text-gray-900">{stats?.events?.total || 0}</span>
            </div>
            <p className="text-gray-600 font-medium">Total Events</p>
          </div>

          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <MapPin className="w-8 h-8 text-purple-600" />
              <span className="text-3xl font-bold text-gray-900">{stats?.zones?.total || 0}</span>
            </div>
            <p className="text-gray-600 font-medium">Active Zones</p>
          </div>

          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <MessageSquare className="w-8 h-8 text-orange-600" />
              <span className="text-3xl font-bold text-gray-900">{stats?.community?.requestsReceived || 0}</span>
            </div>
            <p className="text-gray-600 font-medium">Community Requests</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Link href="/admin/events" className="card hover:shadow-xl transition-shadow">
            <Calendar className="w-12 h-12 text-primary mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Manage Events</h3>
            <p className="text-gray-600">Create and manage cleanup events</p>
          </Link>

          <Link href="/admin/users" className="card hover:shadow-xl transition-shadow">
            <Users className="w-12 h-12 text-primary mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Manage Users</h3>
            <p className="text-gray-600">View and manage volunteers</p>
          </Link>

          <Link href="/admin/requests" className="card hover:shadow-xl transition-shadow">
            <MessageSquare className="w-12 h-12 text-primary mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Review Requests</h3>
            <p className="text-gray-600">Approve community cleanup requests</p>
          </Link>
        </div>

        {/* Recent Events */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Recent Events</h2>
          {recentEvents.length === 0 ? (
            <p className="text-gray-600">No events yet</p>
          ) : (
            <div className="space-y-3">
              {recentEvents.map((event: any) => (
                <div key={event.id} className="flex justify-between items-center border-b pb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900">{event.title}</h3>
                    <p className="text-sm text-gray-600">{event.zone?.name} • {event.registeredCount} registered</p>
                  </div>
                  <span className={`badge ${event.status === 'UPCOMING' ? 'badge-green' : 'badge-blue'}`}>
                    {event.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Requests */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Recent Requests</h2>
          {recentRequests.length === 0 ? (
            <p className="text-gray-600">No requests yet</p>
          ) : (
            <div className="space-y-3">
              {recentRequests.map((request: any) => (
                <div key={request.id} className="flex justify-between items-center border-b pb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900">{request.issueType}</h3>
                    <p className="text-sm text-gray-600">{request.location} • {request.zone?.name}</p>
                  </div>
                  <span className={`badge ${
                    request.status === 'SUBMITTED' ? 'badge-orange' : 
                    request.status === 'APPROVED' ? 'badge-green' : 'badge-blue'
                  }`}>
                    {request.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
