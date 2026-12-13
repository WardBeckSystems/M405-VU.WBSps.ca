/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * Sets the VU needle movement (natural frequency and damping) of the meter DSP.
 *
 * Why: one function per file in the meter DSP. Used by: the XTM's assembly/core/initDsp.ts and assembly/index.ts
 * (exported to the page, which calls it when the movement changes).
 */
import { sampleRate } from "../../assembly/core/state";
import { vuB0, vuB1, vuB2, vuA1, vuA2 } from "./state";

/** Calculates the biquad coefficients of the needle: a 2nd-order low-pass (natural frequency f0, damping zeta) with the bilinear transform. Why: each movement and preset has its own f0 and zeta. */
export function setVuBallistics(f0: f64, zeta: f64): void {
  const dt: f64 = 1.0 / sampleRate;
  const K: f64 = 2.0 / dt;
  const w0: f64 = 2.0 * Math.PI * f0;

  const a0: f64 = K * K + 2.0 * zeta * w0 * K + w0 * w0;
  vuB0 = (w0 * w0) / a0;
  vuB1 = (2.0 * w0 * w0) / a0;
  vuB2 = vuB0;
  vuA1 = (2.0 * (w0 * w0 - K * K)) / a0;
  vuA2 = (K * K - 2.0 * zeta * w0 * K + w0 * w0) / a0;
}
