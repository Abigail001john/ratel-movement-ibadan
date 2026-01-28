'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Upload } from 'lucide-react'
import api from '@/lib/api'
import { useAuth } from '@/contexts/AuthContext'

export default function GalleryPage() {
  const { user } = useAuth()
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPhotos()
  }, [])

  const fetchPhotos = async () => {
    try {
      const response = await api.get('/gallery?limit=50')
      setPhotos(response.data.photos)
    } catch (error) {
      console.error('Failed to fetch photos:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Photo Gallery</h1>
            <p className="text-xl text-gray-600">See our impact across Ibadan</p>
          </div>
          {user && (
            <button className="btn-primary flex items-center">
              <Upload className="w-5 h-5 mr-2" />
              Upload Photo
            </button>
          )}
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading photos...</p>
          </div>
        ) : photos.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">No photos yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {photos.map((photo: any) => (
              <div key={photo.id} className="relative aspect-square overflow-hidden rounded-lg shadow-md group">
                <Image
                  src={photo.fileUrl}
                  alt={photo.caption || 'Ratel cleanup'}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {photo.caption && (
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <p className="text-white text-sm">{photo.caption}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
