import Hero from '@/components/home/Hero'
import Stats from '@/components/home/Stats'
import UpcomingEvents from '@/components/home/UpcomingEvents'
import Gallery from '@/components/home/Gallery'
import CTA from '@/components/home/CTA'

export default function Home() {
  return (
    <div>
      <Hero />
      <Stats />
      <UpcomingEvents />
      <Gallery />
      <CTA />
    </div>
  )
}
