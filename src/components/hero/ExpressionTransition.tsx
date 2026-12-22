import React, { useEffect, useState } from 'react';

interface ExpressionTransitionProps {
  /** Force a specific expression (e.g. calm portrait in Farewell chapter) */
  mode?: 'cycle' | 'normal' | 'smiling';
  /** Prefer warm smile when music is playing */
  preferSmile?: boolean;
  className?: string;
  priority?: boolean;
  alt?: string;
}

/**
 * Pixel-aligned natural image crossfade between the two supplied portraits of Mohammed Mounir:
 * normal expression -> warm smiling expression -> occasional reflective return.
 * Preserves exact pose, face, proportions, and alignment with zero synthetic warping.
 */
export const ExpressionTransition: React.FC<ExpressionTransitionProps> = ({
  mode = 'cycle',
  preferSmile = false,
  className = '',
  priority = true,
  alt = 'بورتريه للفنان المصري محمد منير',
}) => {
  const [isSmiling, setIsSmiling] = useState(mode === 'smiling');

  useEffect(() => {
    if (mode !== 'cycle') {
      setIsSmiling(mode === 'smiling');
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIsSmiling(false);
      return;
    }

    let timeoutId: number;
    let cancelled = false;

    // 1. Start with normal expression; after visitor settles (~2.4s), crossfade slowly to smile
    const schedule = (nextSmile: boolean, delayMs: number) => {
      timeoutId = window.setTimeout(() => {
        if (cancelled) return;
        setIsSmiling(nextSmile);
        // Hold smiling longer (especially when music plays), occasionally return to calm reflection
        const holdNext = nextSmile
          ? preferSmile
            ? 11000
            : 8200
          : 5800;
        schedule(!nextSmile, holdNext);
      }, delayMs);
    };

    schedule(true, 2400);

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [mode, preferSmile]);

  return (
    <div
      className={`relative aspect-[1100/941] w-full select-none ${className}`}
      role="img"
      aria-label={alt}
    >
      {/* Base Layer: Normal reflective expression (always opaque underneath for seamless crossfade) */}
      <img
        src="/images/portraits/mounir-normal-portrait.png"
        alt={alt}
        width={1100}
        height={941}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        draggable={false}
        className="block h-full w-full object-contain object-bottom pointer-events-none"
      />

      {/* Overlaid Pixel-Locked Layer: Warm smiling expression */}
      <img
        src="/images/portraits/mounir-smiling-portrait.png"
        alt=""
        aria-hidden="true"
        width={1100}
        height={941}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
        className="absolute inset-0 h-full w-full object-contain object-bottom pointer-events-none transition-opacity ease-in-out"
        style={{
          opacity: isSmiling ? 1 : 0,
          transitionDuration: '2400ms',
          willChange: 'opacity',
        }}
      />
    </div>
  );
};
