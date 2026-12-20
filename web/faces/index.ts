/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The list of the VU (Volume Unit) faces: meterStyle → face style.
 *
 * Why: the meter shell finds the face of each meterStyle here. Used by: the XTM's (Ward-Beck XTM console) src/views/xtm/meter/meter-shell.ts.
 */
import type { VuFaceStyle } from '../../../src/views/xtm/faces/face-types';
import { FISAM_STYLE, SIFAM_STYLE } from './fisam';
import { PIMSON_STYLE, SIMPSON_STYLE, PIMSOM_STYLE } from './pimson';
import { STANDARD_VU_STYLE } from './standard-vu';
import { MCCURDY_VU_STYLE } from './mccurdy-vu';
import { WBS_M405_STYLE } from './wbs-m405';

/** The face style of each meterStyle, with the old names (sifam, simpson, pimsom). */
const STYLES: Record<string, VuFaceStyle> = {
  fisam: FISAM_STYLE,
  sifam: SIFAM_STYLE,
  pimson: PIMSON_STYLE,
  pimsom: PIMSOM_STYLE,
  simpson: SIMPSON_STYLE,
  standard_vu: STANDARD_VU_STYLE,
  mccurdy_vu: MCCURDY_VU_STYLE,
  wbs_m405: WBS_M405_STYLE
};

/** Gives the face style of a meterStyle. A style that is not in the list gets the Pimson face. Why: an unknown style still shows a meter. */
export function vuFaceStyle(meterStyle: string): VuFaceStyle {
  return STYLES[meterStyle] ?? PIMSON_STYLE;
}

export { renderVuScale, VU_RED } from './vu-scale';
export { FISAM_STYLE, SIFAM_STYLE } from './fisam';
export { PIMSON_STYLE, SIMPSON_STYLE, PIMSOM_STYLE } from './pimson';
