import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  lightText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
  lightText = true,
}) => {
  const { dimension, textSize, subSize } = {
    sm: { dimension: 40, textSize: 'text-sm', subSize: 'text-[10px]' },
    md: { dimension: 56, textSize: 'text-base', subSize: 'text-xs' },
    lg: { dimension: 76, textSize: 'text-xl', subSize: 'text-sm' },
    xl: { dimension: 110, textSize: 'text-2xl', subSize: 'text-base' },
  }[size];

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        width={dimension}
        height={dimension}
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-md transition-transform duration-300 hover:scale-105"
        role="img"
        aria-label="Overseas Travel Assistance Logo"
      >
        <defs>
          <linearGradient id="skyGrad" x1="200" y1="40" x2="200" y2="280" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4aa5e8" />
            <stop offset="50%" stopColor="#82cafd" />
            <stop offset="100%" stopColor="#d8efff" />
          </linearGradient>

          <linearGradient id="mountainGrad1" x1="130" y1="90" x2="200" y2="250" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="35%" stopColor="#c8e4f8" />
            <stop offset="100%" stopColor="#1a4f8b" />
          </linearGradient>

          <linearGradient id="mountainGrad2" x1="270" y1="120" x2="200" y2="260" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="40%" stopColor="#a3cef1" />
            <stop offset="100%" stopColor="#0f3460" />
          </linearGradient>

          <linearGradient id="goldRimGrad" x1="50" y1="50" x2="350" y2="350" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#d4af37" />
            <stop offset="50%" stopColor="#f3e5ab" />
            <stop offset="100%" stopColor="#aa7c11" />
          </linearGradient>

          <linearGradient id="nepalRed" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#DC143C" />
            <stop offset="100%" stopColor="#9B111E" />
          </linearGradient>

          <linearGradient id="ribbonBlue" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0A2540" />
            <stop offset="100%" stopColor="#1B3B6F" />
          </linearGradient>

          <filter id="shadowGlow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000000" floodOpacity="0.25" />
          </filter>
        </defs>

        {/* Outer Embellished Medallion Rings */}
        <circle cx="200" cy="200" r="172" stroke="url(#goldRimGrad)" strokeWidth="6" fill="#f8fafc" />
        <circle cx="200" cy="200" r="162" stroke="#0f3460" strokeWidth="2.5" strokeDasharray="6 4" fill="none" opacity="0.6" />

        {/* Sunburst Rays */}
        <g stroke="#aa7c11" strokeWidth="1.5" fill="none" opacity="0.45">
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
            <path
              key={angle}
              d="M 200 36 C 208 48 214 54 220 54 C 210 52 205 45 200 36"
              transform={`rotate(${angle} 200 200)`}
            />
          ))}
        </g>

        {/* Inner Scenery Mask */}
        <clipPath id="circleClip">
          <circle cx="200" cy="180" r="135" />
        </clipPath>

        <g clipPath="url(#circleClip)">
          {/* Himalayan Sky */}
          <circle cx="200" cy="180" r="135" fill="url(#skyGrad)" />

          {/* Distant Mountains */}
          <polygon points="50,230 110,160 170,220 220,150 280,210 350,170 380,260 20,260" fill="#6baed6" opacity="0.4" />

          {/* Central Mount Everest Peak */}
          <polygon points="200,92 130,225 200,225" fill="#1b497c" />
          <polygon points="200,92 270,225 200,225" fill="#2d68a8" />
          {/* Everest Snowcap */}
          <polygon points="200,92 185,140 200,135 212,145" fill="#ffffff" />
          <polygon points="185,140 170,175 190,168 200,185 210,165 228,180 200,135" fill="#e1f1fd" />

          {/* Flanking Left Peak (Lhotse/Nuptse) */}
          <polygon points="120,145 75,235 155,235" fill="#18416d" />
          <polygon points="120,145 105,175 125,170 135,190" fill="#ffffff" />

          {/* Flanking Right Peak (Ama Dablam) */}
          <polygon points="280,150 225,235 325,235" fill="#205085" />
          <polygon points="280,150 268,180 285,175 295,195" fill="#ffffff" />

          {/* Traditional Himalayan Buddhist Stupa on right ridge */}
          <ellipse cx="265" cy="224" rx="22" ry="14" fill="#ffffff" stroke="#0a2540" strokeWidth="1" />
          <rect x="259" y="200" width="12" height="12" fill="#d4af37" stroke="#aa7c11" strokeWidth="0.8" />
          <polygon points="265,182 261,200 269,200" fill="#d4af37" stroke="#aa7c11" strokeWidth="0.6" />
          <circle cx="265" cy="180" r="2.5" fill="#d4af37" />

          {/* Multi-roof Pagoda Temple on Left (Pashupatinath silhouette) */}
          <polygon points="180,234 165,244 215,244 200,234" fill="#8b3a2b" stroke="#5a1d12" strokeWidth="1" />
          <polygon points="183,222 170,233 210,233 197,222" fill="#aa4a38" stroke="#5a1d12" strokeWidth="1" />
          <polygon points="186,211 176,221 204,221 194,211" fill="#c05c48" stroke="#5a1d12" strokeWidth="1" />
          <polygon points="190,202 188,211 192,211" fill="#f3e5ab" stroke="#d4af37" strokeWidth="0.8" />
          <circle cx="190" cy="201" r="2" fill="#d4af37" />

          {/* Swooping Flight Arc */}
          <path d="M 90,270 C 130,285 240,275 295,215" stroke="#ffffff" strokeWidth="10" strokeLinecap="round" fill="none" opacity="0.9" />
          <path d="M 90,270 C 130,285 240,275 295,215" stroke="#1b3b6f" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.85" />

          {/* International Airliner Silhouette */}
          <g transform="translate(265, 205) rotate(-38)">
            <path d="M 0,-6 L 36,-1 C 42,0 42,2 36,3 L 0,8 Z" fill="#ffffff" stroke="#0a2540" strokeWidth="1" />
            <polygon points="10,-2 2,-24 16,-20 18,-2" fill="#1b3b6f" />
            <polygon points="10,4 2,26 16,22 18,4" fill="#1b3b6f" />
            <polygon points="-4,-1 -14,-14 -6,-1" fill="#dc143c" />
          </g>
        </g>

        {/* Nepal National Double-Pennant Flag Atop Mast */}
        <g id="nepal-flag" transform="translate(195, 28)">
          <line x1="0" y1="0" x2="0" y2="70" stroke="#222" strokeWidth="3" strokeLinecap="round" />
          <circle cx="0" cy="0" r="3.5" fill="#d4af37" />
          <polygon points="0,4 46,24 16,36 46,56 0,62" fill="url(#nepalRed)" stroke="#0A2540" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Crescent Moon */}
          <path d="M 12,18 A 6 6 0 0 0 20,24 A 6 6 0 0 1 12,18 Z" fill="#ffffff" />
          <circle cx="16" cy="20" r="1.5" fill="#ffffff" />
          {/* Sun with 12 rays */}
          <circle cx="16" cy="48" r="4.5" fill="#ffffff" />
          <path d="M 16,40 L 16,56 M 8,48 L 24,48 M 10,42 L 22,54 M 10,54 L 22,42" stroke="#ffffff" strokeWidth="1.5" />
        </g>

        {/* Text Curved Path */}
        <path id="textArcBottom" d="M 60,250 A 155 155 0 0 0 340,250" fill="none" />

        {/* Base Banner Ribbon */}
        <path d="M 130,310 Q 200,320 270,310 L 265,340 Q 200,380 135,340 Z" fill="url(#nepalRed)" stroke="#0a2540" strokeWidth="3" />
        <path d="M 120,315 L 140,312 L 138,328 Z" fill="#d4af37" />
        <path d="M 280,315 L 260,312 L 262,328 Z" fill="#d4af37" />

        <text fill="#0B2545" fontSize="17" fontWeight="800" fontFamily="system-ui, sans-serif" letterSpacing="2.5">
          <textPath href="#textArcBottom" startOffset="5%" textAnchor="start">
            OVERSEAS TRAVEL ASSISTANCE
          </textPath>
        </text>

        <text x="200" y="346" textAnchor="middle" fill="#f3e5ab" fontSize="18" fontWeight="900" fontFamily="system-ui, sans-serif" letterSpacing="4" filter="drop-shadow(0px 1px 2px rgba(0,0,0,0.5))">
          ★ ★ ★
        </text>

        <circle cx="200" cy="200" r="186" stroke="#d4af37" strokeWidth="2.5" fill="none" opacity="0.8" />
      </svg>

      {showText && (
        <div className="flex flex-col text-left">
          <div className="flex items-center gap-1.5">
            <span className={`font-serif-luxury font-bold tracking-wider ${textSize} ${lightText ? 'text-white' : 'text-slate-900'}`}>
              OVERSEAS
            </span>
            <span className="font-serif-luxury font-bold tracking-wider text-rose-500">
              TRAVEL ASSISTANCE
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className={`font-sans tracking-wide ${subSize} ${lightText ? 'text-slate-300' : 'text-slate-600'}`}>
              Premium Himalayan Journeys
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
