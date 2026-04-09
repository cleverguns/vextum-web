import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import TechMarquee from '@/components/TechMarquee'
import MapSection from '@/components/MapSection'
import StatsSection from '@/components/StatsSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-midnight overflow-x-hidden relative z-10">
      <Navbar />
      <Hero />
      <TechMarquee />
      <MapSection />
      <StatsSection />
      <TestimonialsSection />
      <Footer />
    </main>
  )
}
