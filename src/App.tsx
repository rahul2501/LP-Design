import { Header } from "./components/landing/Header"
import { Hero } from "./components/landing/Hero"
import { SocialProof } from "./components/landing/SocialProof"
import { Positioning } from "./components/landing/Positioning"
import { MigrationBand } from "./components/landing/MigrationBand"
import { Features } from "./components/landing/Features"
import { HowItWorks } from "./components/landing/HowItWorks"
import { CustomerPortal } from "./components/landing/CustomerPortal"
import { Integrations } from "./components/landing/Integrations"
import { Comparison } from "./components/landing/Comparison"
import { Migration } from "./components/landing/Migration"
import { Support } from "./components/landing/Support"
import { Testimonials } from "./components/landing/Testimonials"
import { FAQ } from "./components/landing/FAQ"
import { FinalCTA } from "./components/landing/FinalCTA"
import { Footer } from "./components/landing/Footer"

export function App() {
  return (
    <div className="min-h-svh bg-background text-foreground antialiased">
      <Header />
      <main>
        <Hero />
        <SocialProof />
        <Positioning />
        <MigrationBand />
        <Features />
        <HowItWorks />
        <CustomerPortal />
        <Integrations />
        <Comparison />
        <Migration />
        <Support />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
