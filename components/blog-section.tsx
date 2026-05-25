import { IconArrow } from './icons'

interface BlogPost {
  id: number
  tag: string
  title: string
  excerpt: string
  date: string
  readTime: string
  imageUrl: string
}

const posts: BlogPost[] = [
  {
    id: 1,
    tag: 'Legislação e AVCB',
    title: 'Novas diretrizes do Corpo de Bombeiros de SP para 2026',
    excerpt: 'Entenda as principais atualizações na Instrução Técnica e como elas impactam a renovação do AVCB em condomínios comerciais.',
    date: '15 Mai 2026',
    readTime: '5 min de leitura',
    imageUrl: '/placeholder.jpg',
  },
  {
    id: 2,
    tag: 'Sistemas Hidráulicos',
    title: 'Manutenção de Sprinklers: Guia completo para grandes áreas',
    excerpt: 'Como a periodicidade correta de testes e a manutenção preventiva evitam sinistros graves em galpões logísticos e shoppings.',
    date: '08 Mai 2026',
    readTime: '7 min de leitura',
    imageUrl: '/placeholder.jpg',
  },
  {
    id: 3,
    tag: 'Prevenção e Tecnologia',
    title: 'Sistemas de detecção precoce de fumaça por amostragem de ar',
    excerpt: 'Descubra como a tecnologia de aspiração ativa protege servidores, data centers e acervos de alto valor contra princípios de incêndio.',
    date: '28 Abr 2026',
    readTime: '4 min de leitura',
    imageUrl: '/placeholder.jpg',
  },
]

export function BlogSection() {
  return (
    <section id="blog" className="bg-white px-6 lg:px-20 py-20 lg:py-28 border-t border-grafite/10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 lg:mb-16">
        <div className="flex flex-col gap-4">
          <span 
            className="text-vermelho-sinal text-[11px] tracking-[0.16em] uppercase font-semibold"
            style={{ fontFamily: 'IBM Plex Mono, monospace' }}
          >
            CONTEÚDO TÉCNICO
          </span>
          <h2 
            className="text-3xl lg:text-[52px] font-bold leading-tight tracking-tight text-preto-carbono"
            style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '-0.02em' }}
          >
            Blog & Inteligência
          </h2>
        </div>
        <p 
          className="text-chumbo text-sm lg:text-base leading-relaxed max-w-md mt-4 md:mt-0"
          style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
        >
          Artigos detalhados desenvolvidos por nosso time de engenharia para guiar gestores de facilities, síndicos e incorporadores.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {posts.map((post) => (
          <article 
            key={post.id} 
            className="group flex flex-col justify-between border border-cinza-claro bg-offwhite p-5 transition-all duration-300 hover:border-preto-carbono/30 hover:shadow-lg hover:shadow-black/[0.02]"
          >
            <div>
              {/* Image Container with zoom effect */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-grafite mb-5">
                <img 
                  src={post.imageUrl} 
                  alt={post.title}
                  className="h-full w-full object-cover grayscale opacity-90 transition-transform duration-500 group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-100"
                />
                <div className="absolute top-3 left-3 bg-preto-carbono text-white text-[10px] uppercase tracking-wider font-semibold px-2.5 py-1">
                  {post.tag}
                </div>
              </div>

              {/* Title & Metadata */}
              <div className="flex items-center gap-3 text-muted-foreground text-[11px] mb-2.5" style={{ fontFamily: 'IBM Plex Mono, monospace' }}>
                <span>{post.date}</span>
                <span className="w-1 h-1 bg-cinza-claro rounded-full" />
                <span>{post.readTime}</span>
              </div>

              <h3 
                className="text-preto-carbono text-lg font-bold leading-snug group-hover:text-vermelho-sinal transition-colors mb-3"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {post.title}
              </h3>

              <p 
                className="text-chumbo text-[13px] leading-relaxed mb-6"
                style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
              >
                {post.excerpt}
              </p>
            </div>

            {/* Link button */}
            <div className="inline-flex items-center gap-1.5 text-preto-carbono font-medium text-xs tracking-wider uppercase group/link pointer-events-none mt-auto">
              <span>Ler artigo técnico</span>
              <IconArrow 
                size={12} 
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:text-vermelho-sinal" 
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
