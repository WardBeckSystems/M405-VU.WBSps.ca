/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The vintage PIMSON 29T movement (meterStyle 'pimson'): ±45° span, VU (Volume Unit) legends in the corners, a teardrop pointer, and a
 * straight yellow PPM (Peak Programme Meter) wand.
 *
 * Why: the default face for a style without its own face. Used by: faces/index.ts, standard-vu.ts, mccurdy-vu.ts.
 */
import type { FaceContext, VuFaceStyle } from '../../../src/views/xtm/faces/face-types';
import type { NeedleParts } from '../../../src/views/xtm/lib/needle';
import { ppmNeedleShadow } from '../../../src/views/xtm/lib/needle';
import { METER_WIDTH } from '../../../src/views/xtm/layout/wbs-layout';
import { VU_RED } from './vu-scale';

/** Gives the SVG (Scalable Vector Graphics) of the two VU legends in the upper corners: black at the left, red at the right. */
function legend(faceContext: FaceContext): string {
  const { ink, left: faceLeft, top: faceTop } = faceContext;
  const centreHorizontal = faceLeft + METER_WIDTH / 2;
  return `<text x="${(centreHorizontal - 165).toFixed(0)}" y="${faceTop + 58}" font-size="26" font-weight="800" fill="${ink}">VU</text>
              <text x="${(centreHorizontal + 165).toFixed(0)}" y="${faceTop + 58}" font-size="26" font-weight="800" fill="${VU_RED}" text-anchor="end">VU</text>`;
}

/** Gives the VU needle: a slender shaft, a teardrop bulb and a knife-edge tip. */
function vuNeedle(pivotHorizontal: number, pivotVertical: number, radius: number): NeedleParts {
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
            Z" fill="#141008"/>
          <line x1="${pivotHorizontal}" y1="${pivotVertical - 5}" x2="${pivotHorizontal}" y2="${tipVertical + 4}" stroke="rgba(255,255,255,0.20)" stroke-width="0.8"/>
          <circle cx="${pivotHorizontal}" cy="${pivotVertical}" r="7" fill="#141008"/>
          <circle cx="${pivotHorizontal}" cy="${pivotVertical}" r="3" fill="#2d3748"/>
        `
  };
}

/** Gives the PPM needle: a straight luminous yellow wand with a glow and a round hub. */
function ppmNeedle(pivotHorizontal: number, pivotVertical: number, radius: number): NeedleParts {
  const topVertical = pivotVertical - (radius + 34);
  return {
    shadow: ppmNeedleShadow(pivotHorizontal, pivotVertical, topVertical),
    body: `
          <line x1="${pivotHorizontal}" y1="${pivotVertical}" x2="${pivotHorizontal}" y2="${topVertical}" stroke="rgba(255,214,0,0.22)" stroke-width="7.5" stroke-linecap="round"/>
          <line x1="${pivotHorizontal}" y1="${pivotVertical}" x2="${pivotHorizontal}" y2="${topVertical}" stroke="#ffd600" stroke-width="4.6" stroke-linecap="round"/>
          <line x1="${pivotHorizontal}" y1="${pivotVertical}" x2="${pivotHorizontal}" y2="${topVertical + 2}" stroke="#fffbe6" stroke-width="1.4" stroke-linecap="round"/>
          <circle cx="${pivotHorizontal}" cy="${pivotVertical}" r="7" fill="#14181f"/>
          <circle cx="${pivotHorizontal}" cy="${pivotVertical}" r="3" fill="#ffd600"/>
        `
  };
}

/** The Pimson face style. */
export const PIMSON_STYLE: VuFaceStyle = { isFisam: false, isSifam: false, legend, vuNeedle, ppmNeedle };
/** An old name of the Pimson face style. Why: stored settings can use it. */
export const SIMPSON_STYLE = PIMSON_STYLE;
/** An old name of the Pimson face style. */
export const PIMSOM_STYLE = PIMSON_STYLE;
