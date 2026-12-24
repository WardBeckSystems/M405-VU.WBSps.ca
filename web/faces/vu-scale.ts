/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The VU (Volume Unit) scale engraving that the VU styles share: the −20 … 0 black arc, the 0 … +3 red band, the intermediate and
 * major ticks with numerals, and the percentage sub-scale.
 *
 * Why: one scale for each face without its own renderScale. Used by: faces/index.ts, fisam.ts, pimson.ts, wbs-m405.ts,
 * the XTM's (Ward-Beck XTM console) src/views/xtm/meter/mxl-square.ts and, through the shell src/meters/vu-scale.ts, Phase.WBSps.ca.
 */
import type { FaceContext } from '../../../src/views/xtm/faces/face-types';
import { SCALE_RADIUS } from '../../../src/views/xtm/layout/wbs-layout';
import { vuAngle, vuFraction } from '../../../src/views/xtm/lib/scale-math';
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

/** Gives the SVG (Scalable Vector Graphics) of the VU scale for a face. Why: the meter shell draws it under the needle. */
export function renderVuScale(faceContext: FaceContext): string {
  const { polar: project, arc, ink } = faceContext;
  const isFisam = faceContext.isFisam ?? faceContext.isSifam ?? false;
  const redBandColour = VU_RED;
  let svg = '';

  // The scale arcs: −20 … 0 VU black, 0 … +3 VU red.
  svg += arc(vuAngle(vuFraction(-20), isFisam), vuAngle(vuFraction(0), isFisam), SCALE_RADIUS, 3.8, ink);
  svg += arc(vuAngle(vuFraction(0), isFisam), vuAngle(vuFraction(3), isFisam), SCALE_RADIUS + 3, 10, redBandColour);

  // The intermediate ticks.
  INTERMEDIATE_TICKS.forEach(vuValue => {
    const angle = vuAngle(vuFraction(vuValue), isFisam);
    const tickLength = Math.abs(vuValue) <= 3 ? 12 : 14;
    const colour = vuValue > 0 ? redBandColour : ink;
    svg += tickLine(project, angle, SCALE_RADIUS, SCALE_RADIUS + tickLength, colour, Math.abs(vuValue) <= 3 ? '2.5' : '3');
  });

  // The major ticks and the numerals.
  MAJOR_TICKS.forEach(vuValue => {
    const angle = vuAngle(vuFraction(vuValue), isFisam);
    const [textHorizontal, textVertical] = project(angle, SCALE_RADIUS + 46);
    const colour = vuValue > 0 ? redBandColour : ink;
    svg += tickLine(project, angle, SCALE_RADIUS, SCALE_RADIUS + 24, colour, '4.2') + `
              <text x="${textHorizontal.toFixed(1)}" y="${(textVertical + 8).toFixed(1)}" font-size="26" font-weight="700" text-anchor="middle" fill="${colour}">${vuValue > 0 ? '+' + vuValue : vuValue}</text>`;
  });

  // The dots and the numbers of the percentage sub-scale (0, 20, 40, 60, 80, 100 %).
  PERCENT_POINTS.forEach(({ pc: percent, d: vuValue }) => {
    const angle = vuAngle(vuFraction(vuValue), isFisam);
    const [dotHorizontal, dotVertical] = project(angle, SCALE_RADIUS - 8), [textHorizontal, textVertical] = project(angle, SCALE_RADIUS - 32);
    svg += `<circle cx="${dotHorizontal.toFixed(1)}" cy="${dotVertical.toFixed(1)}" r="4.2" fill="${ink}"/>
              <text x="${textHorizontal.toFixed(1)}" y="${(textVertical + 6).toFixed(1)}" font-size="16" font-weight="700" text-anchor="middle" fill="${ink}">${percent}</text>`;
  });

  return svg;
}
