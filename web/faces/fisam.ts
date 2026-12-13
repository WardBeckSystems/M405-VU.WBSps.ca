/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The FISAM AL29 movement (meterStyle 'fisam', the model default): ±50° span, two VU legends above the scale, and
 * slender tapered wand pointers.
 *
 * Why: the face of Ward-Beck.com and McCurdy.com (meter-style.ts). Used by: faces/index.ts.
 */
import type { FaceCtx, VuFaceStyle } from '../../../src/views/xtm/faces/face-types';
import type { NeedleParts } from '../../../src/views/xtm/lib/needle';
import { ppmNeedleShadow } from '../../../src/views/xtm/lib/needle';
import { R } from '../../../src/views/xtm/layout/wbs-layout';
import { vuAngle, vuFrac } from '../../../src/views/xtm/lib/scale-math';
import { VU_RED } from './vu-scale';

/** Gives the SVG of the two VU legends: black above −7, red above +1. */
function legend(ctx: FaceCtx): string {
  const { P, ink } = ctx;
  // The black VU is above the −7 tick and the red VU above the +1 tick (clear of −10).
  const aL = vuAngle(vuFrac(-7), true);
  const aR = vuAngle(vuFrac(1), true);
  const [vuxL, vuyL] = P(aL, R + 72);
  const [vuxR, vuyR] = P(aR, R + 72);
  // No text on the lower half of the VU face.
  return `<text x="${vuxL.toFixed(1)}" y="${vuyL.toFixed(1)}" font-size="28" font-weight="800" text-anchor="middle" fill="${ink}" font-family="'Arial Narrow', Arial, sans-serif">VU</text>
              <text x="${vuxR.toFixed(1)}" y="${vuyR.toFixed(1)}" font-size="28" font-weight="800" text-anchor="middle" fill="${VU_RED}" font-family="'Arial Narrow', Arial, sans-serif">VU</text>`;
}

/** Gives the VU needle: a slender tapered black wand with a round hub cap. */
function vuNeedle(px: number, py: number, R: number): NeedleParts {
  const topY = py - (R + 34);
  return {
    shadow: `
          <line x1="${px + 2}" y1="${py + 2}" x2="${px + 2}" y2="${topY + 4}" stroke="rgba(0,0,0,0.30)" stroke-width="3.2" stroke-linecap="round"/>
        `,
    body: `
          <polygon points="${px - 2.8},${py} ${px + 2.8},${py} ${px + 0.8},${topY} ${px - 0.8},${topY}" fill="#0b0c0e"/>
          <line x1="${px - 0.5}" y1="${py}" x2="${px - 0.5}" y2="${topY + 4}" stroke="rgba(255,255,255,0.35)" stroke-width="1.1"/>
          <circle cx="${px}" cy="${py}" r="8" fill="#0b0c0e"/>
          <circle cx="${px}" cy="${py}" r="3.5" fill="#334155"/>
        `
  };
}

/** Gives the PPM needle: a tapered luminous yellow wand with a round hub. */
function ppmNeedle(px: number, py: number, R: number): NeedleParts {
  const topY = py - (R + 34);
  return {
    shadow: ppmNeedleShadow(px, py, topY),
    body: `
          <polygon points="${px - 3.8},${py} ${px + 3.8},${py} ${px + 1.2},${topY} ${px - 1.2},${topY}" fill="#ffd600"/>
          <line x1="${px}" y1="${py}" x2="${px}" y2="${topY + 2}" stroke="#fffbe6" stroke-width="1.3" stroke-linecap="round"/>
          <circle cx="${px}" cy="${py}" r="7" fill="#14181f"/>
          <circle cx="${px}" cy="${py}" r="3" fill="#ffd600"/>
        `
  };
}

/** The Fisam face style. */
export const FISAM_STYLE: VuFaceStyle = { isFisam: true, isSifam: true, legend, vuNeedle, ppmNeedle };
/** The old name of the Fisam face style. Why: stored settings can use it. */
export const SIFAM_STYLE = FISAM_STYLE;
