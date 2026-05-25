import Link from 'next/link'
import { Logo } from './logo'
import { IconIG, IconLI } from './icons'

const footerColumns = [
  {
    title: 'SERVIÇOS',
    links: ['Sprinklers', 'Detecção e alarme', 'Portas corta-fogo', 'Extintores', 'Iluminação de emergência', 'AVCB completo'],
  },
  {
    title: 'INSTITUCIONAL',
    links: ['Sobre a Nipontec', 'Projetos entregues', 'Blog técnico', 'Política de privacidade', 'Trabalhe conosco'],
  },
  {
    title: 'CONTATO',
    links: ['Av. Paulista, 1.842 · cj. 312', 'Bela Vista · São Paulo / SP', '(11) 4002-8922', 'contato@nipontec.com.br', 'CNPJ 03.412.998/0001-44'],
  },
]

export function Footer() {
  return (
    <footer id="contato" className="bg-preto-carbono text-cinza-claro">
      <div className="px-6 lg:px-20 pt-16 lg:pt-20 pb-8">
        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10 lg:gap-12 mb-16">
          {/* Brand column */}
          <div className="flex flex-col gap-5">
            <Logo variant="dark" />
            <p 
              className="text-muted-light text-[13px] leading-relaxed max-w-[280px]"
              style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
            >
              Sistemas contra incêndio para hotéis, shoppings e centros de eventos em São Paulo. Projetamos, instalamos, garantimos prazo.
            </p>
            <div className="flex gap-2.5">
              <a 
                href="#" 
                className="w-9 h-9 border border-chumbo flex items-center justify-center hover:border-cinza-claro transition-colors"
              >
                <IconIG size={16} />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 border border-chumbo flex items-center justify-center hover:border-cinza-claro transition-colors"
              >
                <IconLI size={16} />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {footerColumns.map((col) => (
            <div key={col.title} className="flex flex-col gap-3.5">
              <span 
                className="text-vermelho-sinal text-[11px] tracking-[0.12em]"
                style={{ fontFamily: 'IBM Plex Mono, monospace' }}
              >
                {col.title}
              </span>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((item) => (
                  <li key={item}>
                    {col.title === 'CONTATO' ? (
                      <span 
                        className="text-cinza-claro text-[13px]"
                        style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                      >
                        {item}
                      </span>
                    ) : (
                      <Link 
                        href="#" 
                        className="text-cinza-claro text-[13px] hover:text-white transition-colors"
                        style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                      >
                        {item}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-grafite mb-6" />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <span 
            className="text-muted-light text-[11px] tracking-[0.04em] text-center sm:text-left"
            style={{ fontFamily: 'IBM Plex Mono, monospace' }}
          >
            © 2026 Nipontec Sistemas Contra Incêndio · Todos os direitos reservados
          </span>
          <span 
            className="text-chumbo text-[11px] tracking-[0.04em]"
            style={{ fontFamily: 'IBM Plex Mono, monospace' }}
          >
            SP · CNPJ 03.412.998/0001-44
          </span>
        </div>
      </div>
    </footer>
  )
}
