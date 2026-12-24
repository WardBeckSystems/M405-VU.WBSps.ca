/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The VU (Volume Unit) face of the McCurdy SA14023 big vintage audio level meter, from the McCurdy reference (gemini-svg (14).svg):
 * - The upper arc: −20 … 0 VU in warm ink (#2d2924), 0 … +3 VU in red (#c83728).
 * - The numerals: −20 … −1 in #2d2924, 0 … +3 in #c83728.
 * - The left "VU" in #524a3e, the right "VU" in #b83b2a.
 * - The lower sub-scale: 0 … 100 % modulation (0 … 80 in #2d2924, 100 in #c83728).
 * - A tapered needle shaft with a teardrop spade tip.
 * - The McCurdy badge, made clear at a small size.
 *
 * Why: the face of McCurdyRadio.ca (meter-style.ts). Used by: faces/index.ts.
 */
import type { FaceContext, VuFaceStyle } from '../../../src/views/xtm/faces/face-types';
import type { NeedleParts } from '../../../src/views/xtm/lib/needle';
import { SCALE_RADIUS, METER_WIDTH } from '../../../src/views/xtm/layout/wbs-layout';
import { vuAngle, vuFraction } from '../../../src/views/xtm/lib/scale-math';
import { tickLine } from '../../../src/views/xtm/lib/svg';
import { PIMSON_STYLE } from './pimson';
import { renderMcCurdyVuBadge } from '../skins/mccurdy/vu-badge';

/** The warm ink of the McCurdy face. */
const MCCURDY_INK = '#2d2924';
/** The red of the McCurdy face. */
const MCCURDY_RED = '#c83728';

/** The VU values of the short ticks. */
const INTERMEDIATE_TICKS = [-15, -8.5, -6, -4, -2.5, -1.5, -0.5, 0.5, 1.5, 2.5];
/** The VU values of the long ticks with numerals. */
const MAJOR_TICKS = [-20, -10, -7, -5, -3, -2, -1, 0, 1, 2, 3];
/** The points of the percentage sub-scale: the percent and its VU value. */
const PERCENT_POINTS = [
  { pc: 0, d: -20 },
  { pc: 20, d: -14 },
  { pc: 40, d: -8 },
  { pc: 60, d: -4.4 },
  { pc: 80, d: -1.9 },
  { pc: 100, d: 0 }
];

/** Gives the SVG (Scalable Vector Graphics) of the two VU legends in the McCurdy colours. */
function legend(faceContext: FaceContext): string {
  const { left: faceLeft, top: faceTop } = faceContext;
  return `<text x="${(faceLeft + 58).toFixed(0)}" y="${faceTop + 64}" font-family="Arial, Helvetica, sans-serif" font-size="24" font-weight="bold" fill="#524a3e" letter-spacing="0.5">VU</text>
          <text x="${(faceLeft + METER_WIDTH - 58).toFixed(0)}" y="${faceTop + 64}" font-family="Arial, Helvetica, sans-serif" font-size="24" font-weight="bold" fill="#b83b2a" letter-spacing="0.5" text-anchor="end">VU</text>`;
}

/** Gives the SVG of the McCurdy scale. Why: its colours, line widths and lower arc are not the shared VU scale's. */
export function renderMcCurdyScale(faceContext: FaceContext): string {
  const { polar: project, arc } = faceContext;
  const isFisam = faceContext.isFisam ?? faceContext.isSifam ?? false;
  let svg = '';

  // 1. The upper scale arcs: −20 … 0 VU in black ink (#2d2924), 0 … +3 VU in red (#c83728).
  svg += arc(vuAngle(vuFraction(-20), isFisam), vuAngle(vuFraction(0), isFisam), SCALE_RADIUS, 2.0, MCCURDY_INK);
  svg += arc(vuAngle(vuFraction(0), isFisam), vuAngle(vuFraction(3), isFisam), SCALE_RADIUS + 1, 3.2, MCCURDY_RED);

  // 2. The intermediate ticks (−15 … +2.5 VU).
  INTERMEDIATE_TICKS.forEach(vuValue => {
    const angle = vuAngle(vuFraction(vuValue), isFisam);
    const tickLength = Math.abs(vuValue) <= 3 ? 12 : 14;
    const colour = vuValue > 0 ? MCCURDY_RED : MCCURDY_INK;
    svg += tickLine(project, angle, SCALE_RADIUS, SCALE_RADIUS + tickLength, colour, Math.abs(vuValue) <= 3 ? '2.2' : '2.6');
  });

  // 3. The major ticks and the numerals (−20 … +3 VU).
  MAJOR_TICKS.forEach(vuValue => {
    const angle = vuAngle(vuFraction(vuValue), isFisam);
    const [textHorizontal, textVertical] = project(angle, SCALE_RADIUS + 44);
    const colour = vuValue >= 0 ? MCCURDY_RED : MCCURDY_INK;
    svg += tickLine(project, angle, SCALE_RADIUS, SCALE_RADIUS + 22, colour, '3.2') + `
      <text x="${textHorizontal.toFixed(1)}" y="${(textVertical + 8).toFixed(1)}" font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="bold" text-anchor="middle" fill="${colour}">${vuValue > 0 ? '+' + vuValue : vuValue}</text>`;
  });

  // 4. The lower modulation arc under the percentage scale (0 … 100 %).
  svg += arc(vuAngle(vuFraction(-20), isFisam), vuAngle(vuFraction(0), isFisam), SCALE_RADIUS - 10, 1.8, MCCURDY_INK);

  // 5. The dots and the numbers of the percentage sub-scale (0, 20, 40, 60, 80, 100 %).
  PERCENT_POINTS.forEach(({ pc: percent, d: vuValue }) => {
    const angle = vuAngle(vuFraction(vuValue), isFisam);
    const [dotHorizontal, dotVertical] = project(angle, SCALE_RADIUS - 10), [textHorizontal, textVertical] = project(angle, SCALE_RADIUS - 32);
    const colour = percent === 100 ? MCCURDY_RED : MCCURDY_INK;
    svg += `<circle cx="${dotHorizontal.toFixed(1)}" cy="${dotVertical.toFixed(1)}" r="3.2" fill="${colour}"/>
      <text x="${textHorizontal.toFixed(1)}" y="${(textVertical + 6).toFixed(1)}" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="bold" text-anchor="middle" fill="${colour}">${percent}</text>`;
  });

  return svg;
}

/** Gives the McCurdy VU needle: a tapered shaft with a teardrop tip and a large pivot hub. */
export function mccurdyVuNeedle(pivotHorizontal: number, pivotVertical: number, radius: number): NeedleParts {
  const topVertical = pivotVertical - (radius + 17);
  const shadowAcross = 2;
  const shadowDown = 2;
  return {
    shadow: `
      <!-- McCurdy Authentic Vintage Needle Drop Shadow -->
      <path d="
        M ${pivotHorizontal + shadowAcross} ${topVertical + shadowDown}
        C ${pivotHorizontal + 1.2 + shadowAcross} ${topVertical + 4 + shadowDown}, ${pivotHorizontal + 3.8 + shadowAcross} ${topVertical + 8 + shadowDown}, ${pivotHorizontal + 5.2 + shadowAcross} ${topVertical + 13 + shadowDown}
        C ${pivotHorizontal + 5.8 + shadowAcross} ${topVertical + 16 + shadowDown}, ${pivotHorizontal + 5.2 + shadowAcross} ${topVertical + 19 + shadowDown}, ${pivotHorizontal + 3.2 + shadowAcross} ${topVertical + 22 + shadowDown}
        C ${pivotHorizontal + 2.0 + shadowAcross} ${topVertical + 24 + shadowDown}, ${pivotHorizontal + 1.2 + shadowAcross} ${topVertical + 26 + shadowDown}, ${pivotHorizontal + 1.0 + shadowAcross} ${topVertical + 29 + shadowDown}
        L ${pivotHorizontal + 1.3 + shadowAcross} ${pivotVertical + shadowDown}
        L ${pivotHorizontal - 1.3 + shadowAcross} ${pivotVertical + shadowDown}
        L ${pivotHorizontal - 1.0 + shadowAcross} ${topVertical + 29 + shadowDown}
        C ${pivotHorizontal - 1.2 + shadowAcross} ${topVertical + 26 + shadowDown}, ${pivotHorizontal - 2.0 + shadowAcross} ${topVertical + 24 + shadowDown}, ${pivotHorizontal - 3.2 + shadowAcross} ${topVertical + 22 + shadowDown}
        C ${pivotHorizontal - 5.2 + shadowAcross} ${topVertical + 19 + shadowDown}, ${pivotHorizontal - 5.8 + shadowAcross} ${topVertical + 16 + shadowDown}, ${pivotHorizontal - 3.8 + shadowAcross} ${topVertical + 8 + shadowDown}
        C ${pivotHorizontal - 1.2 + shadowAcross} ${topVertical + 4 + shadowDown}, ${pivotHorizontal + shadowAcross} ${topVertical + shadowDown}, ${pivotHorizontal + shadowAcross} ${topVertical + shadowDown}
        Z" fill="rgba(0,0,0,0.30)"/>
      <circle cx="${pivotHorizontal + shadowAcross}" cy="${pivotVertical + shadowDown}" r="11" fill="rgba(0,0,0,0.25)"/>
    `,
    body: `
      <!-- McCurdy Authentic Vintage Needle with Classic Teardrop Pointer -->
      <path d="
        M ${pivotHorizontal} ${topVertical}
        C ${pivotHorizontal + 1.2} ${topVertical + 4}, ${pivotHorizontal + 3.8} ${topVertical + 8}, ${pivotHorizontal + 5.2} ${topVertical + 13}
        C ${pivotHorizontal + 5.8} ${topVertical + 16}, ${pivotHorizontal + 5.2} ${topVertical + 19}, ${pivotHorizontal + 3.2} ${topVertical + 22}
        C ${pivotHorizontal + 2.0} ${topVertical + 24}, ${pivotHorizontal + 1.2} ${topVertical + 26}, ${pivotHorizontal + 1.0} ${topVertical + 29}
        L ${pivotHorizontal + 1.3} ${pivotVertical}
        L ${pivotHorizontal - 1.3} ${pivotVertical}
        L ${pivotHorizontal - 1.0} ${topVertical + 29}
        C ${pivotHorizontal - 1.2} ${topVertical + 26}, ${pivotHorizontal - 2.0} ${topVertical + 24}, ${pivotHorizontal - 3.2} ${topVertical + 22}
        C ${pivotHorizontal - 5.2} ${topVertical + 19}, ${pivotHorizontal - 5.8} ${topVertical + 16}, ${pivotHorizontal - 3.8} ${topVertical + 8}
        C ${pivotHorizontal - 1.2} ${topVertical + 4}, ${pivotHorizontal} ${topVertical}, ${pivotHorizontal} ${topVertical}
        Z" fill="#1e1b18"/>
      
      <!-- Subtle needle spine ridge highlight -->
      <line x1="${pivotHorizontal - 0.4}" y1="${pivotVertical - 8}" x2="${pivotHorizontal - 0.4}" y2="${topVertical + 10}" stroke="rgba(255,255,255,0.22)" stroke-width="0.8"/>

      <!-- Center Pivot Hub & Concentric Screws -->
      <circle cx="${pivotHorizontal}" cy="${pivotVertical}" r="11" fill="#141517" stroke="#2a2d33" stroke-width="1.2"/>
      <circle cx="${pivotHorizontal}" cy="${pivotVertical}" r="5.5" fill="#090a0c"/>
      <circle cx="${pivotHorizontal}" cy="${pivotVertical}" r="2" fill="#4b5059"/>
    `
  };
}

/** Gives the SVG of the McCurdy badge on a VU face. Why: no code calls it now; the meter shell calls renderMcCurdyVuBadge directly. */
export function renderMcCurdyFaceLogo(centreHorizontal: number, centreVertical: number, ink: string): string {
  return renderMcCurdyVuBadge(centreHorizontal, centreVertical, ink, false);
}

/** The McCurdy face style, with its own scale and the Pimson PPM (Peak Programme Meter) needle. */
export const MCCURDY_VU_STYLE: VuFaceStyle = {
  isFisam: false,
  isSifam: false,
  legend,
  vuNeedle: mccurdyVuNeedle,
  ppmNeedle: PIMSON_STYLE.ppmNeedle,
  renderScale: renderMcCurdyScale
};
