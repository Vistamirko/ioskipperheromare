import React from 'react'

interface BrandLogoProps {
  variant?: 'dark' | 'light'
  showSubtitle?: boolean
  className?: string
}

export function BrandLogo({
  variant = 'light',
  className = '',
}: BrandLogoProps) {
  const isLight = variant === 'light'

  return (
    <div
      className={`inline-flex items-center transition-all duration-300 select-none ${
        isLight
          ? 'bg-white/95 hover:bg-white rounded-2xl px-2.5 py-1 sm:px-3 sm:py-1.5 shadow-[0_4px_16px_rgba(0,0,0,0.18)] border border-white/25 backdrop-blur-sm'
          : 'bg-transparent'
      } ${className}`}
    >
      <img
        src="/images/logo-iobioskipper.svg"
        alt="IoBioSkipper - Skipper, Biologia Marina, Guida Sub"
        width={120}
        height={76}
        className="h-9 sm:h-11 w-auto block object-contain transition-transform duration-300 group-hover:scale-105"
      />
    </div>
  )
}

