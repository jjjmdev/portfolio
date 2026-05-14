'use client'
import { useEffect } from 'react'
import { CursorEffect } from '@/components/LandingPage/CursorEffect'
import { Navigation } from '@/components/LandingPage/Navigation'
import { HeroSection } from '@/components/LandingPage/HeroSection'
import { AboutSection } from '@/components/LandingPage/AboutSection'
import { ProjectsSection } from '@/components/LandingPage/ProjectsSection'
import { BlogSection } from '@/components/LandingPage/BlogSection'
import { ContactSection } from '@/components/LandingPage/ContactSection'
import { Footer } from '@/components/LandingPage/Footer'

export default function Home() {
  useEffect(() => {
    document.documentElement.classList.add('dark')
  }, [])

  return (
    <div className='min-h-screen bg-[#0a0e1a] text-slate-100 overflow-x-hidden cursor-none'>
      <CursorEffect />
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <BlogSection />
      <ContactSection />
      <Footer />
    </div>
  )
}
