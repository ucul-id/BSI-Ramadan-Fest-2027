import React from 'react';

interface GeometricBackdropProps {
  variant?: 'light' | 'emerald';
  parallaxY?: number;
  className?: string;
}

export const GeometricBackdrop: React.FC<GeometricBackdropProps> = ({
  variant = 'light',
  parallaxY = 0,
  className = '',
}) => {
  const strokeColor = variant === 'emerald' ? 'rgba(248, 173, 60, 0.14)' : 'rgba(0, 163, 157, 0.10)';
  const innerStroke = variant === 'emerald' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 69, 66, 0.06)';
  const patternId = `bsi-islamic-grid-${variant}`;

  const clampedParallax = Math.max(-42, Math.min(42, parallaxY));

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div
        className="animate-geometric-drift absolute -inset-24"
        style={{
          transform: `translate3d(0, ${clampedParallax}px, 0)`,
        }}
      >
        <svg
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          height="100%"
        >
          <defs>
            <pattern
              id={patternId}
              width="96"
              height="96"
              patternUnits="userSpaceOnUse"
            >
              {/* Classic 8-point Islamic star tessellation */}
              <polygon
                points="48,6 59,24 78,18 72,37 90,48 72,59 78,78 59,72 48,90 37,72 18,78 24,59 6,48 24,37 18,18 37,24"
                fill="none"
                stroke={strokeColor}
                strokeWidth="1"
              />
              <rect
                x="30"
                y="30"
                width="36"
                height="36"
                fill="none"
                stroke={innerStroke}
                strokeWidth="0.9"
                transform="rotate(45 48 48)"
              />
              <circle cx="48" cy="48" r="10" fill="none" stroke={innerStroke} strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        </svg>
      </div>
    </div>
  );
};
