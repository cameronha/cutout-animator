import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { PaperGrain } from '../styles/paperUtils';
import { Character, PALETTE } from './Character';

// Em-dashes raining down on Cam, comically excessive
export const B2EmDashRain: React.FC = () => {
  const frame = useCurrentFrame();

  // Generate 30 em-dashes with deterministic random positions/timings
  // x is RELATIVE TO CENTER so it works in both square and landscape
  const dashes = Array.from({ length: 30 }, (_, i) => {
    const seed = i * 137.508;
    const xFromCenter = (((seed * 31) % 960) - 480) | 0;
    const startFrame = ((i * 3) % 36) + (i < 10 ? 0 : 12);
    const fallDuration = 24 + ((i * 7) % 12);
    const yEnd = 820 + ((seed * 17) % 80);
    const rotation = ((seed * 41) % 60) - 30;
    const size = 80 + ((seed * 19) % 40);

    if (frame < startFrame) return null;

    const localFrame = frame - startFrame;
    const y = interpolate(localFrame, [0, fallDuration], [-100, yEnd], { extrapolateRight: 'clamp' });
    const opacity = interpolate(localFrame, [0, 3, fallDuration, fallDuration + 6], [0, 1, 1, 1], { extrapolateRight: 'clamp' });

    return { i, xFromCenter, y, rotation, size, opacity };
  }).filter(Boolean);

  return (
    <AbsoluteFill style={{ background: PALETTE.bg }}>
      <PaperGrain opacity={0.3} />

      <Character mood="annoyed" talking={false} lookingUp={true} yOffset={50} />

      {/* Em-dashes — centered horizontally relative to canvas */}
      {dashes.map((d) => d && (
        <div
          key={d.i}
          style={{
            position: 'absolute',
            left: `calc(50% + ${d.xFromCenter}px)`,
            top: d.y,
            fontFamily: 'Georgia, serif',
            fontSize: d.size,
            fontWeight: 900,
            color: PALETTE.body,
            transform: `rotate(${d.rotation}deg)`,
            opacity: d.opacity,
            textShadow: '0 4px 0 rgba(0,0,0,0.2)',
          }}
        >
          —
        </div>
      ))}

      {/* Ground accumulation — gives the feeling of piling up */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 40,
          background: `linear-gradient(to top, ${PALETTE.body}99, transparent)`,
          opacity: interpolate(frame, [60, 100], [0, 0.7], { extrapolateRight: 'clamp' }),
        }}
      />
    </AbsoluteFill>
  );
};
