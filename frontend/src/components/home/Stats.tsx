'use client'

import { useEffect, useState } from 'react'
import { Users, Calendar, MapPin, Trash2 } from 'lucide-react'
import api from '@/lib/api'

export default function Stats() {
  const [stats, setStats] = useState({
    volunteers: { total: 0 },
    events: { completed: 0 },
    zones: { total: 0 },
    impact: { trashCollected: 0 }
  })

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const response = await api.get('/analytics/overview')
      setStats(response.data)
    } catch (error) {
      console.error('Failed to fetch stats:', error)
    }
  }

  const statItems = [
    {
      icon: Users,
      label: 'Volunteers',
      value: stats.volunteers.total,
      color: 'text-blue-600'
    },
    {
      icon: Calendar,
      label: 'Cleanups Completed',
      value: stats.events.completed,
      color: 'text-green-600'
    },
    {
      icon: MapPin,
      label: 'Zones Covered',
      value: stats.zones.total,
      color: 'text-purple-600'
    },
    {
      icon: Trash2,
      label: 'Trash Collected (kg)',
      value: Math.round(stats.impact.trashCollected || 0),
      color: 'text-orange-600'
    }
  ]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Impact
          </h2>
          <p className="text-xl text-gray-600">
            Together, we're making a difference in Ibadan
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {statItems.map((item, index) => (
            <div key={index} className="text-center">
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4 ${item.color}`}>
                <item.icon className="w-8 h-8" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                {item.value.toLocaleString()}
              </div>
              <div className="text-sm md:text-base text-gray-600">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
