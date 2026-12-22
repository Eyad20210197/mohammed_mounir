import React from 'react';

interface NileWavesProps {
  className?: string;
  variant?: 'hero' | 'divider' | 'subtle';
  animated?: boolean;
}

/**
 * Layered Nile River water waves symbolizing movement, continuity, and memory.
 */
export const NileWaves: React.FC<NileWavesProps> = ({
  className = '',
  variant = 'divider',
  animated = true,
}) => {
  const heightClass =
    variant === 'hero' ? 'h-28 sm:h-36' : variant === 'subtle' ? 'h-16 sm:h-20' : 'h-20 sm:h-24';

  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden pointer-events-none select-none ${heightClass} ${className}`}
    >
      {/* Back Nile layer */}
      <svg
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        className={`absolute inset-0 w-[108%] -left-[4%] h-full ${
          animated ? 'animate-nile-reverse' : ''
        }`}
      >
        <path
          d="M0,78 C180,38 360,108 540,70 C720,32 900,104 1080,68 C1240,36 1350,86 1440,66 L1440,140 L0,140 Z"
          fill="#123947"
          fillOpacity={variant === 'hero' ? '0.32' : '0.24'}
        />
        <path
          d="M0,78 C180,38 360,108 540,70 C720,32 900,104 1080,68 C1240,36 1350,86 1440,66"
          fill="none"
          stroke="#6F8F7E"
          strokeOpacity="0.28"
          strokeWidth="1.25"
        />
      </svg>

      {/* Middle Nile current with ochre reflection */}
      <svg
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        className={`absolute inset-0 w-[108%] -left-[4%] h-full ${
          animated ? 'animate-nile-slow' : ''
        }`}
      >
        <path
          d="M0,96 C210,126 390,56 620,92 C850,128 1030,62 1250,94 C1340,108 1395,94 1440,86 L1440,140 L0,140 Z"
          fill="#10252C"
          fillOpacity={variant === 'hero' ? '0.62' : '0.45'}
        />
        <path
          d="M0,96 C210,126 390,56 620,92 C850,128 1030,62 1250,94 C1340,108 1395,94 1440,86"
          fill="none"
          stroke="#D19A54"
          strokeOpacity={variant === 'hero' ? '0.34' : '0.25'}
          strokeWidth="1.5"
        />
      </svg>

      {/* Quiet foreground dark Nile crest */}
      <svg
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
      >
        <path
          d="M0,118 C260,96 520,134 780,112 C1040,90 1260,126 1440,108 L1440,140 L0,140 Z"
          fill="#0B1418"
          fillOpacity="0.92"
        />
      </svg>
    </div>
  );
};
