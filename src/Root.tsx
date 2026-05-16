import { Composition } from 'remotion';
import { B1HyphenSwap } from './broll/B1HyphenSwap';
import { B2EmDashHighlight } from './broll/B2EmDashHighlight';
import { B3NotXButY } from './broll/B3NotXButY';
import { B4FaceSnap } from './broll/B4FaceSnap';
import { B5GoodThings } from './broll/B5GoodThings';

const SQUARE = { fps: 12, width: 1080, height: 1080 };
const LAND = { fps: 12, width: 1920, height: 1080 };

export const Root: React.FC = () => {
  return (
    <>
      {/* Square (default — primary format) */}
      <Composition id="B1-HyphenSwap-Square" component={B1HyphenSwap} durationInFrames={48} {...SQUARE} />
      <Composition id="B2-EmDashHighlight-Square" component={B2EmDashHighlight} durationInFrames={72} {...SQUARE} />
      <Composition id="B3-NotXButY-Square" component={B3NotXButY} durationInFrames={60} {...SQUARE} />
      <Composition id="B4-FaceSnap-Square" component={B4FaceSnap} durationInFrames={36} {...SQUARE} />
      <Composition id="B5-GoodThings-Square" component={B5GoodThings} durationInFrames={60} {...SQUARE} />

      {/* Landscape (same content, extended background) */}
      <Composition id="B1-HyphenSwap-Landscape" component={B1HyphenSwap} durationInFrames={48} {...LAND} />
      <Composition id="B2-EmDashHighlight-Landscape" component={B2EmDashHighlight} durationInFrames={72} {...LAND} />
      <Composition id="B3-NotXButY-Landscape" component={B3NotXButY} durationInFrames={60} {...LAND} />
      <Composition id="B4-FaceSnap-Landscape" component={B4FaceSnap} durationInFrames={36} {...LAND} />
      <Composition id="B5-GoodThings-Landscape" component={B5GoodThings} durationInFrames={60} {...LAND} />
    </>
  );
};
