import React from 'react';

interface NubianPatternBorderProps {
  height?: number;
  opacity?: number;
  className?: string;
  fadeEdges?: boolean;
}

/**
 * Renders the supplied Nubian geometric decorative border (Assets/Pattern.png)
 * preserving its exact original artwork, colors, and proportions via repeat-x.
 */
export const NubianPatternBorder: React.FC<NubianPatternBorderProps> = ({
  height = 30,
  opacity = 0.85,
  className = '',
  fadeEdges = true,
}) => {
  const maskStyle = fadeEdges
    ? {
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
        maskImage:
          'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
      }
    : undefined;

  return (
    <div
      aria-hidden="true"
      className={`w-full pointer-events-none select-none ${className}`}
      style={{
        height: `${height}px`,
        opacity,
        backgroundImage: 'url("/images/patterns/nubian-border.png")',
        backgroundRepeat: 'repeat-x',
        backgroundPosition: 'center center',
        backgroundSize: `auto ${height}px`,
        ...maskStyle,
      }}
    />
  );
};
