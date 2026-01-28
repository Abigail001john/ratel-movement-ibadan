'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import api from '@/lib/api'

export default function Gallery() {
  const [photos, setPhotos] = useState([])

  useEffect(() => {
    fetchPhotos()
  }, [])

  const fetchPhotos = async () => {
    try {
      const response = await api.get('/gallery?limit=6&isFeatured=true')
      setPhotos(response.data.photos)
    } catch (error) {
      console.error('Failed to fetch photos:', error)
    }
  }

  if (photos.length === 0) return null

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Work in Action
          </h2>
          <p className="text-xl text-gray-600">
            See the impact we're making across Ibadan
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {photos.map((photo: any) => (
            <div key={photo.id} className="relative aspect-square overflow-hidden rounded-lg">
              <Image
                src={photo.fileUrl}
                alt={photo.caption || 'Ratel cleanup'}
                fill
                className="object-cover hover:scale-110 transition-transform duration-300"
              />
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link href="/gallery" className="btn-outline">
            View Full Gallery
          </Link>
        </div>
      </div>
    </section>
  )
}
