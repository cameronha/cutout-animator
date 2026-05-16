import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { PaperGrain } from '../styles/paperUtils';
import { PALETTE } from './Character';
import { FONT } from '../fonts';

// "It's not X — it's Y" — show the literal AI cliché phrase
export const B3NotXButY: React.FC = () => {
  const frame = useCurrentFrame();

  // Animation: words appear sequentially, then "AI" tag stamps in
  const words = [
    { text: "It's not ", fromFrame: 0 },
    { text: 'X ', fromFrame: 6, color: PALETTE.body, bold: true },
    { text: '— ', fromFrame: 12, color: PALETTE.body, bold: true },
    { text: "it's ", fromFrame: 18 },
    { text: 'Y.', fromFrame: 22, color: PALETTE.body, bold: true },
  ];

  const stampOpacity = interpolate(frame, [40, 46], [0, 1], { extrapolateRight: 'clamp' });
  const stampScale = interpolate(frame, [40, 46], [1.6, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: PALETTE.bg }}>
      <PaperGrain opacity={0.3} />

      {/* Big text bubble */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          width: 940,
          background: '#fff',
          padding: '60px 60px',
          borderRadius: 36,
          fontFamily: FONT,
          fontSize: 96,
          color: '#1a1a1a',
          textAlign: 'center',
          lineHeight: 1.2,
          border: '5px solid #1a3a52',
          boxShadow: '0 12px 0 rgba(0,0,0,0.15)',
        }}
      >
        {words.map((w, i) => {
          const opacity = interpolate(frame, [w.fromFrame, w.fromFrame + 4], [0, 1], { extrapolateRight: 'clamp' });
          return (
            <span
              key={i}
              style={{
                opacity,
                color: w.color || '#1a1a1a',
                fontWeight: w.bold ? 700 : 400,
              }}
            >
              {w.text}
            </span>
          );
        })}
      </div>

      {/* Stamp: "(definitely AI)" */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 140,
          transform: `translateX(-50%) scale(${stampScale}) rotate(-4deg)`,
          opacity: stampOpacity,
          fontFamily: FONT,
          fontStyle: 'italic',
          fontSize: 56,
          color: PALETTE.body,
          background: '#fff',
          padding: '12px 36px',
          border: `4px solid ${PALETTE.body}`,
          borderRadius: 12,
        }}
      >
        (definitely AI)
      </div>
    </AbsoluteFill>
  );
};
