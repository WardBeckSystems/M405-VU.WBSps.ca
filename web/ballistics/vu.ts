/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The VU (Volume Unit) needle ballistics in JavaScript (ANSI (American National Standards Institute) C16.5-1942
 * electromechanical second-order ODE (Ordinary Differential Equation), with the bilinear
 * transform), the Pimson and Fisam movement styles, and the presets of the VU ballistics library.
 *
 * Why: the needle when the WASM (WebAssembly) is not loaded, and the settings that change the movement in the JS
 * (JavaScript) and in the WASM.
 * Used by: the XTM's (Ward-Beck XTM console) src/audio/audio-engine.ts, src/audio/engine/coefficients.ts, js-levels.ts and wasm-levels.ts.
 */

import type { XtmAudioEngine } from '../../../src/audio/audio-engine';
import type { VuMovementConfiguration, VuStateChannel } from '../../../src/audio/engine/types';
import { VU_BALLISTICS_LIBRARY } from '../ballistics-library';

/** The movement when the active style has no coefficients. Why: a fallback. */
export const DEFAULT_VU_MOVEMENT: VuMovementConfiguration = { naturalFrequency: 2.16, zeta: 0.815 };

/** The VU scale factor, calibrated to 0.000 VU at the −18 dBFS reference level. Why: the same as `VU_AVERAGE_SCALE` in assembly/constants.ts. */
export const VU_AVERAGE_SCALE = 8.8458296;

/** Gives the movement (naturalFrequency, zeta) of the active VU style. Why: the coefficients and the WASM use it. */
export function activeVuMovement(engine: XtmAudioEngine): VuMovementConfiguration {
  return engine.vuMovements[engine.vuStyle] || { naturalFrequency: DEFAULT_VU_MOVEMENT.naturalFrequency, zeta: DEFAULT_VU_MOVEMENT.zeta };
}

/** Calculates the biquad coefficients of the VU movement for the sample rate `sampleRate`, into the engine. Why: the JS needle (vuStep) uses them. */
export function computeVuCoefficients(engine: XtmAudioEngine, sampleRate: number): void {
  const samplePeriod = 1.0 / sampleRate;
  const bilinearScale = 2.0 / samplePeriod;
  const movement = activeVuMovement(engine);
  const angularFrequency = 2.0 * Math.PI * movement.naturalFrequency;
  const denominator0 = bilinearScale * bilinearScale + 2.0 * movement.zeta * angularFrequency * bilinearScale + angularFrequency * angularFrequency;

  engine.vuB0 = (angularFrequency * angularFrequency) / denominator0;
  engine.vuB1 = (2.0 * angularFrequency * angularFrequency) / denominator0;
  engine.vuB2 = engine.vuB0;
  engine.vuA1 = (2.0 * (angularFrequency * angularFrequency - bilinearScale * bilinearScale)) / denominator0;
  engine.vuA2 = (bilinearScale * bilinearScale - 2.0 * movement.zeta * angularFrequency * bilinearScale + angularFrequency * angularFrequency) / denominator0;
}

/** Moves one VU channel by one sample of rectified, calibrated input, and keeps it between the pin stops. Why: the JS needle when the WASM is not loaded. */
export function vuStep(engine: XtmAudioEngine, channel: VuStateChannel, rectifiedInput: number): void {
  const output = engine.vuB0 * rectifiedInput + engine.vuB1 * channel.input1 + engine.vuB2 * channel.input2
              - engine.vuA1 * channel.output1 - engine.vuA2 * channel.output2;
  channel.input2 = channel.input1;
  channel.input1 = rectifiedInput;
  channel.output2 = channel.output1;
  channel.output1 = output;
  channel.needlePosition = Math.max(-0.03, Math.min(1.15, output));
}

/** Gives the VU decibels of a needle position (0.708 = 0 VU), or −Infinity near zero. Why: the readings and the API
 * (Application Programming Interface) show decibels. */
export function vuDecibelsOf(needlePosition: number): number {
  return needlePosition > 0.005 ? 20 * Math.log10(needlePosition) + 3 : -Infinity;
}

/** Sets the VU movement style: 'pimson' (classic amber, 300 milliseconds) or 'fisam' (crisp, 200 milliseconds); the old names map to them. Other styles change nothing. Why: each face has its movement. */
export function setVuStyle(engine: XtmAudioEngine, style: 'pimson' | 'pimsom' | 'simpson' | 'fisam' | 'sifam' | string): void {
  // MXL (Media eXchange Layer) square: the Fisam movement (the MXL theme used it before), only turned 45° on the face.
  if (style === 'mxl_square') style = 'fisam';
  if (style !== 'pimson' && style !== 'pimsom' && style !== 'simpson' && style !== 'fisam' && style !== 'sifam') return;
  engine.vuStyle = (style === 'sifam') ? 'fisam' : (style === 'simpson' || style === 'pimsom') ? 'pimson' : (style as any);
  engine.calculateCoefficients();
  const movement = activeVuMovement(engine);
  if (engine.wasmDsp && engine.wasmDsp.ready) {
    engine.wasmDsp.setVuBallistics(movement.naturalFrequency, movement.zeta);
  }
}

/** Sets a preset of the VU ballistics library on the active style (sourced from LikeDotAudio / APK.softapp.TEST.AUDIO.VuAnalog). Why: the VU BALLISTICS selector. */
export function setVuBallisticPreset(engine: XtmAudioEngine, presetKey: string): void {
  const preset = VU_BALLISTICS_LIBRARY[presetKey] || VU_BALLISTICS_LIBRARY.standard_vu;
  engine.vuBallisticPreset = preset.id;
  engine.vuMovements[engine.vuStyle] = { naturalFrequency: preset.naturalFrequency, zeta: preset.zeta };
  engine.calculateCoefficients();
  if (engine.wasmDsp && engine.wasmDsp.ready) {
    engine.wasmDsp.setVuBallistics(preset.naturalFrequency, preset.zeta);
  }
}
