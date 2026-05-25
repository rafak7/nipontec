// Minimal stroke icons (Lucide-style). Single-color, 24px viewport.

interface IconProps {
  size?: number
  stroke?: string
  strokeWidth?: number
  fill?: string
  className?: string
}

const Icon = ({ 
  d, 
  size = 24, 
  stroke = 'currentColor', 
  strokeWidth = 1.5, 
  fill = 'none', 
  children,
  className 
}: IconProps & { d?: string; children?: React.ReactNode }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill={fill} 
    stroke={stroke} 
    strokeWidth={strokeWidth} 
    strokeLinecap="round" 
    strokeLinejoin="round"
    className={className}
  >
    {d ? <path d={d} /> : children}
  </svg>
)

// Sprinkler (droplet)
export const IconDroplet = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 2.5s6 7 6 11.5a6 6 0 1 1-12 0c0-4.5 6-11.5 6-11.5z" />
  </Icon>
)

// Bell — detection
export const IconBell = (p: IconProps) => (
  <Icon {...p}>
    <path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8" />
    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
  </Icon>
)

// Door
export const IconDoor = (p: IconProps) => (
  <Icon {...p}>
    <path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16" />
    <path d="M3 21h18" />
    <circle cx={15} cy={12} r={0.6} fill="currentColor" stroke="none" />
  </Icon>
)

// Flame — extinguisher
export const IconFlame = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 22a7 7 0 0 0 7-7c0-3-2-5-3-7-1.2 2-3 2-4-1-1 4-7 5-7 8a7 7 0 0 0 7 7z" />
  </Icon>
)

// Bulb — emergency light
export const IconBulb = (p: IconProps) => (
  <Icon {...p}>
    <path d="M9 21h6" />
    <path d="M10 17h4" />
    <path d="M12 3a6 6 0 0 0-4 10.5c1 1 1.5 1.8 1.5 3.5h5c0-1.7.5-2.5 1.5-3.5A6 6 0 0 0 12 3z" />
  </Icon>
)

// Certificate — AVCB
export const IconCert = (p: IconProps) => (
  <Icon {...p}>
    <rect x={3} y={4} width={18} height={14} rx={1} />
    <path d="M7 9h10M7 12h6" />
    <circle cx={17} cy={15} r={2.2} />
    <path d="M15.5 17l-1 4 2.5-1.5 2.5 1.5-1-4" />
  </Icon>
)

// Phone
export const IconPhone = (p: IconProps) => (
  <Icon {...p}>
    <path d="M22 16.92v2.5a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 3.7 2 2 0 0 1 4.11 1.5h2.5a2 2 0 0 1 2 1.72c.12.9.34 1.78.66 2.62a2 2 0 0 1-.45 2.11L7.6 9.18a16 16 0 0 0 6 6l1.23-1.23a2 2 0 0 1 2.11-.45c.84.32 1.72.54 2.62.66a2 2 0 0 1 1.72 2z" />
  </Icon>
)

// Mail
export const IconMail = (p: IconProps) => (
  <Icon {...p}>
    <rect x={3} y={5} width={18} height={14} rx={1} />
    <path d="M3 7l9 7 9-7" />
  </Icon>
)

// Arrow right
export const IconArrow = (p: IconProps) => (
  <Icon {...p}>
    <path d="M5 12h14M13 5l7 7-7 7" />
  </Icon>
)

// Shield (conformidade)
export const IconShield = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5l8-3z" />
    <path d="M9 12l2 2 4-4" />
  </Icon>
)

// Clock 24h
export const IconClock = (p: IconProps) => (
  <Icon {...p}>
    <circle cx={12} cy={12} r={9} />
    <path d="M12 7v5l3 2" />
  </Icon>
)

// Award
export const IconAward = (p: IconProps) => (
  <Icon {...p}>
    <circle cx={12} cy={9} r={6} />
    <path d="M8.5 13.5L7 21l5-3 5 3-1.5-7.5" />
  </Icon>
)

// Users (equipe)
export const IconUsers = (p: IconProps) => (
  <Icon {...p}>
    <circle cx={9} cy={8} r={3.5} />
    <path d="M2 21c0-3.5 3-6 7-6s7 2.5 7 6" />
    <circle cx={17} cy={9} r={2.5} />
    <path d="M22 19c0-2.5-2-4.5-5-4.5" />
  </Icon>
)

// Quote
export const IconQuote = (p: IconProps) => (
  <Icon {...p}>
    <path d="M7 7c-2 0-3 2-3 4v6h6v-6H6c0-2 1-3 2-3V7zm10 0c-2 0-3 2-3 4v6h6v-6h-4c0-2 1-3 2-3V7z" />
  </Icon>
)

// Menu
export const IconMenu = (p: IconProps) => (
  <Icon {...p}>
    <path d="M3 6h18M3 12h18M3 18h18" />
  </Icon>
)

// Check
export const IconCheck = (p: IconProps) => (
  <Icon {...p}>
    <path d="M4 12l5 5L20 6" />
  </Icon>
)

// Plus
export const IconPlus = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 5v14M5 12h14" />
  </Icon>
)

// Instagram
export const IconIG = (p: IconProps) => (
  <Icon {...p}>
    <rect x={3} y={3} width={18} height={18} rx={4} />
    <circle cx={12} cy={12} r={4} />
    <circle cx={17.5} cy={6.5} r={0.7} fill="currentColor" stroke="none" />
  </Icon>
)

// LinkedIn
export const IconLI = (p: IconProps) => (
  <Icon {...p}>
    <rect x={3} y={3} width={18} height={18} rx={2} />
    <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
  </Icon>
)

// ChevronLeft
export const IconChevronLeft = (p: IconProps) => (
  <Icon {...p}>
    <path d="M15 18l-6-6 6-6" />
  </Icon>
)

// ChevronRight
export const IconChevronRight = (p: IconProps) => (
  <Icon {...p}>
    <path d="M9 18l6-6-6-6" />
  </Icon>
)
