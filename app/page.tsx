import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { SmileGenerator } from "@/components/smile-generator"
import { TreatmentCards } from "@/components/treatment-cards"
import { TrustSection } from "@/components/trust-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <SmileGenerator />
      <TreatmentCards />
      <TrustSection />
      <Footer />
    </main>
  )
}
