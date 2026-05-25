interface StatsBarProps {
  tone?: 'red' | 'dark'
}

const stats = [
  { n: '25+', l: 'Anos no mercado' },
  { n: '500+', l: 'Projetos entregues' },
  { n: '100%', l: 'Conformidade AVCB' },
  { n: '24h', l: 'Atendimento emergencial' },
]

export function StatsBar({ tone = 'red' }: StatsBarProps) {
  return (
    <section 
      className={`px-6 lg:px-14 py-8 lg:py-9 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 ${
        tone === 'red' ? 'bg-vermelho-sinal' : 'bg-preto-carbono'
      }`}
    >
      {stats.map((s, i) => (
        <div
          key={s.l}
          className={`flex flex-col gap-2.5 ${
            i === 0 ? '' : 'lg:pl-7 lg:border-l'
          } ${
            tone === 'red' ? 'border-[#E0506A]' : 'border-chumbo'
          }`}
        >
          <div 
            className="text-white text-4xl lg:text-[56px] font-bold leading-none tracking-tight"
            style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '-0.03em' }}
          >
            {s.n}
          </div>
          <div 
            className={`text-[11px] tracking-[0.16em] uppercase ${
              tone === 'red' ? 'text-rosa-claro' : 'text-muted-light'
            }`}
            style={{ fontFamily: 'IBM Plex Mono, monospace' }}
          >
            {s.l}
          </div>
        </div>
      ))}
    </section>
  )
}
