/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The standard VU (Volume Unit) movement (meterStyle 'standard_vu'): the classic ASA C16.5 face.
 *
 * The engraving, the span and the pointers are the same as the Pimson movement.
 * Why: it is a separate variant, so it can change without a change to the Pimson face. Used by: faces/index.ts.
 */
import type { VuFaceStyle } from '../../../src/views/xtm/faces/face-types';
import { PIMSON_STYLE } from './pimson';

/** The face style of the standard VU (the Pimson parts). */
export const STANDARD_VU_STYLE: VuFaceStyle = {
  isFisam: false,
  isSifam: false,
  legend: PIMSON_STYLE.legend,
  vuNeedle: PIMSON_STYLE.vuNeedle,
  ppmNeedle: PIMSON_STYLE.ppmNeedle
};
