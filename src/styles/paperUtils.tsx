import React from 'react';

// SVG noise filter that creates real paper grain — generated at render time, tileable
const noiseSvg = (baseFreq: number, intensity: number) =>
  `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='600'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='${baseFreq}' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.2 0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 ${intensity} 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E`;

// Full-screen grain overlay
export const PaperGrain: React.FC<{ opacity?: number; freq?: number; intensity?: number }> = ({
  opacity = 0.35,
  freq = 0.85,
  intensity = 0.55,
}) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      backgroundImage: `url("${noiseSvg(freq, intensity)}")`,
      backgroundSize: '600px 600px',
      mixBlendMode: 'multiply',
      opacity,
      pointerEvents: 'none',
    }}
  />
);

// Per-piece grain — clipped to whatever shape the parent uses
export const grainStyle = (freq = 1.2, intensity = 0.35) => ({
  position: 'absolute' as const,
  inset: 0,
  backgroundImage: `url("${noiseSvg(freq, intensity)}")`,
  backgroundSize: '300px 300px',
  mixBlendMode: 'multiply' as const,
  pointerEvents: 'none' as const,
  borderRadius: 'inherit',
});

// Halftone dots overlay (for vintage book vibe)
const dotsSvg = (color: string, size: number, dotSize: number) =>
  `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}'%3E%3Ccircle cx='${size / 2}' cy='${size / 2}' r='${dotSize}' fill='${encodeURIComponent(color)}'/%3E%3C/svg%3E`;

export const HalftoneOverlay: React.FC<{ color?: string; size?: number; opacity?: number }> = ({
  color = '#000',
  size = 12,
  opacity = 0.15,
}) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      backgroundImage: `url("${dotsSvg(color, size, 1.2)}")`,
      backgroundSize: `${size}px ${size}px`,
      opacity,
      pointerEvents: 'none',
    }}
  />
);
