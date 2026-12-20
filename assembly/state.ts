/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The biquad coefficients of the VU (Volume Unit) ballistics and the state of each channel.
 *
 * Why: the DSP (Digital Signal Processing) state is in globals, separate from the functions. Used by: setVuBallistics.ts,
 * processVuSample.ts and the XTM's (Ward-Beck XTM console) assembly/core/processBlock.ts (it reads `vu_p_L` and `vu_p_R`,
 * the needle positions: their names stay until that file changes with them).
 */

// The biquad coefficients (setVuBallistics sets them).
export let vuNumerator0: f64 = 0.0;
export let vuNumerator1: f64 = 0.0;
export let vuNumerator2: f64 = 0.0;
export let vuDenominator1: f64 = 0.0;
export let vuDenominator2: f64 = 0.0;

// The state of each channel: the two last inputs, the two last outputs and the needle position.
export let vuInput1Left: f64 = 0.0;
export let vuInput2Left: f64 = 0.0;
export let vuOutput1Left: f64 = 0.0;
export let vuOutput2Left: f64 = 0.0;
export let vu_p_L: f64 = 0.0;

export let vuInput1Right: f64 = 0.0;
export let vuInput2Right: f64 = 0.0;
export let vuOutput1Right: f64 = 0.0;
export let vuOutput2Right: f64 = 0.0;
export let vu_p_R: f64 = 0.0;
