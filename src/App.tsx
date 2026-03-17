import SmoothScrollProvider from './components/layout/SmoothScrollProvider'
import Navbar from './components/layout/Navbar'
import Hero from './components/sections/Hero'
import NutritionTicker from './components/sections/NutritionTicker'
import HowItWorks from './components/sections/HowItWorks'
import WhyNuTrack from './components/sections/WhyNuTrack'
import MealPlans from './components/sections/MealPlans'
import SampleMenu from './components/sections/SampleMenu'
import AboutUs from './components/sections/AboutUs'
import Testimonials from './components/sections/Testimonials'
import InstagramFeed from './components/sections/InstagramFeed'
import CTASection from './components/sections/CTASection'
import Footer from './components/sections/Footer'
import WhatsAppButton from './components/ui/WhatsAppButton'
import CursorGlow from './components/ui/CursorGlow'

export default function App() {
  return (
    <SmoothScrollProvider>
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <NutritionTicker />
        <HowItWorks />
        <WhyNuTrack />
        <MealPlans />
        <SampleMenu />
        <AboutUs />
        <Testimonials />
        <InstagramFeed />
        <CTASection />
        <Footer />
      </main>
      <WhatsAppButton />
    </SmoothScrollProvider>
  )
}
