/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The VU scale engraving that the VU styles share: the −20 … 0 black arc, the 0 … +3 red band, the intermediate and
 * major ticks with numerals, and the percentage sub-scale.
 *
 * Why: one scale for each face without its own renderScale. Used by: faces/index.ts, fisam.ts, pimson.ts, wbs-m405.ts,
 * the XTM's src/views/xtm/meter/mxl-square.ts and, through the shell src/meters/vu-scale.ts, Phase.WBSps.ca.
 */
import type { FaceCtx } from '../../../src/views/xtm/faces/face-types';
import { R } from '../../../src/views/xtm/layout/wbs-layout';
import { vuAngle, vuFrac } from '../../../src/views/xtm/lib/scale-math';
import { tickLine } from '../../../src/views/xtm/lib/svg';

/** The red of the VU scale. Why: the faces, the legends and the phase meters use the same red. */
export const VU_RED = '#dc2626';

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

/** Gives the SVG of the VU scale for a face. Why: the meter shell draws it under the needle. */
export function renderVuScale(ctx: FaceCtx): string {
  const { P, arc, ink } = ctx;
  const isFisam = ctx.isFisam ?? ctx.isSifam ?? false;
  const redBandCol = VU_RED;
  let s = '';

  // The scale arcs: −20 … 0 VU black, 0 … +3 VU red.
  s += arc(vuAngle(vuFrac(-20), isFisam), vuAngle(vuFrac(0), isFisam), R, 3.8, ink);
  s += arc(vuAngle(vuFrac(0), isFisam), vuAngle(vuFrac(3), isFisam), R + 3, 10, redBandCol);

  // The intermediate ticks.
  INTERMEDIATE_TICKS.forEach(d => {
    const a = vuAngle(vuFrac(d), isFisam);
    const tickLen = Math.abs(d) <= 3 ? 12 : 14;
    const col = d > 0 ? redBandCol : ink;
    s += tickLine(P, a, R, R + tickLen, col, Math.abs(d) <= 3 ? '2.5' : '3');
  });

  // The major ticks and the numerals.
  MAJOR_TICKS.forEach(d => {
    const a = vuAngle(vuFrac(d), isFisam);
    const [tx, ty] = P(a, R + 46);
    const col = d > 0 ? redBandCol : ink;
    s += tickLine(P, a, R, R + 24, col, '4.2') + `
              <text x="${tx.toFixed(1)}" y="${(ty + 8).toFixed(1)}" font-size="26" font-weight="700" text-anchor="middle" fill="${col}">${d > 0 ? '+' + d : d}</text>`;
  });

  // The dots and the numbers of the percentage sub-scale (0, 20, 40, 60, 80, 100 %).
  PERCENT_POINTS.forEach(({ pc, d }) => {
    const a = vuAngle(vuFrac(d), isFisam);
    const [x1, y1] = P(a, R - 8), [tx, ty] = P(a, R - 32);
    s += `<circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="4.2" fill="${ink}"/>
              <text x="${tx.toFixed(1)}" y="${(ty + 6).toFixed(1)}" font-size="16" font-weight="700" text-anchor="middle" fill="${ink}">${pc}</text>`;
  });

  return s;
}
