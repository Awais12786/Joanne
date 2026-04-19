import SmoothScroll from './components/SmoothScroll'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ScalingFoundation from './components/ScalingFoundation'
import LogoTicker from './components/LogoTicker'
import StuckSection from './components/StuckSection'
import StrategySellsHero from './components/StrategySellsHero'
import Services from './components/Services'
import TestimonialQuote from './components/TestimonialQuote'
import FounderStory from './components/FounderStory'
import FrameworkSection from './components/FrameworkSection'
import ContactSection from './components/LeadMagnet'
import Footer from './components/Footer'

function App() {
  return (
    <SmoothScroll>
      <div className="overflow-x-hidden">
        <Navbar />
        <main>
          <Hero />
          <LogoTicker />
          <ScalingFoundation />
          <StuckSection />
          <StrategySellsHero />
          <Services />
          <TestimonialQuote />
          <FounderStory />
          <FrameworkSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  )
}

export default App
