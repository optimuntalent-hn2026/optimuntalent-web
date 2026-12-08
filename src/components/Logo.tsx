import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  showSlogan?: boolean;
  theme?: 'dark' | 'light';
  useImage?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
  showSlogan = true,
  theme = 'dark',
  useImage = false,
}) => {
  // Dimension tokens
  const emblemSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20',
  };

  const titleSizes = {
    sm: 'text-base',
    md: 'text-lg sm:text-xl',
    lg: 'text-2xl sm:text-3xl',
    xl: 'text-3xl sm:text-4xl',
  };

  const sloganSizes = {
    sm: 'text-[9px]',
    md: 'text-[10px] sm:text-[11px]',
    lg: 'text-xs',
    xl: 'text-sm',
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Circular Emblem (3 Sectors: Teal = Reclutamiento, Amber = Capacitación, Royal Blue = Desarrollo) */}
      <div className={`relative ${emblemSizes[size]} shrink-0 rounded-full shadow-lg overflow-hidden flex items-center justify-center`}>
        {useImage ? (
          <img
            src="/logo.jpg"
            alt="Optimum Talent Logo"
            className="w-full h-full object-cover rounded-full"
            referrerPolicy="no-referrer"
          />
        ) : (
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full filter drop-shadow-md"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Teal Gradient - Reclutamiento */}
              <linearGradient id="tealGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0E8388" />
                <stop offset="100%" stopColor="#085E62" />
              </linearGradient>

              {/* Amber Gold Gradient - Capacitación */}
              <linearGradient id="amberGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F5B041" />
                <stop offset="100%" stopColor="#E67E22" />
              </linearGradient>

              {/* Royal Blue Gradient - Desarrollo */}
              <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1B4965" />
                <stop offset="100%" stopColor="#0B2545" />
              </linearGradient>

              {/* White/Silver Icon Gradient */}
              <linearGradient id="iconSilver" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#E2E8F0" />
              </linearGradient>

              <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0" dy="1" stdDeviation="1" floodColor="#000000" floodOpacity="0.3" />
              </filter>
            </defs>

            {/* Background base */}
            <circle cx="50" cy="50" r="48" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />

            {/* SECTOR 1: Top-Left (Teal) - Reclutamiento / Lupa */}
            <path
              d="M 50 50 L 50 4 A 46 46 0 0 0 10.1 73 L 50 50 Z"
              fill="url(#tealGrad)"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
            {/* Magnifying Glass Icon (Reclutamiento) */}
            <g transform="translate(30, 28) scale(0.65)" filter="url(#shadow)">
              <circle cx="10" cy="10" r="7" stroke="url(#iconSilver)" strokeWidth="2.5" fill="none" />
              <line x1="15" y1="15" x2="23" y2="23" stroke="url(#iconSilver)" strokeWidth="3" strokeLinecap="round" />
            </g>

            {/* SECTOR 2: Top-Right (Amber) - Capacitación / Instructor */}
            <path
              d="M 50 50 L 50 4 A 46 46 0 0 1 89.9 73 L 50 50 Z"
              fill="url(#amberGrad)"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
            {/* Instructor at Whiteboard Icon (Capacitación) */}
            <g transform="translate(56, 25) scale(0.65)" filter="url(#shadow)">
              <rect x="6" y="2" width="16" height="12" rx="1" stroke="url(#iconSilver)" strokeWidth="2" fill="none" />
              <circle cx="4" cy="8" r="2.5" fill="url(#iconSilver)" />
              <path d="M 1 18 C 1 14 7 14 7 18 Z" fill="url(#iconSilver)" />
              <line x1="7" y1="11" x2="13" y2="8" stroke="url(#iconSilver)" strokeWidth="1.8" strokeLinecap="round" />
            </g>

            {/* SECTOR 3: Bottom (Royal Blue) - Desarrollo / Gráfico Crecimiento */}
            <path
              d="M 50 50 L 10.1 73 A 46 46 0 0 0 89.9 73 L 50 50 Z"
              fill="url(#blueGrad)"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
            {/* Rising Bar Chart & Growth Arrow Icon (Desarrollo) */}
            <g transform="translate(35, 62) scale(0.65)" filter="url(#shadow)">
              {/* Growth bars */}
              <rect x="5" y="16" width="4.5" height="10" rx="1" fill="url(#iconSilver)" />
              <rect x="13" y="10" width="4.5" height="16" rx="1" fill="url(#iconSilver)" />
              <rect x="21" y="4" width="4.5" height="22" rx="1" fill="url(#iconSilver)" />
              {/* Upward trendline & arrow */}
              <polyline points="2,14 11,8 19,4 27,0" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <polygon points="27,-3 27,5 21,0" fill="#FFFFFF" />
              {/* Talent figure sphere at the top */}
              <circle cx="27" cy="-7" r="3" fill="#F5B041" />
            </g>
          </svg>
        )}
      </div>

      {/* Typography Block */}
      {showText && (
        <div className="flex flex-col text-left">
          <div className={`${titleSizes[size]} font-extrabold tracking-tight leading-none flex items-center gap-1.5`}>
            <span className={theme === 'dark' ? 'text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-300 to-blue-400' : 'text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-800'}>
              OPTIMUM
            </span>
            <span className={theme === 'dark' ? 'text-white' : 'text-slate-900'}>
              TALENT
            </span>
          </div>

          {showSlogan && (
            <span className={`${sloganSizes[size]} font-semibold tracking-wider uppercase mt-1 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
              <span className="text-teal-400 font-bold">Reclutamiento</span> • <span className="text-amber-400 font-bold">Capacitación</span> • <span className="text-sky-400 font-bold">Desarrollo</span>
            </span>
          )}
        </div>
      )}
    </div>
  );
};
