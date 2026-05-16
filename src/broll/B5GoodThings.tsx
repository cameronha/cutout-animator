import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { PaperGrain } from '../styles/paperUtils';
import { Character, PALETTE } from './Character';
import { FONT } from '../fonts';

// Closing positive moment — Cam warm, sparkles appear
export const B5GoodThings: React.FC = () => {
  const frame = useCurrentFrame();

  // Sparkles — positions are center-relative so they work in any aspect ratio
  const sparkles = Array.from({ length: 8 }, (_, i) => {
    const seed = i * 137.508;
    const xFromCenter = (((seed * 23) % 900) - 450) | 0;
    const y = ((seed * 19) % 700) + 100;
    const phase = (i * 6) % 24;
    const size = 24 + (i % 3) * 12;
    const localFrame = (frame + phase) % 24;
    const scale = Math.sin((localFrame / 24) * Math.PI);
    return { i, xFromCenter, y, size, scale };
  });

  // Warm glow that grows
  const glow = interpolate(frame, [0, 30], [0, 0.5], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: PALETTE.bg }}>
      <PaperGrain opacity={0.3} />

      {/* Warm glow behind Cam */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          width: 900,
          height: 900,
          background: `radial-gradient(circle, ${PALETTE.body}44 0%, transparent 70%)`,
          opacity: glow,
        }}
      />

      <Character mood="warm" />

      {/* Sparkles — center-relative for aspect-ratio safety */}
      {sparkles.map((s) => (
        <div
          key={s.i}
          style={{
            position: 'absolute',
            left: `calc(50% + ${s.xFromCenter}px)`,
            top: s.y,
            width: s.size,
            height: s.size,
            transform: `scale(${s.scale})`,
            pointerEvents: 'none',
          }}
        >
          {/* 4-point sparkle made of 2 rectangles */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 0,
              width: s.size * 0.15,
              height: '100%',
              background: '#f4c842',
              borderRadius: '50%',
              transform: 'translateX(-50%)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: 0,
              width: '100%',
              height: s.size * 0.15,
              background: '#f4c842',
              borderRadius: '50%',
              transform: 'translateY(-50%)',
            }}
          />
        </div>
      ))}

      {/* Closing line */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 80,
          transform: 'translateX(-50%)',
          fontFamily: FONT,
          fontSize: 64,
          color: '#1a3a52',
          fontStyle: 'italic',
          opacity: interpolate(frame, [12, 22], [0, 1], { extrapolateRight: 'clamp' }),
        }}
      >
        be thoughtful.
      </div>
    </AbsoluteFill>
  );
};
