import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { StatsBar } from '@/components/stats-bar'
import { ServicesSection } from '@/components/service-card'
import { PilaresSection } from '@/components/pilares'
import { ProjectsSection } from '@/components/projects'
import { AVCBSection } from '@/components/avcb-cta'
import { TestimonialsSection } from '@/components/testimonials'

import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-offwhite">
      {/* 1. Header */}
      <Header />
      
      {/* 2. Hero (variant A — Editorial dark) */}
      <Hero />
      
      {/* 3. Stats bar */}
      <StatsBar tone="red" />
      
      {/* 4. Grid de serviços */}
      <ServicesSection />
      
      {/* 5. Por que Nipontec — dark */}
      <PilaresSection />
      
      {/* 6. Projetos em destaque */}
      <ProjectsSection />
      
      {/* 7. CTA AVCB — vermelho */}
      <AVCBSection />
      
      {/* 8. Depoimentos */}
      <TestimonialsSection />
      
      {/* 9. Footer */}
      <Footer />
    </div>
  )
}
