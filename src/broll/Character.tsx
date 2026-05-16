import React from 'react';
import { useCurrentFrame } from 'remotion';
import { grainStyle } from '../styles/paperUtils';
import { FONT } from '../fonts';

// PopBright palette (locked in)
export const PALETTE = {
  bg: '#f5ead2',
  body: '#d94e3a',
  skin: '#f0bf94',
  hair: '#1a3a52',
  mouth: '#4a1218',
  brow: '#1a3a52',
  eye: '#1a3a52',
};

export type Mood = 'neutral' | 'happy' | 'annoyed' | 'thoughtful' | 'warm';

interface Props {
  mood?: Mood;
  /** override talking — by default mouth animates open/closed */
  talking?: boolean;
  /** offset character horizontally from center (px) */
  xOffset?: number;
  /** offset character vertically (px) */
  yOffset?: number;
  /** look up (for em-dashes raining etc.) */
  lookingUp?: boolean;
  /** scale */
  scale?: number;
}

export const Character: React.FC<Props> = ({
  mood = 'neutral',
  talking = true,
  xOffset = 0,
  yOffset = 0,
  lookingUp = false,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const blink = frame % 28 < 2;
  const mouthIdx = talking ? Math.floor(frame / 2) % 3 : 0;
  const sway = Math.sin(frame * 0.15) * 5;
  const headBob = Math.sin(frame * 0.22) * 4;

  // Mood adjustments
  const browTiltL = mood === 'annoyed' ? 14 : mood === 'thoughtful' ? -10 : -4;
  const browTiltR = mood === 'annoyed' ? -14 : mood === 'thoughtful' ? 4 : 2;
  const browY = mood === 'annoyed' ? -4 : mood === 'thoughtful' ? -2 : 0;
  const mouthOverride = mood === 'annoyed' ? 0 : mouthIdx;
  const mouthHeight = [4, 12, 22][mouthOverride];
  const mouthShape =
    mood === 'annoyed'
      ? { width: 50, height: 5, borderRadius: 4, transform: 'rotate(0deg)' }
      : mood === 'warm'
      ? { width: 78, height: 18, borderRadius: '0 0 32px 32px', transform: 'none' }
      : { width: 68, height: mouthHeight, borderRadius: mouthHeight > 6 ? '12px 12px 22px 22px' : 4, transform: 'none' };

  const headLookUp = lookingUp ? -18 : 0;
  const shadow = '0 6px 0 rgba(0,0,0,0.15)';

  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: 200 + yOffset,
        width: 420,
        height: 760,
        transform: `translateX(calc(-50% + ${sway + xOffset}px)) scale(${scale})`,
        transformOrigin: '50% 50%',
      }}
    >
      {/* Body */}
      <div style={{ position: 'absolute', left: 60, top: 280, width: 300, height: 460, background: PALETTE.body, transform: 'rotate(1.5deg)', borderRadius: '10px 8px 6px 12px', boxShadow: shadow, overflow: 'hidden' }}>
        <div style={grainStyle(1.1, 0.5)} />
      </div>
      {/* Arms */}
      <div style={{ position: 'absolute', left: 30, top: 310, width: 55, height: 250, background: PALETTE.body, transform: 'rotate(-13deg)', transformOrigin: '50% 30px', borderRadius: '6px 4px 10px 8px', boxShadow: shadow, overflow: 'hidden' }}>
        <div style={grainStyle(1.2, 0.5)} />
      </div>
      <div style={{ position: 'absolute', left: 335, top: 310, width: 55, height: 250, background: PALETTE.body, transform: 'rotate(13deg)', transformOrigin: '50% 30px', borderRadius: '4px 10px 6px 10px', boxShadow: shadow, overflow: 'hidden' }}>
        <div style={grainStyle(1.2, 0.5)} />
      </div>
      {/* Head */}
      <div
        style={{
          position: 'absolute',
          left: 85,
          top: 30,
          width: 250,
          height: 300,
          background: PALETTE.skin,
          borderRadius: '55% 45% 50% 50%',
          transform: `translateY(${headBob + headLookUp}px) rotate(${lookingUp ? -2 : -1}deg)`,
          transformOrigin: '50% 100%',
          boxShadow: shadow,
          overflow: 'hidden',
        }}
      >
        <div style={grainStyle(1.4, 0.35)} />
        {/* Hair */}
        <div style={{ position: 'absolute', left: -5, top: -8, width: 250, height: 115, background: PALETTE.hair, borderRadius: '55% 45% 30% 25%', transform: 'rotate(1deg)', overflow: 'hidden' }}>
          <div style={grainStyle(1.0, 0.55)} />
        </div>
        {/* Brows */}
        <div style={{ position: 'absolute', left: 50, top: 115 + browY, width: 52, height: 9, background: PALETTE.brow, borderRadius: 4, transform: `rotate(${browTiltL}deg)` }} />
        <div style={{ position: 'absolute', left: 152, top: 113 + browY, width: 52, height: 9, background: PALETTE.brow, borderRadius: 4, transform: `rotate(${browTiltR}deg)` }} />
        {/* Eyes */}
        <div style={{ position: 'absolute', left: 60, top: 138, width: 28, height: blink ? 3 : 26, background: PALETTE.eye, borderRadius: '50%' }} />
        <div style={{ position: 'absolute', left: 162, top: 138, width: 28, height: blink ? 3 : 26, background: PALETTE.eye, borderRadius: '50%' }} />
        {/* Mouth */}
        <div style={{ position: 'absolute', left: 92, top: 210, background: PALETTE.mouth, ...mouthShape }} />
      </div>
    </div>
  );
};

// Reusable text bubble
export const TextBubble: React.FC<{
  children: React.ReactNode;
  x?: string | number;
  y?: number;
  width?: number;
  tail?: 'left' | 'right' | null;
}> = ({ children, x = '50%', y = 200, width = 800, tail = null }) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: typeof x === 'string' ? 'translateX(-50%)' : undefined,
      width,
      background: '#fff',
      padding: '40px 50px',
      borderRadius: 30,
      fontFamily: FONT,
      fontSize: 62,
      color: '#1a1a1a',
      textAlign: 'center',
      boxShadow: '0 8px 0 rgba(0,0,0,0.15)',
      border: '4px solid #1a3a52',
    }}
  >
    {children}
    {tail && (
      <div
        style={{
          position: 'absolute',
          bottom: -28,
          [tail === 'left' ? 'left' : 'right']: 80,
          width: 0,
          height: 0,
          borderLeft: '24px solid transparent',
          borderRight: '24px solid transparent',
          borderTop: '32px solid #1a3a52',
        }}
      />
    )}
  </div>
);
