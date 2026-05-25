'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { IconCheck } from './icons'

interface ProjectCardProps {
  images: string[]
  client: string
  location: string
  type: string
  year: string
}

// ─── Lightbox ────────────────────────────────────────────────────────────────
function Lightbox({
  images,
  client,
  initialIndex,
  onClose,
}: {
  images: string[]
  client: string
  initialIndex: number
  onClose: () => void
}) {
  const [current, setCurrent] = useState(initialIndex)

  const prev = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation()
      setCurrent((c) => (c - 1 + images.length) % images.length)
    },
    [images.length]
  )

  const next = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation()
      setCurrent((c) => (c + 1) % images.length)
    },
    [images.length]
  )

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    document.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handler)
      document.body.style.overflow = ''
    }
  }, [onClose, prev, next])

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" />

      {/* Panel */}
      <div
        className="relative z-10 flex flex-col items-center w-full max-w-5xl px-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute -top-12 right-4 text-white/70 hover:text-white transition-colors text-3xl leading-none"
          aria-label="Fechar"
        >
          ✕
        </button>

        {/* Image area */}
        <div className="relative w-full" style={{ aspectRatio: '16/10' }}>
          <Image
            key={current}
            src={images[current]}
            alt={`${client} – foto ${current + 1}`}
            fill
            className="object-contain"
            sizes="90vw"
            priority
          />

          {/* Prev / Next arrows */}
          {images.length > 1 && (
            <>
              <button
                onClick={prev}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-full ml-[-8px] w-11 h-11 bg-white/10 hover:bg-vermelho-sinal border border-white/20 flex items-center justify-center text-white transition-colors"
                aria-label="Anterior"
              >
                ‹
              </button>
              <button
                onClick={next}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full mr-[-8px] w-11 h-11 bg-white/10 hover:bg-vermelho-sinal border border-white/20 flex items-center justify-center text-white transition-colors"
                aria-label="Próxima"
              >
                ›
              </button>
            </>
          )}
        </div>

        {/* Caption */}
        <div className="mt-4 text-center">
          <p className="text-white font-semibold text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
            {client}
          </p>
          <p className="text-white/50 text-xs mt-1" style={{ fontFamily: 'IBM Plex Mono, monospace' }}>
            {current + 1} / {images.length}
          </p>
        </div>

        {/* Dot indicators */}
        {images.length > 1 && (
          <div className="flex gap-2 mt-4">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`rounded-full transition-all duration-200 ${
                  i === current
                    ? 'w-5 h-2 bg-vermelho-sinal'
                    : 'w-2 h-2 bg-white/30 hover:bg-white/60'
                }`}
                aria-label={`Foto ${i + 1}`}
              />
            ))}
          </div>
        )}

        {/* Thumbnail strip (when > 2 images) */}
        {images.length > 2 && (
          <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
            {images.map((src, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`relative flex-shrink-0 w-16 h-12 overflow-hidden border-2 transition-all ${
                  i === current ? 'border-vermelho-sinal' : 'border-transparent opacity-50 hover:opacity-80'
                }`}
              >
                <Image src={src} alt="" fill className="object-cover" sizes="64px" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Project Card ─────────────────────────────────────────────────────────────
function ProjectCard({ images, client, location, type, year }: ProjectCardProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false)

  return (
    <>
      <div className="group flex flex-col gap-3.5 cursor-pointer" onClick={() => setLightboxOpen(true)}>
        {/* Image container */}
        <div className="relative aspect-[4/3] overflow-hidden bg-cinza-claro">
          <Image
            src={images[0]}
            alt={client}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {/* Dark overlay + "Ver fotos" label on hover */}
          <div className="absolute inset-0 bg-preto-carbono/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <span className="text-white text-sm font-semibold tracking-wider uppercase flex items-center gap-2" style={{ fontFamily: 'IBM Plex Mono, monospace' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
              {images.length > 1 ? `Ver ${images.length} fotos` : 'Ver foto'}
            </span>
          </div>

          {/* Delivered badge */}
          <div className="absolute top-3.5 left-3.5">
            <span className="inline-flex items-center gap-1.5 bg-vermelho-sinal text-white text-[10px] font-semibold px-2.5 py-1.5 tracking-wide uppercase">
              <IconCheck size={12} strokeWidth={2.5} />
              Entregue
            </span>
          </div>

          {/* Photo count pill */}
          {images.length > 1 && (
            <div className="absolute bottom-3 right-3 bg-black/60 text-white text-[10px] px-2.5 py-1 flex items-center gap-1 tracking-wide" style={{ fontFamily: 'IBM Plex Mono, monospace' }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>
              {images.length} fotos
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex justify-between items-baseline gap-4">
          <h3
            className="font-semibold text-[17px] tracking-tight text-preto-carbono leading-snug group-hover:text-vermelho-sinal transition-colors"
            style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '-0.01em' }}
          >
            {client}
          </h3>
          <span
            className="text-chumbo text-[11px] tracking-[0.04em] flex-shrink-0"
            style={{ fontFamily: 'IBM Plex Mono, monospace' }}
          >
            {year}
          </span>
        </div>
        <p className="text-vermelho-sinal text-[11px] tracking-widest uppercase -mt-2" style={{ fontFamily: 'IBM Plex Mono, monospace' }}>
          {location}
        </p>
        <p className="text-chumbo text-[13px]" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
          {type}
        </p>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <Lightbox
          images={images}
          client={client}
          initialIndex={0}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </>
  )
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const projects: ProjectCardProps[] = [
  {
    images: [
      "/images/serviços/Fundação butantan/WhatsApp Image 2026-05-22 at 15.20.32.jpeg",
      "/images/serviços/Fundação butantan/WhatsApp Image 2026-05-22 at 15.20.32 (1).jpeg",
    ],
    client: 'Fundação Butantan',
    location: 'São Paulo · SP',
    type: 'Sistema contra incêndio · Projeto + execução + AVCB',
    year: '2026',
  },
  {
    images: [
      "/images/serviços/Club Med - Unidade de Mogi das Cruzes/WhatsApp Image 2026-05-22 at 15.25.52.jpeg",
      "/images/serviços/Club Med - Unidade de Mogi das Cruzes/WhatsApp Image 2026-05-22 at 15.30.34.jpeg",
      "/images/serviços/Club Med - Unidade de Mogi das Cruzes/WhatsApp Image 2026-05-22 at 15.30.34 (1).jpeg",
      "/images/serviços/Club Med - Unidade de Mogi das Cruzes/WhatsApp Image 2026-05-22 at 15.30.34 (2).jpeg",
    ],
    client: 'Club Med',
    location: 'Unidade Mogi das Cruzes · SP',
    type: 'Sprinklers + detecção + iluminação de emergência',
    year: '2026',
  },
  {
    images: [
      "/images/serviços/Wish S. A. - Unidade Galeão/WhatsApp Image 2026-05-22 at 15.22.52.jpeg",
      "/images/serviços/Wish S. A. - Unidade Galeão/WhatsApp Image 2026-05-22 at 15.22.52 (1).jpeg",
    ],
    client: 'Wish S.A.',
    location: 'Unidade Galeão · RJ',
    type: 'Sistema hidráulico preventivo + portas corta-fogo',
    year: '2026',
  },
  {
    images: [
      "/images/serviços/CONDOMINIO EDIFICIO RESIDENCIAL MARQUES DE VALENÇA/WhatsApp Image 2026-05-22 at 15.22.16.jpeg",
      "/images/serviços/CONDOMINIO EDIFICIO RESIDENCIAL MARQUES DE VALENÇA/WhatsApp Image 2026-05-22 at 15.22.16 (1).jpeg",
      "/images/serviços/CONDOMINIO EDIFICIO RESIDENCIAL MARQUES DE VALENÇA/WhatsApp Image 2026-05-22 at 15.22.16 (2).jpeg",
    ],
    client: 'Ed. Residencial Marquês de Valença',
    location: 'Condomínio Residencial · SP',
    type: 'Renovação AVCB · Extintores + iluminação de emergência',
    year: '2026',
  },
  {
    images: [
      "/images/serviços/Banco Bradesco S. A. - Unidade Assis/WhatsApp Image 2026-05-22 at 15.24.02.jpeg",
    ],
    client: 'Banco Bradesco S.A.',
    location: 'Unidade Assis · SP',
    type: 'Manutenção e adequação de sistemas preventivos',
    year: '2026',
  },
  {
    images: [
      "/images/serviços/Banco Bradesco S. A. - Unidade Guapiaçu/WhatsApp Image 2026-05-22 at 15.23.26.jpeg",
      "/images/serviços/Banco Bradesco S. A. - Unidade Guapiaçu/WhatsApp Image 2026-05-22 at 15.23.26 (1).jpeg",
    ],
    client: 'Banco Bradesco S.A.',
    location: 'Unidade Guapiaçu · SP',
    type: 'Manutenção e adequação de sistemas preventivos',
    year: '2026',
  },
  {
    images: [
      "/images/serviços/Edifício São Roque/WhatsApp Image 2026-05-22 at 15.21.47.jpeg",
    ],
    client: 'Edifício São Roque',
    location: 'São Paulo · SP',
    type: 'Sistema completo contra incêndio + AVCB',
    year: '2026',
  },
]

// ─── Section ──────────────────────────────────────────────────────────────────
export function ProjectsSection() {
  return (
    <section id="projetos" className="bg-offwhite px-6 lg:px-20 py-20 lg:py-28">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-12 lg:mb-14">
        <div className="flex flex-col gap-4">
          <span
            className="text-vermelho-sinal text-[11px] tracking-[0.16em] uppercase"
            style={{ fontFamily: 'IBM Plex Mono, monospace' }}
          >
            PROJETOS ENTREGUES
          </span>
          <h2
            className="text-3xl lg:text-5xl font-bold text-preto-carbono tracking-tight"
            style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '-0.02em' }}
          >
            Obras reais. Clientes reais.
          </h2>
          <p
            className="text-chumbo text-base leading-relaxed max-w-xl"
            style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
          >
            Portfólio de projetos entregues em hotéis, bancos, condomínios e institutos de pesquisa. Clique em qualquer projeto para ver as fotos.
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, i) => (
          <ProjectCard key={`${project.client}-${i}`} {...project} />
        ))}
      </div>
    </section>
  )
}
