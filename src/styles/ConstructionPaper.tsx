import { AbsoluteFill, useCurrentFrame } from 'remotion';

// Construction paper cutout — warm kraft tones, slightly imperfect edges
// Layered flat shapes, handmade feel
export const ConstructionPaper: React.FC = () => {
  const frame = useCurrentFrame();
  const blink = frame % 28 < 2;
  const mouth = Math.floor(frame / 2) % 3;
  const sway = Math.sin(frame * 0.15) * 5;
  const headBob = Math.sin(frame * 0.22) * 4;

  // Slight imperfections — each piece rotated a tiny amount
  return (
    <AbsoluteFill style={{ background: '#d9b87a' }}>
      {/* Paper grain via subtle gradients */}
      <AbsoluteFill style={{ background: 'radial-gradient(circle at 30% 30%, transparent 40%, rgba(0,0,0,0.1) 100%)' }} />

      <div style={{ position: 'absolute', left: 660, top: 300, transform: `translateX(${sway}px)` }}>
        {/* Body — slightly tilted rectangle */}
        <div
          style={{
            position: 'absolute',
            left: 50,
            top: 280,
            width: 300,
            height: 400,
            background: '#7a9b6a',
            transform: 'rotate(1.5deg)',
            borderRadius: '8px 6px 4px 10px', // intentionally irregular
            boxShadow: '0 6px 0 rgba(0,0,0,0.18)',
          }}
        />
        {/* Arms */}
        <div style={{ position: 'absolute', left: 30, top: 310, width: 55, height: 240, background: '#7a9b6a', transform: 'rotate(-12deg)', transformOrigin: '50% 30px', borderRadius: '6px 4px 8px 6px', boxShadow: '0 4px 0 rgba(0,0,0,0.18)' }} />
        <div style={{ position: 'absolute', left: 320, top: 310, width: 55, height: 240, background: '#7a9b6a', transform: 'rotate(12deg)', transformOrigin: '50% 30px', borderRadius: '4px 8px 6px 8px', boxShadow: '0 4px 0 rgba(0,0,0,0.18)' }} />

        {/* Head */}
        <div
          style={{
            position: 'absolute',
            left: 75,
            top: 30,
            width: 250,
            height: 290,
            background: '#e2b88a',
            borderRadius: '55% 45% 50% 50%',
            transform: `translateY(${headBob}px) rotate(-1deg)`,
            transformOrigin: '50% 100%',
            boxShadow: '0 5px 0 rgba(0,0,0,0.18)',
          }}
        >
          {/* Hair */}
          <div style={{ position: 'absolute', left: -5, top: -10, width: 250, height: 110, background: '#5c3a26', borderRadius: '55% 45% 30% 25%', transform: 'rotate(1deg)' }} />
          {/* Eyebrows */}
          <div style={{ position: 'absolute', left: 50, top: 110, width: 50, height: 8, background: '#5c3a26', borderRadius: 4, transform: 'rotate(-4deg)' }} />
          <div style={{ position: 'absolute', left: 150, top: 108, width: 50, height: 8, background: '#5c3a26', borderRadius: 4, transform: 'rotate(2deg)' }} />
          {/* Eyes */}
          <div style={{ position: 'absolute', left: 60, top: 130, width: 28, height: blink ? 3 : 24, background: '#2a1a10', borderRadius: '50%' }} />
          <div style={{ position: 'absolute', left: 162, top: 130, width: 28, height: blink ? 3 : 24, background: '#2a1a10', borderRadius: '50%' }} />
          {/* Mouth */}
          <div
            style={{
              position: 'absolute',
              left: 90,
              top: 200,
              width: 70,
              height: [4, 12, 22][mouth],
              background: '#6a2018',
              borderRadius: [4, 12, 22][mouth] > 6 ? '12px 12px 22px 22px' : 4,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
