import { IconArrow } from './icons'

export function Hero() {
  return (
    <section className="relative bg-preto-carbono text-white overflow-hidden">
      {/* Decorative mark */}
      <div 
        aria-hidden 
        className="absolute -right-20 -top-10 w-[520px] h-[520px] opacity-[0.06] pointer-events-none"
      >
        <div 
          className="w-full h-full bg-vermelho-sinal"
          style={{ clipPath: 'polygon(0 100%, 100% 100%, 100% 0)' }}
        />
      </div>

      <div className="relative px-6 lg:px-20 py-16 lg:py-24 min-h-[85vh] flex flex-col justify-between gap-12">
        {/* Main content */}
        <div className="flex flex-col gap-8 max-w-4xl">
          <span 
            className="text-[11px] text-vermelho-sinal tracking-[0.16em] uppercase"
            style={{ fontFamily: 'IBM Plex Mono, monospace' }}
          >
            SISTEMAS CONTRA INCÊNDIO · DESDE 2000
          </span>
          
          <h1 
            className="text-4xl sm:text-5xl lg:text-7xl xl:text-[80px] font-bold leading-[1.05] tracking-tight text-balance"
            style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '-0.02em' }}
          >
            Proteção técnica<br />
            para quem<br />
            não pode parar.
          </h1>
          
          <p 
            className="text-base lg:text-lg text-muted-light max-w-xl leading-relaxed"
            style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
          >
            Projetamos, instalamos e renovamos sistemas de combate a incêndio em hotéis, shoppings e centros de eventos. Em São Paulo, há 25 anos, sem deixar de cumprir prazo.
          </p>
          
          <div className="flex flex-wrap gap-3 mt-2">
            <button className="inline-flex items-center gap-2 bg-vermelho-sinal hover:bg-vermelho-brasa text-white font-medium px-6 py-3 transition-colors">
              Solicitar orçamento
              <IconArrow size={14} />
            </button>
            <button className="inline-flex items-center gap-2 border border-chumbo hover:border-cinza-claro text-white font-medium px-6 py-3 transition-colors">
              Ver projetos entregues
            </button>
          </div>
        </div>

        {/* Bottom info */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8">
          <div className="flex flex-wrap gap-6 lg:gap-8">
            {[
              { k: 'CREA-SP', v: '5070417' },
              { k: 'NBR', v: '17240 · 13714 · 10898' },
              { k: 'CB-SP', v: 'Vistorias aprovadas' },
            ].map((s) => (
              <div 
                key={s.k} 
                className="flex flex-col gap-1 pl-4 border-l border-grafite"
              >
                <span 
                  className="text-vermelho-sinal text-[11px] tracking-[0.12em]"
                  style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                >
                  {s.k}
                </span>
                <span 
                  className="text-cinza-claro text-sm"
                  style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                >
                  {s.v}
                </span>
              </div>
            ))}
          </div>
          
          <span 
            className="text-chumbo text-[11px] tracking-[0.08em]"
            style={{ fontFamily: 'IBM Plex Mono, monospace' }}
          >
            SP · 23°33&apos;S 46°38&apos;W
          </span>
        </div>
      </div>
    </section>
  )
}
