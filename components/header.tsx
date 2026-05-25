'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { Logo } from './logo'
import { IconArrow, IconMenu } from './icons'

const navLinks = ['Serviços', 'AVCB', 'Projetos', 'Sobre', 'Contato']

const getNormalizedId = (link: string) => {
  return link
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('AVCB')
  const [coords, setCoords] = useState<{ left: number; width: number } | null>(null)
  
  const tabsRef = useRef<(HTMLAnchorElement | null)[]>([])

  // ScrollSpy using IntersectionObserver
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-25% 0px -55% 0px', // Detects section in the center/upper-mid part of the viewport
      threshold: 0.1,
    }

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id
          const matchedLink = navLinks.find(link => getNormalizedId(link) === id)
          if (matchedLink) {
            setActiveTab(matchedLink)
          }
        }
      });
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)

    navLinks.forEach((link) => {
      const id = getNormalizedId(link)
      const element = document.getElementById(id)
      if (element) {
        observer.observe(element)
      }
    })

    return () => {
      observer.disconnect()
    }
  }, [])

  // Update coords of the active tab background capsule
  useEffect(() => {
    const handleResize = () => {
      const activeIndex = navLinks.indexOf(activeTab)
      const activeEl = tabsRef.current[activeIndex]
      if (activeEl) {
        setCoords({
          left: activeEl.offsetLeft,
          width: activeEl.offsetWidth,
        })
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    const timer = setTimeout(handleResize, 100) // Double check measurement after fonts load

    return () => {
      window.removeEventListener('resize', handleResize)
      clearTimeout(timer)
    }
  }, [activeTab])

  return (
    <header className="sticky top-0 z-50 bg-preto-carbono border-b border-grafite">
      <div className="relative flex items-center justify-between px-6 py-4 lg:px-8">
        {/* Logo */}
        <Link href="/">
          <Logo variant="dark" />
        </Link>

        {/* Desktop Navigation — absolutely centred */}
        <nav className="absolute left-1/2 -translate-x-1/2 hidden lg:flex items-center gap-2 bg-grafite/30 p-1 rounded-full border border-grafite/40">
          {/* Sliding Capsule */}
          {coords && (
            <div 
              className="absolute top-1 bottom-1 bg-vermelho-sinal/10 border border-vermelho-sinal/35 rounded-full transition-all duration-300 ease-out pointer-events-none"
              style={{
                left: `${coords.left}px`,
                width: `${coords.width}px`,
              }}
            />
          )}
          
          {navLinks.map((link, i) => {
            const isActive = activeTab === link
            return (
              <Link
                key={link}
                ref={(el) => { tabsRef.current[i] = el }}
                href={`#${getNormalizedId(link)}`}
                onClick={() => setActiveTab(link)}
                className={`relative z-10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all duration-300 rounded-full ${
                  isActive 
                    ? 'text-white scale-[1.03]' 
                    : 'text-cinza-claro hover:text-white hover:scale-[1.02]'
                }`}
                style={{ fontFamily: 'IBM Plex Mono, monospace' }}
              >
                {link}
              </Link>
            )
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <span 
            className="text-[11px] text-muted-light tracking-widest flex items-center gap-2"
            style={{ fontFamily: 'IBM Plex Mono, monospace' }}
          >
            <span className="w-1.5 h-1.5 bg-vermelho-sinal rounded-full animate-pulse" />
            24H · (11) 4002-8922
          </span>
          <button className="inline-flex items-center gap-2 bg-vermelho-sinal hover:bg-vermelho-brasa text-white text-sm font-medium px-5 py-2.5 transition-colors cursor-pointer">
            Solicitar orçamento
            <IconArrow size={14} />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden items-center gap-3">
          <button className="bg-vermelho-sinal hover:bg-vermelho-brasa text-white text-xs font-medium px-3 py-2 transition-colors">
            Orçamento
          </button>
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white p-2"
          >
            <IconMenu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <nav className="lg:hidden bg-preto-carbono border-t border-grafite px-6 py-4 flex flex-col gap-1">
          {navLinks.map((link) => {
            const isActive = activeTab === link
            return (
              <Link
                key={link}
                href={`#${getNormalizedId(link)}`}
                className={`block py-3 px-4 transition-all duration-200 border-l-2 ${
                  isActive 
                    ? 'text-white border-vermelho-sinal bg-vermelho-sinal/5 font-semibold' 
                    : 'text-cinza-claro hover:text-white border-transparent'
                }`}
                style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                onClick={() => {
                  setActiveTab(link)
                  setMobileMenuOpen(false)
                }}
              >
                {link}
              </Link>
            )
          })}
        </nav>
      )}
    </header>
  )
}
