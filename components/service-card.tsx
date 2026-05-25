import { 
  IconDroplet, 
  IconBell, 
  IconDoor, 
  IconFlame, 
  IconBulb, 
  IconCert 
} from './icons'
import Image from 'next/image'

interface ServiceCardProps {
  icon: React.ComponentType<{ size?: number; className?: string }>
  title: string
  description: string
  meta: string
  imageUrl?: string // optional image path
}

function ServiceCard({ icon: Icon, title, description, meta, imageUrl }: ServiceCardProps) {
  return (
    <div className="bg-white border border-cinza-claro border-l-[3px] border-l-vermelho-sinal p-5 lg:p-6 flex flex-col gap-4">
      {imageUrl ? (
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md mb-3">
          <Image src={imageUrl} alt={title} fill className="object-cover transition-transform duration-300 hover:scale-105" />
        </div>
      ) : (
        <Icon size={28} className="text-preto-carbono" />
      )}
      <div className="flex flex-col gap-1.5">
        <h3 
          className="text-base font-medium text-preto-carbono"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          {title}
        </h3>
        <p 
          className="text-[13px] text-chumbo leading-relaxed"
          style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
        >
          {description}
        </p>
      </div>
      <div 
        className="mt-auto pt-3 border-t border-cinza-claro text-[11px] text-chumbo tracking-[0.04em]"
        style={{ fontFamily: 'IBM Plex Mono, monospace' }}
      >
        {meta}
      </div>
    </div>
  )
}

const services = [
  {
    icon: IconDroplet,
    title: 'Sprinklers e hidrantes',
    description: 'Projeto, instalação e manutenção de sistemas hidráulicos preventivos sob NBR 13714.',
    meta: 'NBR 13714',
  },
  {
    icon: IconBell,
    title: 'Detecção e alarme',
    description: 'Centrais endereçáveis, detectores de fumaça e sirenes, com programação e teste anual.',
    meta: 'NBR 17240',
  },
  {
    icon: IconDoor,
    title: 'Portas corta-fogo',
    description: 'Fornecimento e instalação P-30, P-60 e P-90 com selo do Corpo de Bombeiros.',
    meta: 'NBR 11742',
  },
  {
    icon: IconFlame,
    title: 'Extintores',
    description: 'Carga, recarga e teste hidrostático. Locação para obras e eventos temporários.',
    meta: 'NBR 12962',
  },
  {
    icon: IconBulb,
    title: 'Iluminação de emergência',
    description: 'Blocos autônomos, centrais e sinalização de rota de fuga conforme NBR 10898.',
    meta: 'NBR 10898',
  },
  {
    icon: IconCert,
    title: 'AVCB completo',
    description: 'Projeto técnico, execução, vistoria e renovação junto ao Corpo de Bombeiros de SP.',
    meta: 'CB-SP',
  },
]

import { IconArrow } from './icons'

export function ServicesSection() {
  return (
    <section id="servicos" className="bg-offwhite px-6 lg:px-20 py-20 lg:py-28">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-12 lg:mb-14">
        <div className="flex flex-col gap-4 max-w-2xl">
          <span 
            className="text-vermelho-sinal text-[11px] tracking-[0.16em] uppercase"
            style={{ fontFamily: 'IBM Plex Mono, monospace' }}
          >
            O QUE FAZEMOS
          </span>
          <h2 
            className="text-3xl lg:text-5xl font-bold text-preto-carbono tracking-tight"
            style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '-0.02em' }}
          >
            Soluções completas em prevenção
          </h2>
          <p 
            className="text-base text-chumbo leading-relaxed max-w-xl"
            style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
          >
            Da casa de bombas ao laudo final — cada etapa executada pela mesma equipe, sob a mesma responsabilidade técnica.
          </p>
        </div>
        
        <a 
          href="#" 
          className="inline-flex items-center gap-2 text-vermelho-sinal text-sm border-b border-vermelho-sinal pb-1 hover:opacity-80 transition-opacity"
          style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
        >
          Ver todos os serviços
          <IconArrow size={14} />
        </a>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </div>
    </section>
  )
}
