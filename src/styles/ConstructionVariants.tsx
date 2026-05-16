import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { PaperGrain, grainStyle, HalftoneOverlay } from './paperUtils';

interface Palette {
  bg: string;
  body: string;
  skin: string;
  hair: string;
  mouth: string;
  brow: string;
  eye: string;
  /** optional: secondary background tint dots */
  extraOverlay?: React.ReactNode;
  /** how rough the paper grain looks (higher = more visible) */
  grainOpacity?: number;
  /** background gradient direction/strength */
  vignetteStrength?: number;
}

const CharacterBody: React.FC<{ palette: Palette }> = ({ palette }) => {
  const frame = useCurrentFrame();
  const blink = frame % 28 < 2;
  const mouth = Math.floor(frame / 2) % 3;
  const sway = Math.sin(frame * 0.15) * 5;
  const headBob = Math.sin(frame * 0.22) * 4;

  const shadow = '0 6px 0 rgba(0,0,0,0.15)';

  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: 280,
        width: 420,
        height: 760,
        transform: `translateX(calc(-50% + ${sway}px))`,
      }}
    >
      {/* Body — slightly tilted with grain */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          top: 280,
          width: 300,
          height: 460,
          background: palette.body,
          transform: 'rotate(1.5deg)',
          borderRadius: '10px 8px 6px 12px',
          boxShadow: shadow,
          overflow: 'hidden',
        }}
      >
        <div style={grainStyle(1.1, 0.5)} />
      </div>
      {/* Arms */}
      <div
        style={{
          position: 'absolute',
          left: 30,
          top: 310,
          width: 55,
          height: 250,
          background: palette.body,
          transform: 'rotate(-13deg)',
          transformOrigin: '50% 30px',
          borderRadius: '6px 4px 10px 8px',
          boxShadow: shadow,
          overflow: 'hidden',
        }}
      >
        <div style={grainStyle(1.2, 0.5)} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 335,
          top: 310,
          width: 55,
          height: 250,
          background: palette.body,
          transform: 'rotate(13deg)',
          transformOrigin: '50% 30px',
          borderRadius: '4px 10px 6px 10px',
          boxShadow: shadow,
          overflow: 'hidden',
        }}
      >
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
          background: palette.skin,
          borderRadius: '55% 45% 50% 50%',
          transform: `translateY(${headBob}px) rotate(-1deg)`,
          transformOrigin: '50% 100%',
          boxShadow: shadow,
          overflow: 'hidden',
        }}
      >
        <div style={grainStyle(1.4, 0.35)} />
        {/* Hair */}
        <div
          style={{
            position: 'absolute',
            left: -5,
            top: -8,
            width: 250,
            height: 115,
            background: palette.hair,
            borderRadius: '55% 45% 30% 25%',
            transform: 'rotate(1deg)',
            overflow: 'hidden',
          }}
        >
          <div style={grainStyle(1.0, 0.55)} />
        </div>
        {/* Eyebrows */}
        <div style={{ position: 'absolute', left: 50, top: 115, width: 52, height: 9, background: palette.brow, borderRadius: 4, transform: 'rotate(-4deg)' }} />
        <div style={{ position: 'absolute', left: 152, top: 113, width: 52, height: 9, background: palette.brow, borderRadius: 4, transform: 'rotate(2deg)' }} />
        {/* Eyes */}
        <div style={{ position: 'absolute', left: 60, top: 138, width: 28, height: blink ? 3 : 26, background: palette.eye, borderRadius: '50%' }} />
        <div style={{ position: 'absolute', left: 162, top: 138, width: 28, height: blink ? 3 : 26, background: palette.eye, borderRadius: '50%' }} />
        {/* Mouth */}
        <div
          style={{
            position: 'absolute',
            left: 92,
            top: 210,
            width: 68,
            height: [4, 12, 22][mouth],
            background: palette.mouth,
            borderRadius: [4, 12, 22][mouth] > 6 ? '12px 12px 22px 22px' : 4,
          }}
        />
      </div>
    </div>
  );
};

const Scene: React.FC<{ palette: Palette }> = ({ palette }) => (
  <AbsoluteFill style={{ background: palette.bg }}>
    {palette.vignetteStrength != null && (
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 40%, transparent 30%, rgba(0,0,0,${palette.vignetteStrength}) 100%)`,
        }}
      />
    )}
    <PaperGrain opacity={palette.grainOpacity ?? 0.4} />
    {palette.extraOverlay}
    <CharacterBody palette={palette} />
  </AbsoluteFill>
);

// ── PALETTES ───────────────────────────────────────────────────────────────

export const KraftBrown: React.FC = () => (
  <Scene
    palette={{
      bg: '#c9a978',
      body: '#5d7a4f',
      skin: '#e3b88c',
      hair: '#3d2818',
      mouth: '#5a1f15',
      brow: '#3d2818',
      eye: '#1a0f08',
      grainOpacity: 0.5,
      vignetteStrength: 0.18,
    }}
  />
);

export const PopBright: React.FC = () => (
  <Scene
    palette={{
      bg: '#f5ead2',
      body: '#d94e3a',
      skin: '#f0bf94',
      hair: '#1a3a52',
      mouth: '#4a1218',
      brow: '#1a3a52',
      eye: '#1a3a52',
      grainOpacity: 0.3,
      vignetteStrength: 0.1,
    }}
  />
);

export const VintageBook: React.FC = () => (
  <Scene
    palette={{
      bg: '#e8dcb8',
      body: '#7b96a8',
      skin: '#dfb692',
      hair: '#a85c3a',
      mouth: '#6a2618',
      brow: '#5c3520',
      eye: '#2a1810',
      grainOpacity: 0.35,
      vignetteStrength: 0.22,
      extraOverlay: <HalftoneOverlay color="%23000" size={10} opacity={0.12} />,
    }}
  />
);

export const EarthyNatural: React.FC = () => (
  <Scene
    palette={{
      bg: '#e8d8b4',
      body: '#8a6f3c',
      skin: '#dab080',
      hair: '#4a2818',
      mouth: '#5a2a18',
      brow: '#4a2818',
      eye: '#1a0f08',
      grainOpacity: 0.55,
      vignetteStrength: 0.2,
    }}
  />
);

export const HighContrast: React.FC = () => (
  <Scene
    palette={{
      bg: '#f0d878',
      body: '#1f3a5c',
      skin: '#f4d8b4',
      hair: '#e85a2a',
      mouth: '#a82838',
      brow: '#1a1a1a',
      eye: '#1a1a1a',
      grainOpacity: 0.25,
      vignetteStrength: 0.08,
    }}
  />
);
