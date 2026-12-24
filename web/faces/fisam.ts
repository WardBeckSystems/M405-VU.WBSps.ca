/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The FISAM AL29 movement (meterStyle 'fisam', the model default): ±50° span, two VU (Volume Unit) legends above the scale, and
 * slender tapered wand pointers.
 *
 * Why: the face of Ward-Beck.com and McCurdy.com (meter-style.ts). Used by: faces/index.ts.
 */
import type { FaceContext, VuFaceStyle } from '../../../src/views/xtm/faces/face-types';
import type { NeedleParts } from '../../../src/views/xtm/lib/needle';
import { ppmNeedleShadow } from '../../../src/views/xtm/lib/needle';
import { SCALE_RADIUS } from '../../../src/views/xtm/layout/wbs-layout';
import { vuAngle, vuFraction } from '../../../src/views/xtm/lib/scale-math';
import { VU_RED } from './vu-scale';

/**
 * Gives the SVG (Scalable Vector Graphics) of the two VU legends: the red one above +1, the black one its mirror on the
 * left, on the same line (user, 2026-12-21: "the VU on the left need to go left more and down to align vertically with
 * the other vu text"; it stood higher, above −7).
 */
function legend(faceContext: FaceContext): string {
  const { polar: project, ink } = faceContext;
  const rightAngle = vuAngle(vuFraction(1), true);
  const [rightHorizontal, rightVertical] = project(rightAngle, SCALE_RADIUS + 72);
  // the pivot's across: the black VU is the red one mirrored about it
  const [pivotHorizontal] = project(0, 0);
  const leftHorizontal = 2 * pivotHorizontal - rightHorizontal;
  const leftVertical = rightVertical;
  // No text on the lower half of the VU face.
  return `<text x="${leftHorizontal.toFixed(1)}" y="${leftVertical.toFixed(1)}" font-size="28" font-weight="800" text-anchor="middle" fill="${ink}" font-family="'Arial Narrow', Arial, sans-serif">VU</text>
              <text x="${rightHorizontal.toFixed(1)}" y="${rightVertical.toFixed(1)}" font-size="28" font-weight="800" text-anchor="middle" fill="${VU_RED}" font-family="'Arial Narrow', Arial, sans-serif">VU</text>`;
}

/** Gives the VU needle: a slender tapered black wand with a round hub cap. */
function vuNeedle(pivotHorizontal: number, pivotVertical: number, radius: number): NeedleParts {
  const topVertical = pivotVertical - (radius + 34);
  return {
    shadow: `
          <line x1="${pivotHorizontal + 2}" y1="${pivotVertical + 2}" x2="${pivotHorizontal + 2}" y2="${topVertical + 4}" stroke="rgba(0,0,0,0.30)" stroke-width="3.2" stroke-linecap="round"/>
        `,
    body: `
          <polygon points="${pivotHorizontal - 2.8},${pivotVertical} ${pivotHorizontal + 2.8},${pivotVertical} ${pivotHorizontal + 0.8},${topVertical} ${pivotHorizontal - 0.8},${topVertical}" fill="#0b0c0e"/>
          <line x1="${pivotHorizontal - 0.5}" y1="${pivotVertical}" x2="${pivotHorizontal - 0.5}" y2="${topVertical + 4}" stroke="rgba(255,255,255,0.35)" stroke-width="1.1"/>
          <circle cx="${pivotHorizontal}" cy="${pivotVertical}" r="8" fill="#0b0c0e"/>
          <circle cx="${pivotHorizontal}" cy="${pivotVertical}" r="3.5" fill="#334155"/>
        `
  };
}

/** Gives the PPM (Peak Programme Meter) needle: a tapered luminous yellow wand with a round hub. */
function ppmNeedle(pivotHorizontal: number, pivotVertical: number, radius: number): NeedleParts {
  const topVertical = pivotVertical - (radius + 34);
  return {
    shadow: ppmNeedleShadow(pivotHorizontal, pivotVertical, topVertical),
    body: `
          <polygon points="${pivotHorizontal - 3.8},${pivotVertical} ${pivotHorizontal + 3.8},${pivotVertical} ${pivotHorizontal + 1.2},${topVertical} ${pivotHorizontal - 1.2},${topVertical}" fill="#ffd600"/>
          <line x1="${pivotHorizontal}" y1="${pivotVertical}" x2="${pivotHorizontal}" y2="${topVertical + 2}" stroke="#fffbe6" stroke-width="1.3" stroke-linecap="round"/>
          <circle cx="${pivotHorizontal}" cy="${pivotVertical}" r="7" fill="#14181f"/>
          <circle cx="${pivotHorizontal}" cy="${pivotVertical}" r="3" fill="#ffd600"/>
        `
  };
}

/** The Fisam face style. */
export const FISAM_STYLE: VuFaceStyle = { isFisam: true, isSifam: true, legend, vuNeedle, ppmNeedle };
/** The old name of the Fisam face style. Why: stored settings can use it. */
export const SIFAM_STYLE = FISAM_STYLE;
