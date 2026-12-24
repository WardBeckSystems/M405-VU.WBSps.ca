/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The Ward-Beck Systems M405 Extended Range VU (Volume Unit) movement:
 * - VU labels at the top, turned −26° (left) and +26° (right).
 * - The ANSI (American National Standards Institute) −20 … 0 VU black arc with major and minor ticks.
 * - The red overload bar, 0 … +3 VU.
 * - The lower modulation scale (20 … 100 %).
 * - A small WBS (Ward-Beck Systems) cartouche logo.
 * - An orange pointer (R244 G144 B44).
 *
 * Why: the face of Ward-Beck.ca (meter-style.ts). Used by: faces/index.ts.
 */
import type { FaceContext, VuFaceStyle } from '../../../src/views/xtm/faces/face-types';
import type { NeedleParts } from '../../../src/views/xtm/lib/needle';
import { ppmNeedleShadow } from '../../../src/views/xtm/lib/needle';
import { SCALE_RADIUS, METER_WIDTH } from '../../../src/views/xtm/layout/wbs-layout';
import { vuAngle, vuFraction } from '../../../src/views/xtm/lib/scale-math';
import { tickLine } from '../../../src/views/xtm/lib/svg';
import { VU_RED } from './vu-scale';

/** The orange of the M405 needles (R244 G144 B44). */
const ORANGE_NEEDLE = 'rgb(244, 144, 44)';

/** The VU values of the short ticks. */
const INTERMEDIATE_TICKS = [-15, -8.5, -6, -4, -2.5, -1.5, -0.5, 0.5, 1.5, 2.5];
/** The VU values of the long ticks with numerals. */
const MAJOR_TICKS = [-20, -10, -7, -5, -3, -2, -1, 0, 1, 2, 3];
/** The points of the modulation scale: the percent and its VU value (no 0 %). */
const PERCENT_POINTS = [
  { pc: 20, d: -14 },
  { pc: 40, d: -8 },
  { pc: 60, d: -4.4 },
  { pc: 80, d: -1.9 },
  { pc: 100, d: 0 }
];

/** Gives the SVG (Scalable Vector Graphics) of the two turned VU labels. */
function legend(faceContext: FaceContext): string {
  const { ink, left: faceLeft, top: faceTop } = faceContext;
  // 10 pixels further out than the old 60 (user, 2026-12-05: "move the VU meter away from center 10 pixel"): clear of −10 and +1.
  const leftHorizontal = faceLeft + 50, rightHorizontal = faceLeft + METER_WIDTH - 50, textVertical = faceTop + 52;
  return `
    <text x="${leftHorizontal.toFixed(0)}" y="${textVertical.toFixed(0)}" font-size="24" font-weight="700" fill="${ink}" transform="rotate(-26, ${leftHorizontal.toFixed(0)}, ${textVertical.toFixed(0)})" letter-spacing="0.5">VU</text>
    <text x="${rightHorizontal.toFixed(0)}" y="${textVertical.toFixed(0)}" font-size="24" font-weight="700" fill="${VU_RED}" transform="rotate(26, ${rightHorizontal.toFixed(0)}, ${textVertical.toFixed(0)})" letter-spacing="0.5" text-anchor="end">VU</text>`;
}

/** Gives the SVG of the M405 scale. Why: its modulation scale starts at 20 % and its dots are lower than the shared VU scale. */
export function renderWbsM405Scale(faceContext: FaceContext): string {
  const { polar: project, arc, ink } = faceContext;
  const isFisam = faceContext.isFisam ?? faceContext.isSifam ?? false;
  const redBandColour = VU_RED;
  let svg = '';

  // 1. The black scale arc (−20 … 0 VU).
  svg += arc(vuAngle(vuFraction(-20), isFisam), vuAngle(vuFraction(0), isFisam), SCALE_RADIUS, 3.8, ink);

  // 2. The red overload bar (0 … +3 VU).
  svg += arc(vuAngle(vuFraction(0), isFisam), vuAngle(vuFraction(3), isFisam), SCALE_RADIUS + 3, 10, redBandColour);

  // 3. The intermediate ticks.
  INTERMEDIATE_TICKS.forEach(vuValue => {
    const angle = vuAngle(vuFraction(vuValue), isFisam);
    const tickLength = Math.abs(vuValue) <= 3 ? 12 : 14;
    const colour = vuValue > 0 ? redBandColour : ink;
    svg += tickLine(project, angle, SCALE_RADIUS, SCALE_RADIUS + tickLength, colour, Math.abs(vuValue) <= 3 ? '2.5' : '3');
  });

  // 4. The major ticks and the numerals.
  MAJOR_TICKS.forEach(vuValue => {
    const angle = vuAngle(vuFraction(vuValue), isFisam);
    const [textHorizontal, textVertical] = project(angle, SCALE_RADIUS + 46);
    const colour = vuValue > 0 ? redBandColour : ink;
    svg += tickLine(project, angle, SCALE_RADIUS, SCALE_RADIUS + 24, colour, '4.2') + `
      <text x="${textHorizontal.toFixed(1)}" y="${(textVertical + 8).toFixed(1)}" font-size="26" font-weight="700" text-anchor="middle" fill="${colour}">${vuValue > 0 ? '+' + vuValue : vuValue}</text>`;
  });

  // 5. The lower modulation scale in percent (20 … 100 %).
  PERCENT_POINTS.forEach(({ pc: percent, d: vuValue }) => {
    const angle = vuAngle(vuFraction(vuValue), isFisam);
    const [dotHorizontal, dotVertical] = project(angle, SCALE_RADIUS - 10), [textHorizontal, textVertical] = project(angle, SCALE_RADIUS - 34);
    svg += `<circle cx="${dotHorizontal.toFixed(1)}" cy="${dotVertical.toFixed(1)}" r="3.8" fill="${ink}"/>
      <text x="${textHorizontal.toFixed(1)}" y="${(textVertical + 6).toFixed(1)}" font-size="16" font-weight="700" text-anchor="middle" fill="${ink}">${percent}</text>`;
  });

  return svg;
}

/** Gives the SVG of the small WBS cartouche logo on the meter face. Why: no code calls it now (the meter shell draws no logo from here). */
export function renderWbsM405FaceLogo(centreHorizontal: number, centreVertical: number, ink: string): string {
  return `<g transform="translate(${(centreHorizontal - 30).toFixed(1)}, ${(centreVertical + 36).toFixed(1)})">
      <!-- Small WBS Cartouche -->
      <rect x="0" y="0" width="60" height="20" rx="4" fill="none" stroke="${ink}" stroke-width="1.5" opacity="0.85" />
      <text x="30" y="14" text-anchor="middle" font-family="'Helvetica Neue', Helvetica, Arial, sans-serif"
            font-size="12" font-weight="800" fill="${ink}" letter-spacing="2" opacity="0.9">WBS</text>
    </g>`;
}

/** Gives the orange VU needle (R244 G144 B44). */
export function wbsOrangeVuNeedle(pivotHorizontal: number, pivotVertical: number, radius: number): NeedleParts {
  const tipVertical = pivotVertical - (radius + 24);
  return {
    shadow: `
      <path d="
        M ${pivotHorizontal + 2} ${tipVertical + 2}
        L ${pivotHorizontal + 2.6} ${tipVertical + 8}
        C ${pivotHorizontal + 3.2} ${tipVertical + 12}, ${pivotHorizontal + 6.4} ${tipVertical + 16}, ${pivotHorizontal + 6.4} ${tipVertical + 20}
        C ${pivotHorizontal + 6.4} ${tipVertical + 24}, ${pivotHorizontal + 4.4} ${tipVertical + 28}, ${pivotHorizontal + 3.2} ${tipVertical + 30}
        L ${pivotHorizontal + 3.1} ${pivotVertical + 2}
        L ${pivotHorizontal + 0.9} ${pivotVertical + 2}
        L ${pivotHorizontal + 0.8} ${tipVertical + 30}
        C ${pivotHorizontal - 0.4} ${tipVertical + 28}, ${pivotHorizontal - 2.4} ${tipVertical + 24}, ${pivotHorizontal - 2.4} ${tipVertical + 20}
        C ${pivotHorizontal - 2.4} ${tipVertical + 16}, ${pivotHorizontal + 0.8} ${tipVertical + 12}, ${pivotHorizontal + 1.4} ${tipVertical + 8}
        Z" fill="rgba(0,0,0,0.30)"/>
    `,
    body: `
      <path d="
        M ${pivotHorizontal} ${tipVertical}
        L ${pivotHorizontal + 0.6} ${tipVertical + 6}
        C ${pivotHorizontal + 1.2} ${tipVertical + 10}, ${pivotHorizontal + 4.4} ${tipVertical + 14}, ${pivotHorizontal + 4.4} ${tipVertical + 18}
        C ${pivotHorizontal + 4.4} ${tipVertical + 22}, ${pivotHorizontal + 2.4} ${tipVertical + 26}, ${pivotHorizontal + 1.2} ${tipVertical + 28}
        L ${pivotHorizontal + 1.1} ${pivotVertical}
        L ${pivotHorizontal - 1.1} ${pivotVertical}
        L ${pivotHorizontal - 1.2} ${tipVertical + 28}
        C ${pivotHorizontal - 2.4} ${tipVertical + 26}, ${pivotHorizontal - 4.4} ${tipVertical + 22}, ${pivotHorizontal - 4.4} ${tipVertical + 18}
        C ${pivotHorizontal - 4.4} ${tipVertical + 14}, ${pivotHorizontal - 1.2} ${tipVertical + 10}, ${pivotHorizontal - 0.6} ${tipVertical + 6}
        Z" fill="${ORANGE_NEEDLE}"/>
      <line x1="${pivotHorizontal}" y1="${pivotVertical - 5}" x2="${pivotHorizontal}" y2="${tipVertical + 4}" stroke="rgba(255,255,255,0.40)" stroke-width="0.8"/>
      <circle cx="${pivotHorizontal}" cy="${pivotVertical}" r="7" fill="${ORANGE_NEEDLE}"/>
      <circle cx="${pivotHorizontal}" cy="${pivotVertical}" r="3" fill="#2d3748"/>
    `
  };
}

/** Gives the orange PPM (Peak Programme Meter) needle (R244 G144 B44). */
export function wbsOrangePpmNeedle(pivotHorizontal: number, pivotVertical: number, radius: number): NeedleParts {
  const topVertical = pivotVertical - (radius + 34);
  return {
    shadow: ppmNeedleShadow(pivotHorizontal, pivotVertical, topVertical),
    body: `
      <line x1="${pivotHorizontal}" y1="${pivotVertical}" x2="${pivotHorizontal}" y2="${topVertical}" stroke="rgba(244, 144, 44, 0.28)" stroke-width="7.5" stroke-linecap="round"/>
      <line x1="${pivotHorizontal}" y1="${pivotVertical}" x2="${pivotHorizontal}" y2="${topVertical}" stroke="${ORANGE_NEEDLE}" stroke-width="2" stroke-linecap="round"/>
      <circle cx="${pivotHorizontal}" cy="${pivotVertical}" r="7" fill="#141008"/>
      <circle cx="${pivotHorizontal}" cy="${pivotVertical}" r="3" fill="${ORANGE_NEEDLE}"/>
    `
  };
}

/** The M405 face style, with its own scale. */
export const WBS_M405_STYLE: VuFaceStyle = {
  isFisam: false,
  isSifam: false,
  legend,
  vuNeedle: wbsOrangeVuNeedle,
  ppmNeedle: wbsOrangePpmNeedle,
  renderScale: renderWbsM405Scale
};
