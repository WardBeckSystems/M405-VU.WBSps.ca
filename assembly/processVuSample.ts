/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * One sample of the VU (Volume Unit) needle ballistics for the two channels.
 *
 * Why: one function per file in the meter DSP (Digital Signal Processing). Used by: the XTM's (Ward-Beck XTM console)
 * assembly/core/processBlock.ts, for each sample.
 */
import { VU_AVERAGE_SCALE, VU_NEEDLE_LOWEST, VU_NEEDLE_HIGHEST } from "./constants";
import {
  vuNumerator0, vuNumerator1, vuNumerator2, vuDenominator1, vuDenominator2,
  vuInput1Left, vuInput2Left, vuOutput1Left, vuOutput2Left, vuNeedleLeft,
  vuInput1Right, vuInput2Right, vuOutput1Right, vuOutput2Right, vuNeedleRight,
} from "./state";

/** Moves the two needles by one sample of rectified input (left, right), and keeps them between the pin stops. Why: the VU reading of the meter. */
// @ts-ignore: decorator
@inline
export function processVuSample(rectifiedLeft: f64, rectifiedRight: f64): void {
  const inputLeft: f64 = rectifiedLeft * VU_AVERAGE_SCALE;
  const outputLeft: f64 = vuNumerator0 * inputLeft + vuNumerator1 * vuInput1Left + vuNumerator2 * vuInput2Left - vuDenominator1 * vuOutput1Left - vuDenominator2 * vuOutput2Left;
  vuInput2Left = vuInput1Left;
  vuInput1Left = inputLeft;
  vuOutput2Left = vuOutput1Left;
  vuOutput1Left = outputLeft;
  vuNeedleLeft = Math.max(VU_NEEDLE_LOWEST, Math.min(VU_NEEDLE_HIGHEST, outputLeft));

  const inputRight: f64 = rectifiedRight * VU_AVERAGE_SCALE;
  const outputRight: f64 = vuNumerator0 * inputRight + vuNumerator1 * vuInput1Right + vuNumerator2 * vuInput2Right - vuDenominator1 * vuOutput1Right - vuDenominator2 * vuOutput2Right;
  vuInput2Right = vuInput1Right;
  vuInput1Right = inputRight;
  vuOutput2Right = vuOutput1Right;
  vuOutput1Right = outputRight;
  vuNeedleRight = Math.max(VU_NEEDLE_LOWEST, Math.min(VU_NEEDLE_HIGHEST, outputRight));
}
