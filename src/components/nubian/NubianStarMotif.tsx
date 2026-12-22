import React from 'react';

interface NubianStarMotifProps {
  size?: number;
  className?: string;
  spinning?: boolean;
  opacity?: number;
}

/**
 * Renders the supplied eight-point Nubian geometric floral/star motif (Assets/Pattern_2.png)
 * preserving its original proportions (551x581) and true alpha transparency.
 */
export const NubianStarMotif: React.FC<NubianStarMotifProps> = ({
  size = 48,
  className = '',
  spinning = false,
  opacity = 1,
}) => {
  const computedHeight = Math.round(size * (581 / 551));

  return (
    <img
      src="/images/patterns/nubian-star.png"
      alt=""
      aria-hidden="true"
      width={size}
      height={computedHeight}
      loading="lazy"
      decoding="async"
      className={`pointer-events-none select-none object-contain ${
        spinning ? 'animate-star-spin' : ''
      } ${className}`}
      style={{
        width: `${size}px`,
        height: `${computedHeight}px`,
        opacity,
      }}
    />
  );
};
