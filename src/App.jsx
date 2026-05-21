import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Education from './components/Education'
import Certificates from './components/Certificates'
import Achievements from './components/Achievements'
import Training from './components/Training'
import Contact from './components/Contact'

export default function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-slate-200">
      <Navbar scrolled={scrolled} />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Education />
      <Certificates />
      <Achievements />
      <Training />
      <Contact />
      <footer className="bg-[#060a14] text-center py-8 text-slate-500 text-sm border-t border-slate-800/50">
        <p>© 2025 Maminul Islam. All rights reserved.</p>
        <p className="mt-1">Group General Manager — Operations & Sustainability</p>
      </footer>
    </div>
  )
}
