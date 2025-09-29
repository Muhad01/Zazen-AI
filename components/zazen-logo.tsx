import React from 'react'

interface ZazenLogoProps {
  size?: number
  className?: string
  variant?: 'default' | 'lotus' | 'enso' | 'mountain' | 'minimal'
}

export function ZazenLogo({ size = 32, className, variant = 'default' }: ZazenLogoProps) {
  if (variant === 'lotus') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        {/* Lotus flower petals */}
        <path
          d="M24 8C26 8 28 10 28 14C28 12 30 10 34 12C32 12 30 14 30 18C30 16 32 14 36 16C34 16 32 18 32 22C32 20 34 18 38 20C36 20 34 22 34 26C34 28 32 30 28 30C30 30 32 32 30 34C30 32 28 30 24 30C26 30 28 32 26 34C26 32 24 30 20 30C22 30 24 32 22 34C22 32 20 30 16 30C20 30 22 28 22 26C22 22 20 20 18 20C22 20 24 18 24 22C24 18 26 16 28 16C24 16 22 14 22 18C22 14 20 12 18 12C22 12 24 10 24 14C24 10 26 8 24 8Z"
          fill="url(#lotusGradient)"
          opacity="0.9"
        />
        
        {/* Center circle */}
        <circle
          cx="24"
          cy="24"
          r="8"
          fill="url(#centerGradient)"
        />
        
        {/* Inner peace dot */}
        <circle
          cx="24"
          cy="24"
          r="3"
          fill="white"
          opacity="0.95"
        />
        
        <defs>
          <linearGradient id="lotusGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="50%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
          
          <radialGradient id="centerGradient" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#F3E8FF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.7" />
          </radialGradient>
        </defs>
      </svg>
    )
  }

  if (variant === 'enso') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        {/* Zen circle (Enso) - incomplete circle representing enlightenment */}
        <path
          d="M24 6C33 6 40 13 40 24C40 35 33 42 24 42C18 42 12 38 10 32"
          stroke="url(#ensoGradient)"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
        
        {/* Small meditation stone */}
        <circle
          cx="24"
          cy="24"
          r="3"
          fill="url(#stoneGradient)"
          opacity="0.8"
        />
        
        <defs>
          <linearGradient id="ensoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="50%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
          
          <radialGradient id="stoneGradient">
            <stop offset="0%" stopColor="#F3E8FF" />
            <stop offset="100%" stopColor="#7C3AED" />
          </radialGradient>
        </defs>
      </svg>
    )
  }

  if (variant === 'mountain') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        {/* Mountain ranges representing meditation and mindfulness */}
        <path
          d="M4 30L12 18L20 24L28 14L36 22L44 16L44 40L4 40Z"
          fill="url(#mountainGradient1)"
          opacity="0.8"
        />
        
        <path
          d="M8 34L16 26L24 30L32 22L40 28L44 24L44 40L8 40Z"
          fill="url(#mountainGradient2)"
          opacity="0.6"
        />
        
        {/* Sun/moon representing enlightenment */}
        <circle
          cx="36"
          cy="16"
          r="5"
          fill="url(#sunGradient)"
        />
        
        {/* Meditation figure silhouette */}
        <path
          d="M22 32C22 30 23 29 24 29C25 29 26 30 26 32V36H22V32Z"
          fill="white"
          opacity="0.9"
        />
        
        <circle
          cx="24"
          cy="27"
          r="2"
          fill="white"
          opacity="0.9"
        />
        
        <defs>
          <linearGradient id="mountainGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4C1D95" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
          
          <linearGradient id="mountainGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
          
          <radialGradient id="sunGradient">
            <stop offset="0%" stopColor="#FEF3C7" />
            <stop offset="100%" stopColor="#F59E0B" />
          </radialGradient>
        </defs>
      </svg>
    )
  }

  if (variant === 'minimal') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        {/* Simple geometric zen design */}
        <circle
          cx="24"
          cy="24"
          r="18"
          stroke="url(#minimalGradient)"
          strokeWidth="2"
          fill="none"
          opacity="0.8"
        />
        
        <circle
          cx="24"
          cy="24"
          r="6"
          fill="url(#minimalFill)"
        />
        
        <circle
          cx="24"
          cy="24"
          r="2"
          fill="white"
          opacity="0.9"
        />
        
        <defs>
          <linearGradient id="minimalGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
          
          <radialGradient id="minimalFill">
            <stop offset="0%" stopColor="#F3E8FF" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.4" />
          </radialGradient>
        </defs>
      </svg>
    )
  }

  // Default variant - balanced stones representing zen meditation
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Outer circle representing wholeness and universe */}
      <circle
        cx="24"
        cy="24"
        r="20"
        stroke="url(#outerGradient)"
        strokeWidth="2"
        fill="none"
        opacity="0.6"
      />
      
      {/* Balanced meditation stones */}
      <ellipse
        cx="24"
        cy="30"
        rx="12"
        ry="4"
        fill="url(#stone1Gradient)"
        opacity="0.8"
      />
      
      <ellipse
        cx="24"
        cy="24"
        rx="9"
        ry="3.5"
        fill="url(#stone2Gradient)"
        opacity="0.9"
      />
      
      <ellipse
        cx="24"
        cy="19"
        rx="6"
        ry="3"
        fill="url(#stone3Gradient)"
      />
      
      <ellipse
        cx="24"
        cy="15"
        rx="3.5"
        ry="2"
        fill="url(#stone4Gradient)"
      />
      
      {/* Top meditation point */}
      <circle
        cx="24"
        cy="15"
        r="2"
        fill="white"
        opacity="0.95"
      />
      
      {/* Subtle energy waves */}
      <path
        d="M8 24Q24 20 40 24"
        stroke="url(#energyGradient)"
        strokeWidth="1"
        fill="none"
        opacity="0.3"
      />
      <path
        d="M8 24Q24 28 40 24"
        stroke="url(#energyGradient)"
        strokeWidth="1"
        fill="none"
        opacity="0.3"
      />
      
      <defs>
        <linearGradient id="outerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        
        <linearGradient id="stone1Gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E2E8F0" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.3" />
        </linearGradient>
        
        <linearGradient id="stone2Gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F1F5F9" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#A855F7" stopOpacity="0.4" />
        </linearGradient>
        
        <linearGradient id="stone3Gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F8FAFC" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.6" />
        </linearGradient>
        
        <linearGradient id="stone4Gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.7" />
        </linearGradient>
        
        <linearGradient id="energyGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.4" />
          <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.4" />
        </linearGradient>
      </defs>
    </svg>
  )
}
