import React from 'react';

interface NubianDoorwayProps {
  children?: React.ReactNode;
  className?: string;
  captionAr?: string;
  captionEn?: string;
  variant?: 'portal' | 'silhouette';
}

/**
 * Architectural Nubian doorway representing entering a memory and Nubian home heritage.
 * Crafted in strict brand tokens: Nile Night, Nile Blue, Desert Ochre, Clay Red, Palm Green, Nubian Cream.
 */
export const NubianDoorway: React.FC<NubianDoorwayProps> = ({
  children,
  className = '',
  captionAr,
  captionEn,
  variant = 'portal',
}) => {
  if (variant === 'silhouette') {
    return (
      <svg
        viewBox="0 0 360 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
      >
        {/* Stepped Nubian mud-brick parapet crown */}
        <path
          d="M28 96 L46 68 L64 96 L92 96 L112 64 L132 96 L160 96 L180 56 L200 96 L228 96 L248 64 L268 96 L296 96 L314 68 L332 96"
          stroke="#D19A54"
          strokeWidth="1.5"
          strokeOpacity="0.45"
        />
        {/* Outer architectural wall frame */}
        <rect
          x="28"
          y="96"
          width="304"
          height="382"
          stroke="#36515A"
          strokeWidth="1.5"
          fill="#10252C"
          fillOpacity="0.32"
        />
        {/* Triangular Nubian ventilation niches */}
        <polygon points="84,126 70,152 98,152" stroke="#D19A54" strokeOpacity="0.4" strokeWidth="1.2" />
        <polygon points="180,120 164,152 196,152" stroke="#B24D3E" strokeOpacity="0.45" strokeWidth="1.2" />
        <polygon points="276,126 262,152 290,152" stroke="#D19A54" strokeOpacity="0.4" strokeWidth="1.2" />
        {/* Horizontal lintel band */}
        <line x1="28" y1="170" x2="332" y2="170" stroke="#D19A54" strokeOpacity="0.3" strokeWidth="1.2" />
        <line x1="28" y1="178" x2="332" y2="178" stroke="#6F8F7E" strokeOpacity="0.25" strokeWidth="1" />
        {/* Outer arched doorway recess */}
        <path
          d="M78 478 L78 276 C78 214 124 190 180 190 C236 190 282 214 282 276 L282 478"
          stroke="#D19A54"
          strokeOpacity="0.45"
          strokeWidth="1.75"
          fill="#0B1418"
          fillOpacity="0.55"
        />
        {/* Inner stepped arch depth */}
        <path
          d="M100 478 L100 286 C100 236 136 214 180 214 C224 214 260 236 260 286 L260 478"
          stroke="#36515A"
          strokeOpacity="0.7"
          strokeWidth="1.2"
        />
        {/* Subtle threshold steps */}
        <line x1="60" y1="478" x2="300" y2="478" stroke="#D19A54" strokeOpacity="0.35" strokeWidth="2" />
      </svg>
    );
  }

  return (
    <div className={`relative mx-auto w-full max-w-md ${className}`}>
      {/* Architectural SVG Frame */}
      <div className="relative overflow-hidden border border-[#36515A] bg-[#10252C]/80 pt-10 pb-8 px-6 sm:px-8">
        {/* Top Nubian stepped roofline & triangular lintel */}
        <svg
          viewBox="0 0 400 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="w-full h-auto mb-4"
        >
          {/* Stepped triangular frieze */}
          <path
            d="M16 42 L34 16 L52 42 M92 42 L110 16 L128 42 M180 42 L200 10 L220 42 M272 42 L290 16 L308 42 M348 42 L366 16 L384 42"
            stroke="#D19A54"
            strokeWidth="1.75"
            strokeOpacity="0.75"
          />
          <polygon points="200,22 192,38 208,38" fill="#B24D3E" fillOpacity="0.75" />
          <circle cx="110" cy="34" r="3" fill="#6F8F7E" />
          <circle cx="290" cy="34" r="3" fill="#6F8F7E" />
          <line x1="0" y1="54" x2="400" y2="54" stroke="#36515A" strokeWidth="1.25" />
          <line x1="40" y1="62" x2="360" y2="62" stroke="#D19A54" strokeOpacity="0.45" strokeWidth="1" />
        </svg>

        {/* Recessed Nubian Arch Portal */}
        <div
          className="relative mx-auto overflow-hidden border border-[#D19A54]/40 bg-[#0B1418]"
          style={{
            borderTopLeftRadius: '180px',
            borderTopRightRadius: '180px',
          }}
        >
          {/* Inner architectural arch highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 border border-[#36515A]/70"
            style={{
              borderTopLeftRadius: '170px',
              borderTopRightRadius: '170px',
            }}
          />

          <div className="relative z-10 px-6 pt-12 pb-8 text-center">{children}</div>
        </div>

        {/* Threshold step line */}
        <div className="mx-auto mt-4 h-px w-4/5 bg-[#D19A54]/40" aria-hidden="true" />

        {(captionAr || captionEn) && (
          <div className="mt-4 text-center">
            {captionAr && <p className="text-sm text-[#C9C0B2]">{captionAr}</p>}
            {captionEn && (
              <p lang="en" dir="ltr" className="mt-1 text-[11px] uppercase tracking-[0.2em] text-[#9DADA9]">
                {captionEn}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
