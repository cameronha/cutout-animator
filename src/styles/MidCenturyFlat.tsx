import { AbsoluteFill, useCurrentFrame } from 'remotion';

// Inspired by mid-century flat illustration (UPA, Saul Bass era)
// Bold geometric, off-kilter, limited mustard/red/navy palette
export const MidCenturyFlat: React.FC = () => {
  const frame = useCurrentFrame();
  const blink = frame % 30 < 2;
  const mouth = Math.floor(frame / 2) % 3;
  const sway = Math.sin(frame * 0.12) * 3;
  const headTilt = Math.sin(frame * 0.18) * 2;

  return (
    <AbsoluteFill style={{ background: '#e8d4a4' }}>
      {/* Off-center placement */}
      <div style={{ position: 'absolute', left: 380, top: 200, transform: `translateX(${sway}px)` }}>
        {/* Triangular body / suit */}
        <div
          style={{
            position: 'absolute',
            left: 90,
            top: 400,
            width: 0,
            height: 0,
            borderLeft: '200px solid transparent',
            borderRight: '200px solid transparent',
            borderBottom: '460px solid #2a3852',
          }}
        />
        {/* Tie */}
        <div
          style={{
            position: 'absolute',
            left: 280,
            top: 480,
            width: 30,
            height: 180,
            background: '#b04a3a',
          }}
        />
        {/* Arms — flat lines */}
        <div style={{ position: 'absolute', left: 100, top: 480, width: 12, height: 280, background: '#2a3852', transform: 'rotate(20deg)', transformOrigin: '50% 0%' }} />
        <div style={{ position: 'absolute', left: 480, top: 480, width: 12, height: 280, background: '#2a3852', transform: 'rotate(-20deg)', transformOrigin: '50% 0%' }} />

        {/* Head — oval, slightly off-center */}
        <div
          style={{
            position: 'absolute',
            left: 175,
            top: 100,
            width: 250,
            height: 320,
            background: '#e8c896',
            borderRadius: '45% 45% 50% 50% / 50% 50% 45% 45%',
            transform: `rotate(${headTilt}deg)`,
            transformOrigin: '50% 100%',
          }}
        >
          {/* Hair — single shape on top */}
          <div
            style={{
              position: 'absolute',
              left: -10,
              top: -30,
              width: 280,
              height: 110,
              background: '#1a2030',
              borderRadius: '50% 50% 0 0',
            }}
          />
          {/* Eyes — tiny dots */}
          <div style={{ position: 'absolute', left: 75, top: 140, width: 14, height: blink ? 2 : 14, background: '#1a2030', borderRadius: '50%' }} />
          <div style={{ position: 'absolute', left: 165, top: 140, width: 14, height: blink ? 2 : 14, background: '#1a2030', borderRadius: '50%' }} />
          {/* Nose — single line */}
          <div style={{ position: 'absolute', left: 122, top: 175, width: 6, height: 50, background: '#c8a070' }} />
          {/* Mouth — small line */}
          <div
            style={{
              position: 'absolute',
              left: 100,
              top: 240,
              width: 50,
              height: [3, 8, 14][mouth],
              background: '#7a2a1f',
              borderRadius: 2,
            }}
          />
        </div>
      </div>

      {/* Decorative shape — Saul Bass-style accent */}
      <div
        style={{
          position: 'absolute',
          right: 200,
          bottom: 100,
          width: 180,
          height: 180,
          background: '#b04a3a',
          borderRadius: '50%',
          opacity: 0.6,
        }}
      />
    </AbsoluteFill>
  );
};
