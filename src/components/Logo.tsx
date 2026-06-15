import React from 'react';

interface LogoProps {
  className?: string;
  size?: number; // Primary height/bound sizing
  variant?: 'horizontal' | 'vertical' | 'icon';
  lightText?: boolean;
}

export default function Logo({ className = '', size, variant = 'horizontal', lightText = false }: LogoProps) {
  // Brand color references
  const mainColor = lightText ? '#FFFFFF' : '#0B1E3F'; // Deep navy logo color
  const accentColor = '#06B6D4'; // Bright cyan / teal power-color

  if (variant === 'icon') {
    return (
      <svg
        id="sonoris-icon"
        viewBox="0 0 200 200"
        width={size || 48}
        height={size || 48}
        className={`select-none ${className}`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="cyanBlueGrad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>

        {/* Sound waves Left (grouped concentric arcs) */}
        <path
          d="M 35,145 A 65,65 0 0,1 35,55"
          fill="none"
          stroke="url(#cyanBlueGrad)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M 47,133 A 47,47 0 0,1 47,67"
          fill="none"
          stroke="url(#cyanBlueGrad)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />

        {/* Sound waves Right (grouped concentric arcs) */}
        <path
          d="M 165,55 A 65,65 0 0,1 165,145"
          fill="none"
          stroke="url(#cyanBlueGrad)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M 153,67 A 47,47 0 0,1 153,133"
          fill="none"
          stroke="url(#cyanBlueGrad)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />

        {/* Outer Split Circle (Magnifying Head Frame) */}
        {/* Left arc of the circle */}
        <path
          d="M 85,60 A 41,41 0 0,0 85,140"
          fill="none"
          stroke={mainColor}
          strokeWidth="6"
          strokeLinecap="round"
        />
        {/* Right arc of the circle (except bottom-right where magnifying shaft merges) */}
        <path
          d="M 115,140 A 41,41 0 0,0 128,74"
          fill="none"
          stroke={mainColor}
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* Equalizer Waveform bars */}
        <rect x="73" y="93" width="5.5" height="14" rx="2.75" fill={mainColor} />
        <rect x="82" y="85" width="5.5" height="30" rx="2.75" fill={mainColor} />
        <rect x="91" y="78" width="5.5" height="44" rx="2.75" fill={mainColor} />
        <rect x="100" y="65" width="5.5" height="70" rx="2.75" fill={mainColor} />
        <rect x="109" y="78" width="5.5" height="44" rx="2.75" fill={mainColor} />
        <rect x="118" y="85" width="5.5" height="30" rx="2.75" fill={mainColor} />
        <rect x="127" y="93" width="5.5" height="14" rx="2.75" fill={mainColor} />

        {/* Bold Diagonal Magnifying / Wrench Handle */}
        <line
          x1="124"
          y1="124"
          x2="157"
          y2="157"
          stroke={mainColor}
          strokeWidth="11"
          strokeLinecap="round"
        />

        {/* Mechanic Wrench overlay on bottom-right of split circle */}
        <path
          d="M 112,126 C 114,127 116,127 118,127 C 122,127 126,125 128,122 L 140,110 C 141,109 142,108 142,106 C 142,104 141,102 139,101 L 131,109"
          fill="none"
          stroke={mainColor}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M 125,123 C 120,115 110,111 101,114 C 98,115 95,117 93,120 L 108,135 C 109,136 110,137 111,137"
          fill="none"
          stroke={mainColor}
          strokeWidth="6.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (variant === 'vertical') {
    return (
      <div className={`flex flex-col items-center text-center ${className}`}>
        {/* Large Logo Graphic */}
        <Logo variant="icon" size={size || 160} lightText={lightText} />

        {/* Stylized Brand Word "S O N O R I S" */}
        <div className="flex items-center mt-3 select-none">
          {/* S */}
          <span 
            className="font-display font-bold text-4xl sm:text-5xl tracking-normal"
            style={{ color: mainColor }}
          >
            S
          </span>

          {/* Cyan/Teal Power Button O */}
          <span className="mx-0.5 sm:mx-1 flex items-center justify-center relative translate-y-[2px]">
            <svg viewBox="0 0 24 24" width="34" height="34" className="sm:w-[42px] sm:h-[42px]">
              {/* Arc */}
              <path
                d="M 12,21 A 9,9 0 1,1 19.3,5.7"
                fill="none"
                stroke={accentColor}
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              {/* Center Line pin */}
              <line
                x1="12"
                y1="3"
                x2="12"
                y2="12"
                stroke={accentColor}
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>
          </span>

          {/* N A R I S */}
          <span 
            className="font-display font-bold text-4xl sm:text-5xl tracking-normal uppercase"
            style={{ color: mainColor }}
          >
            naris
          </span>
        </div>

        {/* Tagline slogan with side accent lines */}
        <div className="flex items-center space-x-3 mt-3 select-none w-full max-w-sm justify-center">
          {/* Left Teal line */}
          <div className="h-[2px] flex-grow max-w-[36px] rounded" style={{ backgroundColor: accentColor }} />
          
          <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.16em] whitespace-nowrap shrink-0" style={{ color: lightText ? 'rgba(255,255,255,0.7)' : mainColor }}>
            WE HEAR. WE DIAGNOSE. WE FIX.
          </span>

          {/* Right Teal line */}
          <div className="h-[2px] flex-grow max-w-[36px] rounded" style={{ backgroundColor: accentColor }} />
        </div>
      </div>
    );
  }

  // DEFAULT: HORIZONTAL BRAND BAR (Perfect for headers)
  return (
    <div className={`flex items-center space-x-3 cursor-pointer group ${className}`}>
      {/* Icon portion left */}
      <Logo variant="icon" size={size || 44} lightText={lightText} />

      {/* Text portion right */}
      <div className="flex flex-col select-none">
        
        {/* Brand Name row */}
        <div className="flex items-center leading-none">
          {/* S */}
          <span className="font-display font-medium text-lg sm:text-xl tracking-wide uppercase transition-all" style={{ color: mainColor }}>
            S
          </span>

          {/* Mini Cyan Power button */}
          <span className="mx-[1.5px] translate-y-[0.7px]">
            <svg viewBox="0 0 24 24" width="13" height="13" className="sm:w-[15px] sm:h-[15px]">
              <path
                d="M 12,21 A 9,9 0 1,1 19.3,5.7"
                fill="none"
                stroke={accentColor}
                strokeWidth="3.4"
                strokeLinecap="round"
              />
              <line
                x1="12"
                y1="3"
                x2="12"
                y2="12"
                stroke={accentColor}
                strokeWidth="3.4"
                strokeLinecap="round"
              />
            </svg>
          </span>

          {/* NARIS */}
          <span className="font-display font-medium text-lg sm:text-xl tracking-wide uppercase" style={{ color: mainColor }}>
            naris
          </span>
        </div>

        {/* Small subtitle block */}
        <span className="text-[8px] sm:text-[9.5px] font-mono leading-none font-bold uppercase tracking-[0.12em] mt-1" style={{ color: lightText ? 'rgba(255,255,255,0.55)' : 'rgba(73, 77, 95, 0.8)' }}>
          REPAIR INTELLIGENCE
        </span>

      </div>
    </div>
  );
}
