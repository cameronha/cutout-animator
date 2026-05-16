import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';

type Mood = 'happy' | 'annoyed';

interface Props {
  mood: Mood;
  message: string;
}

const COLORS = {
  bgHappy: '#f4e4c1',
  bgAnnoyed: '#d4cfc1',
  skin: '#f5c89a',
  shirt: '#3b6e8f',
  shirtAnnoyed: '#5a4a4a',
  hair: '#4a3528',
  eye: '#2a1d12',
  mouth: '#7a2d1f',
  paper: 'rgba(0,0,0,0.08)',
};

export const CamScene: React.FC<Props> = ({ mood, message }) => {
  const frame = useCurrentFrame();
  const bg = mood === 'happy' ? COLORS.bgHappy : COLORS.bgAnnoyed;
  const shirt = mood === 'happy' ? COLORS.shirt : COLORS.shirtAnnoyed;

  // Blink every ~24 frames (2 seconds at 12fps)
  const blinking = frame % 24 < 2;

  // Mouth flap cycle (talking)
  const mouthIndex = Math.floor(frame / 2) % 3; // 0 closed, 1 small, 2 wide
  const mouthHeights = [4, 14, 28];

  // Subtle body sway
  const sway = Math.sin(frame * 0.15) * 4;

  // Head tilt + bob — slightly different per mood
  const headBob = mood === 'happy' ? Math.sin(frame * 0.25) * 6 : Math.sin(frame * 0.1) * 2;
  const headTilt = mood === 'happy' ? Math.sin(frame * 0.2) * 3 : -8;

  // Right arm wave (only when happy, first 60 frames)
  const waving = mood === 'happy' && frame < 60;
  const waveAngle = waving
    ? interpolate(Math.sin(frame * 0.6), [-1, 1], [-40, 30])
    : 10;

  // Eyebrow expression
  const browY = mood === 'happy' ? 0 : -8;

  return (
    <AbsoluteFill style={{ backgroundColor: bg, overflow: 'hidden' }}>
      {/* Paper texture overlay */}
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, transparent 0%, ${COLORS.paper} 100%)` }} />

      {/* Character — wrapped in a sway transform */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 80,
          transform: `translateX(calc(-50% + ${sway}px))`,
          width: 700,
          height: 900,
        }}
      >
        {/* Body / shirt */}
        <div
          style={{
            position: 'absolute',
            left: 175,
            top: 380,
            width: 350,
            height: 500,
            background: shirt,
            borderRadius: '40px 40px 8px 8px',
            boxShadow: '0 4px 0 rgba(0,0,0,0.15)',
          }}
        />

        {/* Left arm (their left, our right) */}
        <div
          style={{
            position: 'absolute',
            left: 480,
            top: 410,
            width: 75,
            height: 280,
            background: shirt,
            borderRadius: 40,
            transform: `rotate(${waveAngle}deg)`,
            transformOrigin: '50% 20px',
            boxShadow: '0 3px 0 rgba(0,0,0,0.15)',
          }}
        />
        {/* Hand on left arm */}
        <div
          style={{
            position: 'absolute',
            left: 480,
            top: 410,
            width: 75,
            height: 75,
            transform: `rotate(${waveAngle}deg) translateY(240px)`,
            transformOrigin: '50% -220px',
          }}
        >
          <div
            style={{
              width: 75,
              height: 75,
              background: COLORS.skin,
              borderRadius: '50%',
              boxShadow: '0 2px 0 rgba(0,0,0,0.15)',
            }}
          />
        </div>

        {/* Right arm (their right, our left) — static */}
        <div
          style={{
            position: 'absolute',
            left: 145,
            top: 410,
            width: 75,
            height: 280,
            background: shirt,
            borderRadius: 40,
            transform: `rotate(-15deg)`,
            transformOrigin: '50% 20px',
            boxShadow: '0 3px 0 rgba(0,0,0,0.15)',
          }}
        />

        {/* Head — translated and rotated */}
        <div
          style={{
            position: 'absolute',
            left: 200,
            top: 80,
            width: 300,
            transform: `translateY(${headBob}px) rotate(${headTilt}deg)`,
            transformOrigin: '50% 100%',
          }}
        >
          {/* Face */}
          <div
            style={{
              position: 'absolute',
              width: 300,
              height: 340,
              background: COLORS.skin,
              borderRadius: '48% 48% 42% 42%',
              boxShadow: '0 4px 0 rgba(0,0,0,0.15)',
            }}
          />

          {/* Hair */}
          <div
            style={{
              position: 'absolute',
              left: -10,
              top: -10,
              width: 320,
              height: 130,
              background: COLORS.hair,
              borderRadius: '60% 60% 30% 30%',
            }}
          />

          {/* Eyebrows */}
          <div
            style={{
              position: 'absolute',
              left: 65,
              top: 130 + browY,
              width: 50,
              height: 8,
              background: COLORS.hair,
              borderRadius: 4,
              transform: mood === 'annoyed' ? 'rotate(15deg)' : 'rotate(-3deg)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 185,
              top: 130 + browY,
              width: 50,
              height: 8,
              background: COLORS.hair,
              borderRadius: 4,
              transform: mood === 'annoyed' ? 'rotate(-15deg)' : 'rotate(3deg)',
            }}
          />

          {/* Eyes */}
          <div
            style={{
              position: 'absolute',
              left: 75,
              top: 155,
              width: 32,
              height: blinking ? 4 : 28,
              background: COLORS.eye,
              borderRadius: '50%',
              transition: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 195,
              top: 155,
              width: 32,
              height: blinking ? 4 : 28,
              background: COLORS.eye,
              borderRadius: '50%',
            }}
          />

          {/* Mouth — height changes for talking */}
          <div
            style={{
              position: 'absolute',
              left: 110,
              top: 235,
              width: 80,
              height: mouthHeights[mouthIndex],
              background: COLORS.mouth,
              borderRadius: mouthHeights[mouthIndex] > 6 ? '20px 20px 30px 30px' : 40,
              transform: mood === 'annoyed' && mouthIndex === 0 ? 'rotate(180deg)' : 'none',
            }}
          />
        </div>
      </div>

      {/* Caption */}
      <div
        style={{
          position: 'absolute',
          top: 60,
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily: 'Georgia, serif',
          fontSize: 56,
          color: '#2a1d12',
          letterSpacing: 1,
        }}
      >
        {message}
      </div>
    </AbsoluteFill>
  );
};
