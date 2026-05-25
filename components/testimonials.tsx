import { IconQuote } from './icons'

interface TestimonialCardProps {
  quote: string
  name: string
  role: string
  company: string
}

function TestimonialCard({ quote, name, role, company }: TestimonialCardProps) {
  return (
    <div className="bg-white border border-cinza-claro p-7 lg:p-8 flex flex-col gap-6">
      <IconQuote size={36} stroke="#C8102E" />
      <p 
        className="text-preto-carbono text-base lg:text-[17px] leading-relaxed flex-1"
        style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
      >
        {quote}
      </p>
      <div className="pt-4 border-t border-cinza-claro flex flex-col gap-0.5">
        <span 
          className="font-semibold text-[13px] text-preto-carbono"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          {name}
        </span>
        <span 
          className="text-chumbo text-xs"
          style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
        >
          {role} · {company}
        </span>
      </div>
    </div>
  )
}

const testimonials = [
  {
    quote: 'Renovaram o AVCB de três unidades sem interromper a operação. Cronograma cumprido na data.',
    name: 'Marina Vasconcelos',
    role: 'Gerente de Engenharia',
    company: 'Rede Pauliceia Hotéis',
  },
  {
    quote: 'O laudo técnico chegou pronto para a vistoria. O Corpo de Bombeiros aprovou na primeira ida.',
    name: 'Eduardo Tanaka',
    role: 'Diretor de Operações',
    company: 'Shopping Vila Olímpia',
  },
  {
    quote: 'Atenderam um chamado às 3h da manhã num evento de 8.000 pessoas. Resolveram em uma hora.',
    name: 'Patrícia Romão',
    role: 'Coord. Facilities',
    company: 'Centro de Convenções Anhembi',
  },
]

export function TestimonialsSection() {
  return (
    <section className="bg-offwhite px-6 lg:px-20 py-20 lg:py-28">
      {/* Header */}
      <div className="flex flex-col gap-4 mb-12 lg:mb-14 max-w-2xl">
        <span 
          className="text-vermelho-sinal text-[11px] tracking-[0.16em] uppercase"
          style={{ fontFamily: 'IBM Plex Mono, monospace' }}
        >
          QUEM OPEROU CONOSCO
        </span>
        <h2 
          className="text-3xl lg:text-5xl font-bold text-preto-carbono tracking-tight text-balance"
          style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '-0.02em' }}
        >
          Operadores que confiaram a engenharia.
        </h2>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {testimonials.map((testimonial) => (
          <TestimonialCard key={testimonial.name} {...testimonial} />
        ))}
      </div>
    </section>
  )
}
