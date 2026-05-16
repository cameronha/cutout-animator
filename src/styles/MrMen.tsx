import { AbsoluteFill, useCurrentFrame } from 'remotion';

// Mr. Men style — extremely simple, basically just shapes with line limbs
// Cute, minimalist, no faces beyond dots and a smile
export const MrMen: React.FC = () => {
  const frame = useCurrentFrame();
  const blink = frame % 26 < 2;
  const mouth = Math.floor(frame / 4) % 3;
  const bob = Math.sin(frame * 0.2) * 8;
  const armSwing = Math.sin(frame * 0.3) * 15;

  return (
    <AbsoluteFill style={{ background: '#f8f1e0' }}>
      <div style={{ position: 'absolute', left: 760, top: 340, transform: `translateY(${bob}px)` }}>
        {/* Body — single big circle */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: 400,
            height: 400,
            background: '#4aa8d8',
            borderRadius: '50%',
          }}
        >
          {/* Eyes — tiny black dots */}
          <div style={{ position: 'absolute', left: 110, top: 140, width: 30, height: blink ? 4 : 30, background: '#000', borderRadius: '50%' }} />
          <div style={{ position: 'absolute', left: 260, top: 140, width: 30, height: blink ? 4 : 30, background: '#000', borderRadius: '50%' }} />
          {/* Mouth — simple curve */}
          <div
            style={{
              position: 'absolute',
              left: 150,
              top: 230,
              width: 100,
              height: [8, 24, 50][mouth],
              background: '#000',
              borderRadius: [8, 24, 50][mouth] > 20 ? '0 0 50% 50%' : '40px',
            }}
          />
        </div>

        {/* Arms — thin lines with hand circles */}
        <div
          style={{
            position: 'absolute',
            left: -20,
            top: 180,
            width: 8,
            height: 140,
            background: '#000',
            transform: `rotate(${20 + armSwing}deg)`,
            transformOrigin: '50% 0%',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: -45,
            top: 300,
            width: 50,
            height: 50,
            background: '#4aa8d8',
            border: '8px solid #000',
            borderRadius: '50%',
            transform: `rotate(${armSwing}deg)`,
            transformOrigin: '60px -100px',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 412,
            top: 180,
            width: 8,
            height: 140,
            background: '#000',
            transform: `rotate(${-20 - armSwing}deg)`,
            transformOrigin: '50% 0%',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 395,
            top: 300,
            width: 50,
            height: 50,
            background: '#4aa8d8',
            border: '8px solid #000',
            borderRadius: '50%',
            transform: `rotate(${-armSwing}deg)`,
            transformOrigin: '-30px -100px',
          }}
        />

        {/* Legs */}
        <div style={{ position: 'absolute', left: 140, top: 380, width: 8, height: 80, background: '#000' }} />
        <div style={{ position: 'absolute', left: 252, top: 380, width: 8, height: 80, background: '#000' }} />
        {/* Feet — simple ovals */}
        <div style={{ position: 'absolute', left: 110, top: 450, width: 70, height: 30, background: '#000', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', left: 222, top: 450, width: 70, height: 30, background: '#000', borderRadius: '50%' }} />
      </div>
    </AbsoluteFill>
  );
};
