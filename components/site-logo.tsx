import Link from 'next/link'

interface SiteLogoProps {
  className?: string
  priority?: boolean
}

export function SiteLogo({ className = 'h-14 w-32' }: SiteLogoProps) {
  return (
    <Link
      href="/"
      className={`relative flex shrink-0 items-center ${className}`}
      aria-label="Diák Munka főoldal"
    >
      <span className="whitespace-nowrap text-xl font-extrabold leading-none tracking-tight text-foreground">
        Diák<span className="text-primary">Munka</span>
      </span>
    </Link>
  )
}
