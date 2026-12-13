/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The VU needle ballistics in JavaScript (ANSI C16.5-1942 electromechanical 2nd-order ODE, with the bilinear
 * transform), the Pimson and Fisam movement styles, and the presets of the VU ballistics library.
 *
 * Why: the needle when the WASM is not loaded, and the settings that change the movement in the JS and in the WASM.
 * Used by: the XTM's src/audio/audio-engine.ts, src/audio/engine/coefficients.ts, js-levels.ts and wasm-levels.ts.
 */

import type { XtmAudioEngine } from '../../../src/audio/audio-engine';
import type { VuCoeffConfig, VuStateChannel } from '../../../src/audio/engine/types';
import { VU_BALLISTICS_LIBRARY } from '../ballistics-library';

/** The movement when the active style has no coefficients. Why: a fallback. */
export const DEFAULT_VU_MOVEMENT: VuCoeffConfig = { f0: 2.16, zeta: 0.815 };

/** The VU scale factor, calibrated to 0.000 VU at the −18 dBFS reference level. Why: the same as VU_K_AVG in assembly/constants.ts. */
export const VU_K_AVG = 8.8458296;

/** Gives the movement (f0, zeta) of the active VU style. Why: the coefficients and the WASM use it. */
export function activeVuMovement(engine: XtmAudioEngine): VuCoeffConfig {
  return engine.vuCoeffs[engine.vuStyle] || { f0: DEFAULT_VU_MOVEMENT.f0, zeta: DEFAULT_VU_MOVEMENT.zeta };
}

/** Calculates the biquad coefficients of the VU movement for the sample rate fs, into the engine. Why: the JS needle (vuStep) uses them. */
export function computeVuCoefficients(engine: XtmAudioEngine, fs: number): void {
  const dt = 1.0 / fs;
  const K = 2.0 / dt;
  const cfg = activeVuMovement(engine);
  const w0 = 2.0 * Math.PI * cfg.f0;
  const a0 = K * K + 2.0 * cfg.zeta * w0 * K + w0 * w0;

  engine.vuB0 = (w0 * w0) / a0;
  engine.vuB1 = (2.0 * w0 * w0) / a0;
  engine.vuB2 = engine.vuB0;
  engine.vuA1 = (2.0 * (w0 * w0 - K * K)) / a0;
  engine.vuA2 = (K * K - 2.0 * cfg.zeta * w0 * K + w0 * w0) / a0;
}

/** Moves one VU channel by one sample of rectified, calibrated input, and keeps it between the pin stops. Why: the JS needle when the WASM is not loaded. */
export function vuStep(engine: XtmAudioEngine, st: VuStateChannel, vuIn: number): void {
  const yn = engine.vuB0 * vuIn + engine.vuB1 * st.x1 + engine.vuB2 * st.x2
              - engine.vuA1 * st.y1 - engine.vuA2 * st.y2;
  st.x2 = st.x1;
  st.x1 = vuIn;
  st.y2 = st.y1;
  st.y1 = yn;
  st.p = Math.max(-0.03, Math.min(1.15, yn));
}

/** Gives the VU dB of a needle position (0.708 = 0 VU), or −Infinity near zero. Why: the readings and the API show dB. */
export function vuDbOf(p: number): number {
  return p > 0.005 ? 20 * Math.log10(p) + 3 : -Infinity;
}

/** Sets the VU movement style: 'pimson' (classic amber, 300 ms) or 'fisam' (crisp, 200 ms); the old names map to them. Other styles change nothing. Why: each face has its movement. */
export function setVuStyle(engine: XtmAudioEngine, style: 'pimson' | 'pimsom' | 'simpson' | 'fisam' | 'sifam' | string): void {
  // MXL square: the Fisam movement (the MXL theme used it before), only turned 45° on the face.
  if (style === 'mxl_square') style = 'fisam';
  if (style !== 'pimson' && style !== 'pimsom' && style !== 'simpson' && style !== 'fisam' && style !== 'sifam') return;
  engine.vuStyle = (style === 'sifam') ? 'fisam' : (style === 'simpson' || style === 'pimsom') ? 'pimson' : (style as any);
  engine.calculateCoefficients();
  const cfg = activeVuMovement(engine);
  if (engine.wasmDsp && engine.wasmDsp.ready) {
    engine.wasmDsp.setVuBallistics(cfg.f0, cfg.zeta);
  }
}

/** Sets a preset of the VU ballistics library on the active style (sourced from LikeDotAudio / APK.softapp.TEST.AUDIO.VuAnalog). Why: the VU BALLISTICS selector. */
export function setVuBallisticPreset(engine: XtmAudioEngine, presetKey: string): void {
  const preset = VU_BALLISTICS_LIBRARY[presetKey] || VU_BALLISTICS_LIBRARY.standard_vu;
  engine.vuBallisticPreset = preset.id;
  engine.vuCoeffs[engine.vuStyle] = { f0: preset.f0, zeta: preset.zeta };
  engine.calculateCoefficients();
  if (engine.wasmDsp && engine.wasmDsp.ready) {
    engine.wasmDsp.setVuBallistics(preset.f0, preset.zeta);
  }
}
