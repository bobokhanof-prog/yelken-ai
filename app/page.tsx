import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import FloatingNumbers from '@/components/FloatingNumbers'
import Services from '@/components/Services'
import HowItWorks from '@/components/HowItWorks'
import Samples from '@/components/Samples'
import Testimonials from '@/components/Testimonials'
import Pricing from '@/components/Pricing'
import FAQ from '@/components/FAQ'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <FloatingNumbers />
      <Services />
      <HowItWorks />
      <Samples />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  )
}
