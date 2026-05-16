import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { PaperGrain } from '../styles/paperUtils';
import { Character, PALETTE } from './Character';
import { FONT } from '../fonts';

// Cam's face snaps from neutral/curious to disgusted/judging
export const B4FaceSnap: React.FC = () => {
  const frame = useCurrentFrame();

  // First 14 frames: neutral. Snap to annoyed at frame 14.
  const mood = frame < 14 ? 'thoughtful' : 'annoyed';

  // Brief flash of red tint when the snap happens (judgment moment)
  const flash = frame >= 14 && frame < 17 ? 0.18 : 0;

  return (
    <AbsoluteFill style={{ background: PALETTE.bg }}>
      <PaperGrain opacity={0.3} />

      <Character mood={mood} talking={mood !== 'annoyed'} />

      {/* Judgment flash */}
      <AbsoluteFill style={{ background: PALETTE.body, opacity: flash, pointerEvents: 'none' }} />

      {/* Text label that pops in with the snap */}
      {frame >= 14 && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 120,
            transform: `translateX(-50%) rotate(-3deg) scale(${Math.min(1, (frame - 14) / 4 + 0.7)})`,
            fontFamily: FONT,
            fontWeight: 700,
            fontStyle: 'italic',
            fontSize: 76,
            color: '#fff',
            background: PALETTE.body,
            padding: '20px 50px',
            border: '5px solid #1a3a52',
            borderRadius: 20,
            boxShadow: '0 10px 0 rgba(0,0,0,0.2)',
          }}
        >
          terrible person.
        </div>
      )}
    </AbsoluteFill>
  );
};
