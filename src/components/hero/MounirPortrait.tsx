import React from 'react';
import { ExpressionTransition } from './ExpressionTransition';

interface MounirPortraitProps {
  mode?: 'cycle' | 'normal' | 'smiling';
  preferSmile?: boolean;
  className?: string;
  priority?: boolean;
  showWarmLight?: boolean;
  /** When true (flush-left desktop hero), feathers only the bottom edge via true alpha mask */
  flushLeft?: boolean;
}

/**
 * Art-directed portrait container for Mohammed Mounir.
 * Uses true CSS alpha masking (never a solid dark overlay box) so edges blend
 * organically without ever cutting across background layers or Nile waves.
 */
export const MounirPortrait: React.FC<MounirPortraitProps> = ({
  mode = 'cycle',
  preferSmile = false,
  className = '',
  priority = true,
  showWarmLight = true,
  flushLeft = false,
}) => {
  const maskStyle: React.CSSProperties = flushLeft
    ? {
        WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 84%, transparent 100%)',
        maskImage: 'linear-gradient(to bottom, black 0%, black 84%, transparent 100%)',
      }
    : {
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, black 6%, black 100%), linear-gradient(to bottom, black 0%, black 82%, transparent 100%)',
        WebkitMaskComposite: 'source-in',
        maskImage:
          'linear-gradient(to right, transparent 0%, black 6%, black 100%), linear-gradient(to bottom, black 0%, black 82%, transparent 100%)',
        maskComposite: 'intersect',
      };

  return (
    <div className={`relative ${className}`}>
      {/* Soft, localized warm directional lighting behind portrait */}
      {showWarmLight && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-8 -top-10 bottom-0 -z-10"
          style={{
            background:
              'radial-gradient(ellipse 56% 52% at 38% 42%, rgba(209, 154, 84, 0.14) 0%, rgba(18, 57, 71, 0.28) 48%, rgba(11, 20, 24, 0) 76%)',
          }}
        />
      )}

      <div style={maskStyle}>
        <ExpressionTransition
          mode={mode}
          preferSmile={preferSmile}
          priority={priority}
          alt="الفنان المصري محمد منير — بورتريه توثيقي"
        />
      </div>
    </div>
  );
};
