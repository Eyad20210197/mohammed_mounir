import React from 'react';

interface NubianPalmTreeProps {
  className?: string;
  opacity?: number;
  mirrored?: boolean;
}

/**
 * Restrained botanical Nubian date palm motif representing Aswan land, roots, and belonging.
 */
export const NubianPalmTree: React.FC<NubianPalmTreeProps> = ({
  className = '',
  opacity = 0.55,
  mirrored = false,
}) => {
  return (
    <svg
      viewBox="0 0 260 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={{
        opacity,
        transform: mirrored ? 'scaleX(-1)' : undefined,
      }}
    >
      {/* Curved textured palm trunk */}
      <path
        d="M142 376 C140 310 132 246 124 186 C120 156 119 132 124 110"
        stroke="#6F8F7E"
        strokeWidth="9"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />
      <path
        d="M140 376 C138 310 130 246 122 186 C118 156 117 132 122 110"
        stroke="#D19A54"
        strokeWidth="1.5"
        strokeOpacity="0.45"
        strokeDasharray="3 9"
      />

      {/* Graceful palm fronds */}
      <g stroke="#6F8F7E" strokeLinecap="round" fill="none">
        {/* Upper central fronds */}
        <path d="M124 112 C116 74 96 42 66 26" strokeWidth="2.4" />
        <path d="M124 112 C132 68 156 38 192 24" strokeWidth="2.4" />
        <path d="M124 112 C126 62 128 32 132 14" strokeWidth="2" strokeOpacity="0.85" />

        {/* Wide side arching fronds */}
        <path d="M124 114 C86 96 48 102 18 134" strokeWidth="2.6" />
        <path d="M124 114 C94 82 56 68 22 80" strokeWidth="2.2" />
        <path d="M124 114 C162 94 202 100 236 132" strokeWidth="2.6" />
        <path d="M124 114 C156 78 194 64 232 76" strokeWidth="2.2" />

        {/* Lower drooping fronds */}
        <path d="M123 118 C92 124 64 148 48 182" strokeWidth="2" strokeOpacity="0.75" />
        <path d="M125 118 C158 124 186 146 204 180" strokeWidth="2" strokeOpacity="0.75" />
      </g>

      {/* Fine leaflet strokes along key fronds */}
      <g stroke="#6F8F7E" strokeWidth="1.15" strokeOpacity="0.55" strokeLinecap="round">
        <path d="M88 102 L74 122 M70 104 L54 124 M50 112 L34 134" />
        <path d="M162 102 L176 122 M182 104 L198 124 M202 112 L218 134" />
        <path d="M102 74 L84 64 M86 58 L68 50 M148 74 L166 64 M164 58 L182 50" />
      </g>

      {/* Subtle date clusters in warm ochre */}
      <g fill="#D19A54" fillOpacity="0.65">
        <circle cx="114" cy="126" r="2.5" />
        <circle cx="110" cy="133" r="2.2" />
        <circle cx="134" cy="126" r="2.5" />
        <circle cx="138" cy="133" r="2.2" />
      </g>

      {/* Earth bank line */}
      <path
        d="M84 376 C110 368 164 368 196 376"
        stroke="#D19A54"
        strokeOpacity="0.35"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
};
