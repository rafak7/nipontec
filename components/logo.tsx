interface LogoProps {
  variant?: 'light' | 'dark' | 'red'
  className?: string
}

export function Logo({ variant = 'light', className = '' }: LogoProps) {
  return (
    <div className={`inline-flex items-center ${className}`}>
      <img
        src="/images/logo.png"
        alt="Nipontec"
        className="h-10 w-auto object-contain transition-transform duration-300 hover:scale-[1.03]"
        style={{ contentVisibility: 'auto' }}
      />
    </div>
  )
}
