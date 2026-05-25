import { IconArrow } from './icons'

const metrics = [
  { k: 'PRAZO MÉDIO', v: '45 dias úteis' },
  { k: 'APROVAÇÃO 1ª VISTORIA', v: '100%' },
  { k: 'IMÓVEIS REGULARIZADOS', v: '500+ desde 2000' },
  { k: 'ATENDIMENTO TÉCNICO', v: '24 horas' },
]

export function AVCBSection() {
  return (
    <section id="avcb" className="bg-vermelho-sinal text-white px-6 lg:px-20 py-20 lg:py-28">
      <div className="grid lg:grid-cols-[1.6fr_1fr] gap-12 lg:gap-20 items-center">
        {/* Content */}
        <div className="flex flex-col gap-7">
          <span 
            className="text-rosa-claro text-[11px] tracking-[0.12em] uppercase"
            style={{ fontFamily: 'IBM Plex Mono, monospace' }}
          >
            RENOVAÇÃO DE AVCB · 2026
          </span>
          
          <h2 
            className="text-4xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight"
            style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '-0.02em' }}
          >
            Seu AVCB<br />vence em 2026?
          </h2>
          
          <p 
            className="text-lg text-[#FBEEEE] leading-relaxed max-w-xl"
            style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
          >
            Renovamos com prazo garantido. Sem dor de cabeça com o Corpo de Bombeiros, sem interrupção da operação, sem custo escondido na vistoria.
          </p>
          
          <div className="flex flex-wrap gap-3 mt-2">
            <button className="inline-flex items-center gap-2 bg-white hover:bg-offwhite text-vermelho-sinal font-medium px-6 py-3 transition-colors">
              Quero renovar agora
              <IconArrow size={14} stroke="#C8102E" />
            </button>
            <button className="inline-flex items-center gap-2 border border-white/80 hover:bg-white/10 text-white font-medium px-6 py-3 transition-colors">
              Falar com técnico
            </button>
          </div>
        </div>

        {/* Metrics */}
        <div className="flex flex-col gap-3.5 lg:border-l lg:border-white/25 lg:pl-10">
          {metrics.map((r, i, arr) => (
            <div 
              key={r.k} 
              className={`flex flex-col gap-1 ${
                i === arr.length - 1 ? '' : 'pb-3.5 border-b border-white/20'
              }`}
            >
              <span 
                className="text-rosa-claro text-[11px] tracking-[0.12em]"
                style={{ fontFamily: 'IBM Plex Mono, monospace' }}
              >
                {r.k}
              </span>
              <span 
                className="text-white text-[22px] font-medium tracking-tight"
                style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '-0.01em' }}
              >
                {r.v}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
