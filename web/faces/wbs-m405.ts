/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The Ward-Beck Systems M405 Extended Range VU movement:
 * - VU labels at the top, turned −26° (left) and +26° (right).
 * - The ANSI −20 … 0 VU black arc with major and minor ticks.
 * - The red overload bar, 0 … +3 VU.
 * - The lower modulation scale (20 … 100 %).
 * - A small WBS cartouche logo.
 * - An orange pointer (R244 G144 B44).
 *
 * Why: the face of Ward-Beck.ca (meter-style.ts). Used by: faces/index.ts.
 */
import type { FaceCtx, VuFaceStyle } from '../../../src/views/xtm/faces/face-types';
import type { NeedleParts } from '../../../src/views/xtm/lib/needle';
import { ppmNeedleShadow } from '../../../src/views/xtm/lib/needle';
import { R, MW } from '../../../src/views/xtm/layout/wbs-layout';
import { vuAngle, vuFrac } from '../../../src/views/xtm/lib/scale-math';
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

/** Gives the SVG of the two turned VU labels. */
function legend(ctx: FaceCtx): string {
  const { ink, x0, y0 } = ctx;
  // 10 px further out than the old 60 (user, 2026-12-05: "move the VU meter away from center 10 pixel"): clear of −10 and +1.
  const lx = x0 + 50, rx = x0 + MW - 50, ty = y0 + 52;
  return `
    <text x="${lx.toFixed(0)}" y="${ty.toFixed(0)}" font-size="24" font-weight="700" fill="${ink}" transform="rotate(-26, ${lx.toFixed(0)}, ${ty.toFixed(0)})" letter-spacing="0.5">VU</text>
    <text x="${rx.toFixed(0)}" y="${ty.toFixed(0)}" font-size="24" font-weight="700" fill="${VU_RED}" transform="rotate(26, ${rx.toFixed(0)}, ${ty.toFixed(0)})" letter-spacing="0.5" text-anchor="end">VU</text>`;
}

/** Gives the SVG of the M405 scale. Why: its modulation scale starts at 20 % and its dots are lower than the shared VU scale. */
export function renderWbsM405Scale(ctx: FaceCtx): string {
  const { P, arc, ink } = ctx;
  const isFisam = ctx.isFisam ?? ctx.isSifam ?? false;
  const redBandCol = VU_RED;
  let s = '';

  // 1. The black scale arc (−20 … 0 VU).
  s += arc(vuAngle(vuFrac(-20), isFisam), vuAngle(vuFrac(0), isFisam), R, 3.8, ink);

  // 2. The red overload bar (0 … +3 VU).
  s += arc(vuAngle(vuFrac(0), isFisam), vuAngle(vuFrac(3), isFisam), R + 3, 10, redBandCol);

  // 3. The intermediate ticks.
  INTERMEDIATE_TICKS.forEach(d => {
    const a = vuAngle(vuFrac(d), isFisam);
    const tickLen = Math.abs(d) <= 3 ? 12 : 14;
    const col = d > 0 ? redBandCol : ink;
    s += tickLine(P, a, R, R + tickLen, col, Math.abs(d) <= 3 ? '2.5' : '3');
  });

  // 4. The major ticks and the numerals.
  MAJOR_TICKS.forEach(d => {
    const a = vuAngle(vuFrac(d), isFisam);
    const [tx, ty] = P(a, R + 46);
    const col = d > 0 ? redBandCol : ink;
    s += tickLine(P, a, R, R + 24, col, '4.2') + `
      <text x="${tx.toFixed(1)}" y="${(ty + 8).toFixed(1)}" font-size="26" font-weight="700" text-anchor="middle" fill="${col}">${d > 0 ? '+' + d : d}</text>`;
  });

  // 5. The lower modulation scale in percent (20 … 100 %).
  PERCENT_POINTS.forEach(({ pc, d }) => {
    const a = vuAngle(vuFrac(d), isFisam);
    const [x1, y1] = P(a, R - 10), [tx, ty] = P(a, R - 34);
    s += `<circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="3.8" fill="${ink}"/>
      <text x="${tx.toFixed(1)}" y="${(ty + 6).toFixed(1)}" font-size="16" font-weight="700" text-anchor="middle" fill="${ink}">${pc}</text>`;
  });

  return s;
}

/** Gives the SVG of the small WBS cartouche logo on the meter face. Why: no code calls it now (the meter shell draws no logo from here). */
export function renderWbsM405FaceLogo(cx: number, cy: number, ink: string): string {
  return `<g transform="translate(${(cx - 30).toFixed(1)}, ${(cy + 36).toFixed(1)})">
      <!-- Small WBS Cartouche -->
      <rect x="0" y="0" width="60" height="20" rx="4" fill="none" stroke="${ink}" stroke-width="1.5" opacity="0.85" />
      <text x="30" y="14" text-anchor="middle" font-family="'Helvetica Neue', Helvetica, Arial, sans-serif"
            font-size="12" font-weight="800" fill="${ink}" letter-spacing="2" opacity="0.9">WBS</text>
    </g>`;
}

/** Gives the orange VU needle (R244 G144 B44). */
export function wbsOrangeVuNeedle(px: number, py: number, R: number): NeedleParts {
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
        Z" fill="${ORANGE_NEEDLE}"/>
      <line x1="${px}" y1="${py - 5}" x2="${px}" y2="${tipY + 4}" stroke="rgba(255,255,255,0.40)" stroke-width="0.8"/>
      <circle cx="${px}" cy="${py}" r="7" fill="${ORANGE_NEEDLE}"/>
      <circle cx="${px}" cy="${py}" r="3" fill="#2d3748"/>
    `
  };
}

/** Gives the orange PPM needle (R244 G144 B44). */
export function wbsOrangePpmNeedle(px: number, py: number, R: number): NeedleParts {
  const topY = py - (R + 34);
  return {
    shadow: ppmNeedleShadow(px, py, topY),
    body: `
      <line x1="${px}" y1="${py}" x2="${px}" y2="${topY}" stroke="rgba(244, 144, 44, 0.28)" stroke-width="7.5" stroke-linecap="round"/>
      <line x1="${px}" y1="${py}" x2="${px}" y2="${topY}" stroke="${ORANGE_NEEDLE}" stroke-width="2" stroke-linecap="round"/>
      <circle cx="${px}" cy="${py}" r="7" fill="#141008"/>
      <circle cx="${px}" cy="${py}" r="3" fill="${ORANGE_NEEDLE}"/>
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
