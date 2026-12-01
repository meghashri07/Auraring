import React, { useState } from 'react';
import logoImg from '../../assets/images/aura_ring_logo_1790866026754.jpg';

interface AuraRingLogoProps {
  variant?: 'mark-only' | 'horizontal' | 'stacked';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showTagline?: boolean;
}

/**
 * Exact mark of the user's AURA Ring official logo.
 * Displays the high-resolution logo image with smooth neon metallic glow and fallback.
 */
export const AuraRingIcon: React.FC<{ className?: string; alt?: string }> = ({
  className = 'w-9 h-9',
  alt = 'AURA Ring Logo',
}) => {
  const [imageError, setImageError] = useState(false);

  if (imageError) {
    return (
      <svg
        viewBox="0 0 160 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <defs>
          <linearGradient id="auraRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="60%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
          <filter id="ringGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#38bdf8" floodOpacity="0.6" />
          </filter>
        </defs>
        <ellipse
          cx="62"
          cy="66"
          rx="38"
          ry="24"
          transform="rotate(-38 62 66)"
          stroke="url(#auraRingGrad)"
          strokeWidth="11"
          strokeLinecap="round"
          filter="url(#ringGlow)"
        />
        <ellipse
          cx="82"
          cy="76"
          rx="46"
          ry="22"
          transform="rotate(6 82 76)"
          stroke="url(#auraRingGrad)"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <ellipse
          cx="92"
          cy="58"
          rx="36"
          ry="22"
          transform="rotate(32 92 58)"
          stroke="url(#auraRingGrad)"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path
          d="M 52 48 C 65 35, 85 45, 96 62"
          stroke="#FFFFFF"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path
          d="M 64 88 C 76 96, 108 92, 120 74"
          stroke="#FFFFFF"
          strokeWidth="11"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <div className={`relative inline-flex items-center justify-center shrink-0 ${className}`}>
      <img
        src={logoImg}
        alt={alt}
        className="w-full h-full object-cover rounded-lg shadow-md select-none pointer-events-none"
        referrerPolicy="no-referrer"
        onError={() => setImageError(true)}
      />
    </div>
  );
};

export const AuraRingLogo: React.FC<AuraRingLogoProps> = ({
  variant = 'horizontal',
  size = 'md',
  className = '',
  showTagline = true,
}) => {
  const iconSizeMap = {
    xs: 'w-7 h-7',
    sm: 'w-9 h-9',
    md: 'w-11 h-11',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
  };

  const textSizeMap = {
    xs: 'text-xs',
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-xl',
    xl: 'text-2xl',
  };

  const tagSizeMap = {
    xs: 'text-[8px]',
    sm: 'text-[9px]',
    md: 'text-[10px]',
    lg: 'text-xs',
    xl: 'text-sm',
  };

  // Mark-only mode
  if (variant === 'mark-only') {
    return (
      <div className={`relative flex items-center justify-center ${className}`}>
        <div className="relative group">
          <div className="p-0.5 rounded-xl bg-slate-900/90 border border-cyan-500/40 shadow-[0_0_20px_rgba(6,182,212,0.35)] overflow-hidden">
            <AuraRingIcon className={iconSizeMap[size]} />
          </div>
          <div className="absolute -inset-1 rounded-xl bg-cyan-400/25 blur-md -z-10 group-hover:bg-cyan-400/45 transition-all" />
        </div>
      </div>
    );
  }

  // Full stacked mode (ideal for splash, login or hero)
  if (variant === 'stacked') {
    return (
      <div className={`flex flex-col items-center text-center ${className}`}>
        <div className="relative group p-1 mb-1">
          <div className="p-1 rounded-2xl bg-slate-900/90 border border-cyan-500/40 shadow-[0_0_25px_rgba(6,182,212,0.4)] overflow-hidden">
            <AuraRingIcon className={iconSizeMap[size]} />
          </div>
          <div className="absolute inset-0 bg-cyan-400/20 blur-xl -z-10 group-hover:bg-cyan-400/35 transition-all" />
        </div>
        <h1
          className={`${textSizeMap[size]} font-extrabold tracking-widest text-white mt-1 uppercase font-sans`}
        >
          AURA RING
        </h1>
        {showTagline && (
          <p
            className={`${tagSizeMap[size]} text-slate-300 font-mono tracking-wider uppercase mt-0.5`}
          >
            WEAR SMART. STAY SAFE. STAY CONNECTED.
          </p>
        )}
      </div>
    );
  }

  // Horizontal navbar / header format
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="relative group shrink-0">
        <div className="p-0.5 rounded-xl bg-slate-900/90 border border-cyan-500/40 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.35)] group-hover:shadow-[0_0_25px_rgba(6,182,212,0.55)] transition-all overflow-hidden">
          <AuraRingIcon className={iconSizeMap[size]} />
        </div>
        {/* Ambient neon backglow */}
        <div className="absolute -inset-1 rounded-xl bg-cyan-400/20 blur-md -z-10 group-hover:bg-cyan-400/40 transition-all" />
      </div>

      <div className="flex flex-col justify-center min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-extrabold tracking-wider text-white text-base leading-tight uppercase font-sans">
            AURA RING
          </span>
          <span className="text-[9px] font-mono font-bold tracking-wider text-cyan-300 bg-cyan-950/70 px-1.5 py-0.5 rounded border border-cyan-500/40">
            CAMPUS AI
          </span>
        </div>
        {showTagline && (
          <div className="text-[10px] font-medium text-slate-300 tracking-wider uppercase truncate mt-0.5">
            WEAR SMART. STAY SAFE. STAY CONNECTED.
          </div>
        )}
      </div>
    </div>
  );
};
