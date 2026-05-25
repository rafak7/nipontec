import { IconUsers, IconShield, IconClock, IconAward } from './icons'

interface PilarCardProps {
  num: string
  title: string
  description: string
  icon: React.ComponentType<{ size?: number; stroke?: string }>
}

function PilarCard({ num, title, description, icon: Icon }: PilarCardProps) {
  return (
    <div className="bg-grafite border border-chumbo p-6 flex flex-col gap-5">
      <div className="flex justify-between items-start">
        <span 
          className="text-vermelho-sinal text-[11px] tracking-[0.04em]"
          style={{ fontFamily: 'IBM Plex Mono, monospace' }}
        >
          {num}
        </span>
        <Icon size={20} stroke="#C8102E" />
      </div>
      <h3 
        className="text-white text-lg font-medium"
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        {title}
      </h3>
      <p 
        className="text-muted-light text-[13px] leading-relaxed"
        style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
      >
        {description}
      </p>
    </div>
  )
}

const pilares = [
  {
    num: '01',
    title: 'Equipe técnica certificada',
    description: 'Engenheiros responsáveis registrados no CREA e instaladores treinados em normas vigentes.',
    icon: IconUsers,
  },
  {
    num: '02',
    title: 'Conformidade total',
    description: 'Cada projeto entregue dentro das exigências do Corpo de Bombeiros do Estado de São Paulo.',
    icon: IconShield,
  },
  {
    num: '03',
    title: 'Atendimento 24h',
    description: 'Plantão técnico para chamados emergenciais em hotéis, shoppings e centros de eventos.',
    icon: IconClock,
  },
  {
    num: '04',
    title: 'Mais de 25 anos',
    description: 'Operação contínua em São Paulo desde 2000, com obras em mais de 500 empreendimentos.',
    icon: IconAward,
  },
]

export function PilaresSection() {
  return (
    <section id="sobre" className="bg-preto-carbono text-white px-6 lg:px-20 py-20 lg:py-28">
      {/* Header */}
      <div className="grid lg:grid-cols-[1fr_1.6fr] gap-8 lg:gap-20 mb-12 lg:mb-14">
        <div className="flex flex-col gap-4">
          <span 
            className="text-vermelho-sinal text-[11px] tracking-[0.16em] uppercase"
            style={{ fontFamily: 'IBM Plex Mono, monospace' }}
          >
            POR QUE NIPONTEC
          </span>
          <h2 
            className="text-3xl lg:text-[52px] font-bold leading-tight tracking-tight"
            style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '-0.02em' }}
          >
            Quatro garantias técnicas.
          </h2>
        </div>
        <p 
          className="text-muted-light text-base lg:text-[17px] leading-relaxed self-end"
          style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
        >
          Não vendemos pacotes. Estruturamos a operação de prevenção do imóvel — do desenho hidráulico ao plano de manutenção — e respondemos por ela ao longo dos anos.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {pilares.map((pilar) => (
          <PilarCard key={pilar.num} {...pilar} />
        ))}
      </div>
    </section>
  )
}
