import React from 'react'

interface BrandLogoProps {
  variant?: 'dark' | 'light'
  className?: string
}

export function BrandLogo({
  variant = 'light',
  className = '',
}: BrandLogoProps) {
  const isLight = variant === 'light'
  const logoSrc = isLight
    ? '/images/logo-iobioskipper.svg'
    : '/images/logo-iobioskipper-original.svg'

  return (
    <div
      className={`inline-flex items-center transition-all duration-300 select-none bg-transparent ${className}`}
    >
      <img
        src={logoSrc}
        alt="IoBioSkipper - Skipper, Biologia Marina, Guida Sub"
        width={120}
        height={76}
        className="h-10 sm:h-12 w-auto block object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)]"
      />
    </div>
  )
}
