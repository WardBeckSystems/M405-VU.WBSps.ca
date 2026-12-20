/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * Sets the VU (Volume Unit) needle movement (natural frequency and damping) of the meter DSP (Digital Signal Processing).
 *
 * Why: one function per file in the meter DSP. Used by: the XTM's (Ward-Beck XTM console) assembly/core/initDsp.ts and
 * assembly/index.ts (exported to the page, which calls it when the movement changes).
 */
import { sampleRate } from "../../assembly/core/state";
import { vuNumerator0, vuNumerator1, vuNumerator2, vuDenominator1, vuDenominator2 } from "./state";

/** Calculates the biquad coefficients of the needle: a second-order low-pass (natural frequency, damping) with the bilinear transform. Why: each movement and preset has its own frequency and damping. */
export function setVuBallistics(naturalFrequency: f64, damping: f64): void {
  const samplePeriod: f64 = 1.0 / sampleRate;
  const bilinearScale: f64 = 2.0 / samplePeriod;
  const angularFrequency: f64 = 2.0 * Math.PI * naturalFrequency;

  const denominator0: f64 = bilinearScale * bilinearScale + 2.0 * damping * angularFrequency * bilinearScale + angularFrequency * angularFrequency;
  vuNumerator0 = (angularFrequency * angularFrequency) / denominator0;
  vuNumerator1 = (2.0 * angularFrequency * angularFrequency) / denominator0;
  vuNumerator2 = vuNumerator0;
  vuDenominator1 = (2.0 * (angularFrequency * angularFrequency - bilinearScale * bilinearScale)) / denominator0;
  vuDenominator2 = (bilinearScale * bilinearScale - 2.0 * damping * angularFrequency * bilinearScale + angularFrequency * angularFrequency) / denominator0;
}
