import React, { useState } from 'react';
import { LOGO_SRC } from '../constants';

// ============================================================
// LOGO COMPONENT — Single source of truth for all logos
//
// Usage:
//   <Logo size={48} />                — circular logo at 48px
//   <Logo size={120} variant="hero" /> — hero section style
//   <Logo size={160} variant="about" /> — about section style
//   <Logo size={60} variant="footer" /> — footer style
//   <Logo size={50} variant="header" /> — header/nav style
//
// To swap the logo image, edit LOGO_SRC in src/constants.ts
// ============================================================

type LogoVariant = 'default' | 'header' | 'hero' | 'about' | 'footer';

interface LogoProps {
  /** Pixel size (width & height) */
  size?: number;
  /** Visual style variant */
  variant?: LogoVariant;
  /** Additional CSS classes */
  className?: string;
}

/** Built-in SVG medical logo — used when no image file is set */
const FallbackSVG: React.FC<{ className?: string; strokeColor?: string }> = ({
  className = 'w-full h-full',
  strokeColor = 'white',
}) => (
  <svg viewBox="0 0 64 64" fill="none" className={className}>
    {/* Caduceus-inspired medical symbol */}
    <circle cx="32" cy="32" r="28" stroke={strokeColor} strokeWidth="1.5" opacity="0.15" />
    <circle cx="32" cy="32" r="20" stroke={strokeColor} strokeWidth="1.2" opacity="0.1" />
    {/* Central cross */}
    <rect x="28" y="16" width="8" height="32" rx="4" fill={strokeColor} opacity="0.9" />
    <rect x="16" y="28" width="32" height="8" rx="4" fill={strokeColor} opacity="0.9" />
    {/* Corner accents */}
    <circle cx="20" cy="20" r="2.5" fill={strokeColor} opacity="0.35" />
    <circle cx="44" cy="20" r="2.5" fill={strokeColor} opacity="0.35" />
    <circle cx="20" cy="44" r="2.5" fill={strokeColor} opacity="0.35" />
    <circle cx="44" cy="44" r="2.5" fill={strokeColor} opacity="0.35" />
    {/* Subtle ring */}
    <circle cx="32" cy="32" r="24" stroke={strokeColor} strokeWidth="0.8" opacity="0.2" strokeDasharray="4 3" />
  </svg>
);

const Logo: React.FC<LogoProps> = ({ size = 48, variant = 'default', className = '' }) => {
  const [imgError, setImgError] = useState(false);
  const hasImage = LOGO_SRC && LOGO_SRC.trim() !== '' && !imgError;

  // Determine styles based on variant
  const getContainerStyles = (): string => {
    const base = 'flex items-center justify-center shrink-0 overflow-hidden';

    switch (variant) {
      case 'header':
        return `${base} rounded-full bg-gradient-to-br from-[#1D4F82] to-[#4A8ACF] transition-all duration-300`;
      case 'hero':
        return `${base} rounded-full bg-white/[0.12] p-3.5`;
      case 'about':
        return `${base} rounded-full bg-white/10`;
      case 'footer':
        return `${base} rounded-full bg-gradient-to-br from-[#4A8ACF] to-[#2968A8]`;
      default:
        return `${base} rounded-full bg-gradient-to-br from-[#1D4F82] to-[#4A8ACF]`;
    }
  };

  // SVG icon size relative to container
  const getSvgSize = (): string => {
    switch (variant) {
      case 'hero':
        return 'w-[60%] h-[60%]';
      case 'about':
        return 'w-[55%] h-[55%]';
      default:
        return 'w-[60%] h-[60%]';
    }
  };

  if (hasImage) {
    // ── Render user-provided image ──
    return (
      <div
        className={`${getContainerStyles()} ${className}`}
        style={{ width: size, height: size }}
      >
        <img
          src={LOGO_SRC}
          alt="Noor Alshifa Alarabi"
          className="w-full h-full object-contain"
          style={
            variant === 'hero'
              ? { width: '75%', height: '75%' }
              : undefined
          }
          onError={() => setImgError(true)}
          draggable={false}
        />
      </div>
    );
  }

  // ── Render built-in SVG fallback ──
  if (variant === 'hero') {
    return (
      <div
        className={`${getContainerStyles()} ${className}`}
        style={{ width: size, height: size }}
      >
        <div className="w-full h-full rounded-full bg-gradient-to-br from-white/20 to-white/5 flex items-center justify-center">
          <FallbackSVG className={getSvgSize()} strokeColor="white" />
        </div>
      </div>
    );
  }

  if (variant === 'about') {
    return (
      <div
        className={`${getContainerStyles()} ${className}`}
        style={{
          width: size,
          height: size,
          filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.25))',
        }}
      >
        <FallbackSVG className={getSvgSize()} strokeColor="white" />
      </div>
    );
  }

  return (
    <div
      className={`${getContainerStyles()} ${className}`}
      style={{ width: size, height: size }}
    >
      <FallbackSVG className={getSvgSize()} strokeColor="white" />
    </div>
  );
};

export default Logo;
