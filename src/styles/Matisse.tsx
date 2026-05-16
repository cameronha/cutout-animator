import { AbsoluteFill, useCurrentFrame } from 'remotion';

// Matisse-cutout style — organic blob shapes, bright colors, abstract
// More artistic than literal
export const Matisse: React.FC = () => {
  const frame = useCurrentFrame();
  const blink = frame % 32 < 2;
  const mouth = Math.floor(frame / 3) % 3;
  const sway = Math.sin(frame * 0.1) * 8;
  const headBob = Math.sin(frame * 0.16) * 5;

  return (
    <AbsoluteFill style={{ background: '#f0e8d4' }}>
      {/* Decorative organic shapes scattered */}
      <div style={{ position: 'absolute', left: 100, top: 80, width: 280, height: 360, background: '#3a8b9c', borderRadius: '60% 40% 50% 50% / 50% 60% 40% 50%', transform: 'rotate(15deg)' }} />
      <div style={{ position: 'absolute', right: 80, bottom: 120, width: 320, height: 200, background: '#d68a3a', borderRadius: '50% 60% 40% 50%', transform: 'rotate(-12deg)' }} />
      <div style={{ position: 'absolute', right: 280, top: 100, width: 90, height: 90, background: '#c43a3a', borderRadius: '50%' }} />

      {/* Character — abstract blob figure */}
      <div style={{ position: 'absolute', left: 720, top: 250, transform: `translateX(${sway}px)` }}>
        {/* Body — organic blob */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 280,
            width: 380,
            height: 460,
            background: '#5fa05f',
            borderRadius: '45% 55% 50% 50% / 35% 35% 65% 65%',
          }}
        />
        {/* Arm-like blobs */}
        <div style={{ position: 'absolute', left: -40, top: 340, width: 90, height: 240, background: '#5fa05f', borderRadius: '60% 40% 50% 50%', transform: 'rotate(-15deg)' }} />
        <div style={{ position: 'absolute', left: 340, top: 340, width: 90, height: 240, background: '#5fa05f', borderRadius: '40% 60% 50% 50%', transform: 'rotate(15deg)' }} />

        {/* Head — circular */}
        <div
          style={{
            position: 'absolute',
            left: 80,
            top: 50,
            width: 240,
            height: 260,
            background: '#e0c08a',
            borderRadius: '50% 50% 48% 52%',
            transform: `translateY(${headBob}px)`,
          }}
        >
          {/* Hair — bold sweep */}
          <div style={{ position: 'absolute', left: -10, top: -25, width: 260, height: 120, background: '#2a1a10', borderRadius: '70% 50% 0 0 / 90% 70% 0 0' }} />
          {/* Eyes — almond shapes */}
          <div style={{ position: 'absolute', left: 50, top: 110, width: 36, height: blink ? 4 : 18, background: '#2a1a10', borderRadius: '50%' }} />
          <div style={{ position: 'absolute', left: 155, top: 110, width: 36, height: blink ? 4 : 18, background: '#2a1a10', borderRadius: '50%' }} />
          {/* Mouth — bold abstract */}
          <div
            style={{
              position: 'absolute',
              left: 85,
              top: 175,
              width: 70,
              height: [6, 18, 32][mouth],
              background: '#a83040',
              borderRadius: '40% 40% 60% 60%',
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
