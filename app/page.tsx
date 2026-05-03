import Hero from '@/components/Hero'
import MarqueeTicker from '@/components/MarqueeTicker'
import Navbar from '@/components/Navbar'
import Services from '@/components/Services'

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <Hero />
        <MarqueeTicker />
        <Services />
      </main>
    </>
  )
}
