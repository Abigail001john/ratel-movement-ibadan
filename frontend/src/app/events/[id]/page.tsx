'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Calendar, MapPin, Users, Clock, CheckCircle } from 'lucide-react'
import api from '@/lib/api'
import { useAuth } from '@/contexts/AuthContext'
import { format } from 'date-fns'
import toast from 'react-hot-toast'

export default function EventDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const [event, setEvent] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [registering, setRegistering] = useState(false)

  useEffect(() => {
    fetchEvent()
  }, [params.id])

  const fetchEvent = async () => {
    try {
      const response = await api.get(`/events/${params.id}`)
      setEvent(response.data)
    } catch (error) {
      console.error('Failed to fetch event:', error)
      toast.error('Failed to load event')
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async () => {
    if (!user) {
      toast.error('Please login to register')
      router.push('/auth/login')
      return
    }

    setRegistering(true)
    try {
      await api.post(`/events/${params.id}/register`)
      toast.success('Successfully registered for event!')
      fetchEvent() // Refresh event data
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Registration failed')
    } finally {
      setRegistering(false)
    }
  }

  const handleCancelRegistration = async () => {
    if (confirm('Are you sure you want to cancel your registration?')) {
      try {
        await api.delete(`/events/${params.id}/register`)
        toast.success('Registration cancelled')
        fetchEvent()
      } catch (error: any) {
        toast.error(error.response?.data?.error || 'Failed to cancel')
      }
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Loading event...</p>
      </div>
    )
  }

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Event not found</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-primary text-white p-8">
            <div className="flex justify-between items-start mb-4">
              <span className={`badge ${event.status === 'UPCOMING' ? 'bg-green-500' : 'bg-blue-500'} text-white`}>
                {event.status}
              </span>
              {event.isCitywide && (
                <span className="badge bg-secondary text-white">Citywide Event</span>
              )}
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">{event.title}</h1>
            <p className="text-primary-100">{event.zone?.name || 'Multiple zones'}</p>
          </div>

          {/* Event Details */}
          <div className="p-8">
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="flex items-start space-x-3">
                <Calendar className="w-6 h-6 text-primary mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">Date</p>
                  <p className="text-gray-600">{format(new Date(event.eventDate), 'PPPP')}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Clock className="w-6 h-6 text-primary mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">Time</p>
                  <p className="text-gray-600">{event.startTime} - {event.endTime}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <MapPin className="w-6 h-6 text-primary mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">Meeting Point</p>
                  <p className="text-gray-600">{event.meetingPoint}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Users className="w-6 h-6 text-primary mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">Registered</p>
                  <p className="text-gray-600">
                    {event.registeredCount} volunteers
                    {event.maxParticipants && ` / ${event.maxParticipants} max`}
                  </p>
                </div>
              </div>
            </div>

            {/* Description */}
            {event.description && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Event</h2>
                <p className="text-gray-700 whitespace-pre-line">{event.description}</p>
              </div>
            )}

            {/* Registration Button */}
            <div className="border-t pt-6">
              {event.isUserRegistered ? (
                <div>
                  <div className="flex items-center text-green-600 mb-4">
                    <CheckCircle className="w-6 h-6 mr-2" />
                    <span className="font-semibold">You're registered for this event!</span>
                  </div>
                  <button
                    onClick={handleCancelRegistration}
                    className="btn-outline text-red-600 border-red-600 hover:bg-red-600 hover:text-white"
                  >
                    Cancel Registration
                  </button>
                </div>
              ) : event.status === 'UPCOMING' ? (
                <button
                  onClick={handleRegister}
                  disabled={registering}
                  className="btn-primary w-full md:w-auto"
                >
                  {registering ? 'Registering...' : 'Register for Event'}
                </button>
              ) : (
                <p className="text-gray-600">This event has ended</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
