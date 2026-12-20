/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The constants of the standard VU (Volume Unit) meter (ANSI (American National Standards Institute) C16.5-1942) in the
 * meter DSP (Digital Signal Processing).
 *
 * Why: one place for the calibration and the default movement. Used by: processVuSample.ts and the XTM's (Ward-Beck XTM
 * console) assembly/core/initDsp.ts.
 */

/** The scale factor that makes a full-wave rectified sine exactly 0.707946 (−3 decibels, 0 VU). 0 VU = +4 dBu (−18 dBFS). */
export const VU_AVERAGE_SCALE: f64 = 8.8458296;

/** The default natural frequency of the needle, in hertz. Why: 300 milliseconds attack and release with 1.0 … 1.5 % overshoot. */
export const VU_DEFAULT_F0: f64 = 2.16;
/** The default damping of the needle. Why: see `VU_DEFAULT_F0`. */
export const VU_DEFAULT_ZETA: f64 = 0.815;

/** The lower pin stop of the needle (a fraction of full scale). Why: a real needle cannot go past its stops. */
export const VU_NEEDLE_LOWEST: f64 = -0.03;
/** The upper pin stop of the needle. */
export const VU_NEEDLE_HIGHEST: f64 = 1.15;
