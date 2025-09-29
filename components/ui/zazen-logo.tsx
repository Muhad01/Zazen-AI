import React from 'react'

interface ZazenLogoProps {
  className?: string
  size?: number
}

export function ZazenLogo({ className = "", size = 32 }: ZazenLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Outer circle representing the universe/wholeness */}
      <circle
        cx="16"
        cy="16"
        r="15"
        stroke="url(#gradient1)"
        strokeWidth="1.5"
        fill="none"
        opacity="0.8"
      />
      
      {/* Inner meditation circle */}
      <circle
        cx="16"
        cy="16"
        r="10"
        fill="url(#gradient2)"
        opacity="0.9"
      />
      
      {/* Zen stone/pebble in center */}
      <ellipse
        cx="16"
        cy="15"
        rx="4"
        ry="3"
        fill="url(#gradient3)"
        opacity="0.95"
      />
      
      {/* Small dot representing inner peace/focus */}
      <circle
        cx="16"
        cy="15"
        r="1.5"
        fill="white"
        opacity="0.9"
      />
      
      {/* Subtle zen lines representing breath/energy */}
      <path
        d="M6 16 Q16 12 26 16"
        stroke="url(#gradient4)"
        strokeWidth="0.8"
        fill="none"
        opacity="0.4"
      />
      <path
        d="M6 16 Q16 20 26 16"
        stroke="url(#gradient4)"
        strokeWidth="0.8"
        fill="none"
        opacity="0.4"
      />
      
      <defs>
        <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        
        <radialGradient id="gradient2" cx="50%" cy="40%">
          <stop offset="0%" stopColor="#F3E8FF" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.1" />
        </radialGradient>
        
        <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E879F9" />
          <stop offset="50%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        
        <linearGradient id="gradient4" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.6" />
          <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.6" />
        </linearGradient>
      </defs>
    </svg>
  )
}

// Alternative simpler version
export function ZazenLogoSimple({ className = "", size = 32 }: ZazenLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Zen circle (Enso) */}
      <path
        d="M16 3 C25 3 29 9 29 16 C29 23 25 29 16 29 C10 29 6 25 6 19"
        stroke="url(#simpleGradient)"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      
      {/* Center dot */}
      <circle
        cx="16"
        cy="16"
        r="2"
        fill="url(#centerGradient)"
      />
      
      <defs>
        <linearGradient id="simpleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        
        <radialGradient id="centerGradient">
          <stop offset="0%" stopColor="#F3E8FF" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </radialGradient>
      </defs>
    </svg>
  )
}
