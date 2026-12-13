/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The vintage PIMSON 29T movement (meterStyle 'pimson'): ±45° span, VU legends in the corners, a teardrop pointer, and a
 * straight yellow PPM wand.
 *
 * Why: the default face for a style without its own face. Used by: faces/index.ts, standard-vu.ts, mccurdy-vu.ts.
 */
import type { FaceCtx, VuFaceStyle } from '../../../src/views/xtm/faces/face-types';
import type { NeedleParts } from '../../../src/views/xtm/lib/needle';
import { ppmNeedleShadow } from '../../../src/views/xtm/lib/needle';
import { MW } from '../../../src/views/xtm/layout/wbs-layout';
import { VU_RED } from './vu-scale';

/** Gives the SVG of the two VU legends in the upper corners: black at the left, red at the right. */
function legend(ctx: FaceCtx): string {
  const { ink, x0, y0 } = ctx;
  const cx = x0 + MW / 2;
  return `<text x="${(cx - 165).toFixed(0)}" y="${y0 + 58}" font-size="26" font-weight="800" fill="${ink}">VU</text>
              <text x="${(cx + 165).toFixed(0)}" y="${y0 + 58}" font-size="26" font-weight="800" fill="${VU_RED}" text-anchor="end">VU</text>`;
}

/** Gives the VU needle: a slender shaft, a teardrop bulb and a knife-edge tip. */
function vuNeedle(px: number, py: number, R: number): NeedleParts {
  const tipY = py - (R + 24);
  return {
    shadow: `
          <path d="
            M ${px + 2} ${tipY + 2}
            L ${px + 2.6} ${tipY + 8}
            C ${px + 3.2} ${tipY + 12}, ${px + 6.4} ${tipY + 16}, ${px + 6.4} ${tipY + 20}
            C ${px + 6.4} ${tipY + 24}, ${px + 4.4} ${tipY + 28}, ${px + 3.2} ${tipY + 30}
            L ${px + 3.1} ${py + 2}
            L ${px + 0.9} ${py + 2}
            L ${px + 0.8} ${tipY + 30}
            C ${px - 0.4} ${tipY + 28}, ${px - 2.4} ${tipY + 24}, ${px - 2.4} ${tipY + 20}
            C ${px - 2.4} ${tipY + 16}, ${px + 0.8} ${tipY + 12}, ${px + 1.4} ${tipY + 8}
            Z" fill="rgba(0,0,0,0.30)"/>
        `,
    body: `
          <path d="
            M ${px} ${tipY}
            L ${px + 0.6} ${tipY + 6}
            C ${px + 1.2} ${tipY + 10}, ${px + 4.4} ${tipY + 14}, ${px + 4.4} ${tipY + 18}
            C ${px + 4.4} ${tipY + 22}, ${px + 2.4} ${tipY + 26}, ${px + 1.2} ${tipY + 28}
            L ${px + 1.1} ${py}
            L ${px - 1.1} ${py}
            L ${px - 1.2} ${tipY + 28}
            C ${px - 2.4} ${tipY + 26}, ${px - 4.4} ${tipY + 22}, ${px - 4.4} ${tipY + 18}
            C ${px - 4.4} ${tipY + 14}, ${px - 1.2} ${tipY + 10}, ${px - 0.6} ${tipY + 6}
            Z" fill="#141008"/>
          <line x1="${px}" y1="${py - 5}" x2="${px}" y2="${tipY + 4}" stroke="rgba(255,255,255,0.20)" stroke-width="0.8"/>
          <circle cx="${px}" cy="${py}" r="7" fill="#141008"/>
          <circle cx="${px}" cy="${py}" r="3" fill="#2d3748"/>
        `
  };
}

/** Gives the PPM needle: a straight luminous yellow wand with a glow and a round hub. */
function ppmNeedle(px: number, py: number, R: number): NeedleParts {
  const topY = py - (R + 34);
  return {
    shadow: ppmNeedleShadow(px, py, topY),
    body: `
          <line x1="${px}" y1="${py}" x2="${px}" y2="${topY}" stroke="rgba(255,214,0,0.22)" stroke-width="7.5" stroke-linecap="round"/>
          <line x1="${px}" y1="${py}" x2="${px}" y2="${topY}" stroke="#ffd600" stroke-width="4.6" stroke-linecap="round"/>
          <line x1="${px}" y1="${py}" x2="${px}" y2="${topY + 2}" stroke="#fffbe6" stroke-width="1.4" stroke-linecap="round"/>
          <circle cx="${px}" cy="${py}" r="7" fill="#14181f"/>
          <circle cx="${px}" cy="${py}" r="3" fill="#ffd600"/>
        `
  };
}

/** The Pimson face style. */
export const PIMSON_STYLE: VuFaceStyle = { isFisam: false, isSifam: false, legend, vuNeedle, ppmNeedle };
/** An old name of the Pimson face style. Why: stored settings can use it. */
export const SIMPSON_STYLE = PIMSON_STYLE;
/** An old name of the Pimson face style. */
export const PIMSOM_STYLE = PIMSON_STYLE;
