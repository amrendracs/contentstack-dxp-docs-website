import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import DXPShowcase from '@/components/DXPShowcase'
import Marketplace from '@/components/Marketplace'
import IntegrationsBanner from '@/components/IntegrationsBanner'
import Testimonials from '@/components/Testimonials'
import PricingSection from '@/components/PricingSection'
import CTASection from '@/components/CTASection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <DXPShowcase />
      <Marketplace />
      <IntegrationsBanner />
      <Testimonials />
      <PricingSection />
      <CTASection />
      <Footer />
    </main>
  )
}
