import { AbsoluteFill, useCurrentFrame } from 'remotion';

// Shadow puppet — solid black silhouette on warm candlelit background
// Side profile feels right for this style
export const ShadowPuppet: React.FC = () => {
  const frame = useCurrentFrame();
  const mouth = Math.floor(frame / 2) % 3;
  const sway = Math.sin(frame * 0.13) * 3;
  const headTilt = Math.sin(frame * 0.2) * 2;
  const armWave = Math.sin(frame * 0.25) * 10;

  return (
    <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 50%, #f4b870 0%, #c8743a 60%, #8a4a20 100%)' }}>
      {/* Vignette to enhance candlelit feel */}
      <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 50%, transparent 30%, rgba(0,0,0,0.4) 100%)' }} />

      <div style={{ position: 'absolute', left: 700, top: 200, transform: `translateX(${sway}px)` }}>
        {/* Body — solid black silhouette */}
        <div
          style={{
            position: 'absolute',
            left: 80,
            top: 400,
            width: 280,
            height: 460,
            background: '#0a0508',
            borderRadius: '40% 40% 10% 10%',
            boxShadow: '0 0 30px rgba(0,0,0,0.6)',
          }}
        />
        {/* Arm */}
        <div
          style={{
            position: 'absolute',
            left: 290,
            top: 440,
            width: 50,
            height: 280,
            background: '#0a0508',
            borderRadius: 40,
            transform: `rotate(${armWave}deg)`,
            transformOrigin: '50% 20px',
          }}
        />

        {/* Head — profile-ish silhouette */}
        <div
          style={{
            position: 'absolute',
            left: 90,
            top: 80,
            width: 260,
            height: 340,
            background: '#0a0508',
            borderRadius: '50% 60% 45% 45% / 55% 60% 45% 45%',
            transform: `rotate(${headTilt}deg)`,
            transformOrigin: '50% 100%',
            boxShadow: '0 0 25px rgba(0,0,0,0.5)',
          }}
        >
          {/* Hair tuft / silhouette detail */}
          <div
            style={{
              position: 'absolute',
              left: -15,
              top: -20,
              width: 200,
              height: 100,
              background: '#0a0508',
              borderRadius: '70% 30% 0 50%',
            }}
          />
          {/* Subtle eye notch (negative space cut into silhouette) */}
          <div
            style={{
              position: 'absolute',
              left: 75,
              top: 145,
              width: 30,
              height: 4,
              background: '#c8743a',
              borderRadius: 2,
            }}
          />
          {/* Mouth — small notch */}
          <div
            style={{
              position: 'absolute',
              left: 100,
              top: 230,
              width: 50,
              height: [2, 8, 16][mouth],
              background: '#c8743a',
              borderRadius: 2,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
