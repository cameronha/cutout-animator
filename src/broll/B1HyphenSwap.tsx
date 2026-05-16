import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { PaperGrain } from '../styles/paperUtils';
import { PALETTE } from './Character';
import { FONT } from '../fonts';

// "Swapping a hyphen for an em-dash" — text bubble where a hyphen flickers and morphs
export const B1HyphenSwap: React.FC = () => {
  const frame = useCurrentFrame();

  // Sentence phases:
  // 0-18: clean hyphen version visible
  // 18-26: flicker (rapid alternation)
  // 26+: em-dash version with circle highlight
  const showEmDash = frame >= 26 || (frame >= 18 && Math.floor(frame / 2) % 2 === 0);
  const punctuation = showEmDash ? '—' : '-';

  const highlightOpacity = frame >= 26 ? interpolate(frame, [26, 32], [0, 1], { extrapolateRight: 'clamp' }) : 0;
  const stampScale = frame >= 26 ? interpolate(frame, [26, 32], [1.4, 1], { extrapolateRight: 'clamp' }) : 1;

  return (
    <AbsoluteFill style={{ background: PALETTE.bg }}>
      <PaperGrain opacity={0.3} />

      {/* Big bubble centered */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          width: 920,
          background: '#fff',
          padding: '60px 60px',
          borderRadius: 36,
          fontFamily: FONT,
          fontSize: 72,
          color: '#1a1a1a',
          textAlign: 'center',
          lineHeight: 1.3,
          border: '5px solid #1a3a52',
          boxShadow: '0 10px 0 rgba(0,0,0,0.15)',
        }}
      >
        <span>Definitely</span>
        <span
          style={{
            position: 'relative',
            display: 'inline-block',
            margin: '0 18px',
            transform: `scale(${stampScale})`,
            color: showEmDash ? PALETTE.body : '#1a1a1a',
            fontWeight: 700,
          }}
        >
          {punctuation}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              width: 120,
              height: 120,
              border: `5px solid ${PALETTE.body}`,
              borderRadius: '50%',
              opacity: highlightOpacity,
            }}
          />
        </span>
        <span>not written by AI.</span>
      </div>

      {/* Label that appears after the swap */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 120,
          transform: 'translateX(-50%)',
          fontFamily: FONT,
          fontStyle: 'italic',
          fontSize: 48,
          color: '#1a3a52',
          opacity: highlightOpacity,
        }}
      >
        the &ldquo;tell&rdquo;
      </div>
    </AbsoluteFill>
  );
};
