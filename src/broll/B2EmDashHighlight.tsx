import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { PaperGrain } from '../styles/paperUtils';
import { PALETTE } from './Character';
import { FONT } from '../fonts';

// "Em-dash infestation" — an AI-sounding sentence with em-dashes that
// get highlighted one by one while a counter ticks up.
export const B2EmDashHighlight: React.FC = () => {
  const frame = useCurrentFrame();

  // Sentence broken into segments. Each '—' is a highlightable target.
  // 6 em-dashes total.
  const segments = [
    { text: "This isn't just an idea", isDash: false },
    { text: ' — ', isDash: true, dashIndex: 0 },
    { text: "it's a philosophy", isDash: false },
    { text: ' — ', isDash: true, dashIndex: 1 },
    { text: 'a mindset', isDash: false },
    { text: ' — ', isDash: true, dashIndex: 2 },
    { text: 'a way of being', isDash: false },
    { text: ' — ', isDash: true, dashIndex: 3 },
    { text: 'and ultimately', isDash: false },
    { text: ' — ', isDash: true, dashIndex: 4 },
    { text: 'a path', isDash: false },
    { text: ' — ', isDash: true, dashIndex: 5 },
    { text: 'forward.', isDash: false },
  ];

  // Phase 1: text fades in (frames 0-10)
  const textOpacity = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: 'clamp' });

  // Phase 2: highlight each em-dash, one every 6 frames starting at frame 14
  const highlightStart = 14;
  const perDash = 6;
  const activeDashCount = Math.max(0, Math.min(6, Math.floor((frame - highlightStart) / perDash) + 1));

  // Counter — ticks up as each dash gets highlighted
  const counter = activeDashCount;

  // Final stamp at the end
  const stampOpacity = interpolate(frame, [62, 70], [0, 1], { extrapolateRight: 'clamp' });
  const stampScale = interpolate(frame, [62, 70], [1.4, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: PALETTE.bg }}>
      <PaperGrain opacity={0.3} />

      {/* Counter — top right */}
      <div
        style={{
          position: 'absolute',
          top: 60,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          alignItems: 'baseline',
          gap: 18,
          fontFamily: FONT,
          fontSize: 88,
          fontWeight: 900,
          color: PALETTE.body,
          background: '#fff',
          padding: '20px 50px',
          borderRadius: 24,
          border: `4px solid ${PALETTE.body}`,
          boxShadow: '0 8px 0 rgba(0,0,0,0.15)',
        }}
      >
        <span style={{ fontVariantNumeric: 'tabular-nums', minWidth: 80, textAlign: 'right' }}>{counter}</span>
        <span style={{ fontSize: 36, fontWeight: 600, color: '#1a3a52' }}>em-dashes</span>
      </div>

      {/* The infested paragraph */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -42%)',
          width: 940,
          fontFamily: FONT,
          fontWeight: 500,
          fontSize: 64,
          lineHeight: 1.35,
          color: '#1a1a1a',
          textAlign: 'center',
          opacity: textOpacity,
        }}
      >
        {segments.map((seg, i) => {
          if (!seg.isDash) return <span key={i}>{seg.text}</span>;
          const isHighlighted = (seg.dashIndex ?? 0) < activeDashCount;
          return (
            <span
              key={i}
              style={{
                position: 'relative',
                display: 'inline-block',
                fontWeight: 900,
                color: isHighlighted ? PALETTE.body : '#1a1a1a',
                transform: isHighlighted ? 'scale(1.15)' : 'scale(1)',
                transition: 'all 0.1s',
                padding: '0 4px',
              }}
            >
              {seg.text}
              {isHighlighted && (
                <span
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: '50%',
                    width: 90,
                    height: 90,
                    border: `5px solid ${PALETTE.body}`,
                    borderRadius: '50%',
                    transform: 'translate(-50%, -50%)',
                    pointerEvents: 'none',
                  }}
                />
              )}
            </span>
          );
        })}
      </div>

      {/* Final stamp */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 80,
          transform: `translateX(-50%) scale(${stampScale}) rotate(-3deg)`,
          opacity: stampOpacity,
          fontFamily: FONT,
          fontStyle: 'italic',
          fontWeight: 700,
          fontSize: 52,
          color: '#fff',
          background: PALETTE.body,
          padding: '14px 40px',
          borderRadius: 14,
          border: '4px solid #1a3a52',
          boxShadow: '0 8px 0 rgba(0,0,0,0.18)',
        }}
      >
        in one sentence.
      </div>
    </AbsoluteFill>
  );
};
