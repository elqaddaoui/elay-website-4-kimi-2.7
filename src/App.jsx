import { useEffect } from 'react'
import SEO from './components/SEO'
import Navigation from './components/Navigation'
import Hero from './pages/Hero'
import Services from './pages/Services'
import Portfolio from './pages/Portfolio'
import About from './pages/About'
import Process from './pages/Process'
import Results from './pages/Results'
import Testimonials from './pages/Testimonials'
import FAQ from './pages/FAQ'
import Contact from './pages/Contact'
import Footer from './pages/Footer'
import GradientBackground from './components/GradientBackground'
import CursorGlow from './components/CursorGlow'

function App() {
  useEffect(() => {
    document.documentElement.classList.add('dark')
  }, [])

  return (
    <div className="relative min-h-screen bg-space-950 text-white overflow-x-hidden selection:bg-neon-pink/40 selection:text-white">
      <SEO />
      <GradientBackground />
      <CursorGlow />
      <Navigation />
      <main id="main-content">
        <Hero />
        <Services />
        <Portfolio />
        <About />
        <Process />
        <Results />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
