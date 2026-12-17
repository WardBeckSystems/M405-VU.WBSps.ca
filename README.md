# VU.WBSps.ca

The **VU** meter of the Ward-Beck XTM (after the Ward-Beck **M405** Extended Range VU Meter) shows the average level. It holds the ANSI C16.5 needle ballistics (300 ms to 99 %, a little overshoot) as a biquad model of the movement, both channels, from the rectified, calibrated input.

## How to use

The steps are in [module.json](module.json). The VU has no module of its own: it is the lit
meters at the top of the XTM, and the needle of many modules. 0 VU is −18 dBFS. The movement, the light and the
needle are in SETTINGS → METERS → VU. Each look starts with its own face; Ward-Beck.ca has the M405.

## API

The VU uses no Tap API. The XTM's audio engine and meter shell import it (see the Files table).

## Files

| File | Job |
|---|---|
| `assembly/constants.ts` | The VU calibration (`VU_K_AVG`), the default movement and the pin stops |
| `assembly/state.ts` | The biquad coefficients and the state of each channel |
| `assembly/setVuBallistics.ts` | Calculates the biquad coefficients from f0 and zeta |
| `assembly/processVuSample.ts` | One sample of the needle for the two channels |
| `web/ballistics/vu.ts` | The JavaScript needle (when the WASM is not loaded), the movement styles and the presets |
| `web/ballistics-library.ts` | The movements: ANSI, console, fast, slow, … |
| `web/faces/index.ts` | The list of the faces: meterStyle → face style |
| `web/faces/vu-scale.ts` | The VU scale that the faces share, and `VU_RED` |
| `web/faces/fisam.ts` | The Fisam (Sifam) face |
| `web/faces/pimson.ts` | The Pimson face (also Simpson, Pimsom) |
| `web/faces/standard-vu.ts` | The standard VU face |
| `web/faces/mccurdy-vu.ts` | The McCurdy face, with its own scale |
| `web/faces/wbs-m405.ts` | The Ward-Beck M405 face, with its own scale |
| `web/skins/mccurdy/vu-badge.ts` | The McCurdy badges |
| `web/skins/mccurdy/vu-face-gradient.ts` | The McCurdy cream face gradient |
| `web/settings/meter-style.ts` | The face of each theme, and the METER STYLE and VU BALLISTICS selectors |
| `module.json` | The card of the meter: its model number, its archive module, its core code and its guide |
| `test/module-test.json` | The checks for `tools/module-test.mjs` (see [TEST.md](TEST.md)) |

The AssemblyScript in `assembly/` compiles with the rest of the meter DSP into one WebAssembly module
(`public/meter-dsp.wasm`) in [XTM.WBSps.ca](https://github.com/WardBeckSystems/XTM.WBSps.ca) (`npm run build:wasm`), where
this repo is mounted as `VU.WBSps.ca/`. One function per file. The engine's shared parts (buffers, sample rate,
calibration, `processBlock`) stay in the XTM's `assembly/core/`.

## Build with it

The needle after 0.3 s of a steady signal, 99 % of its end value:

```ts
import { computeVuCoefficients, vuStep } from './VU.WBSps.ca/web/ballistics/vu';

const fs = 48000;
const engine: any = { vuStyle: 'pimson', vuCoeffs: { pimson: { f0: 2.16, zeta: 0.815 } } };
computeVuCoefficients(engine, fs);
const st: any = { x1: 0, x2: 0, y1: 0, y2: 0, p: 0 };
for (let i = 0; i < 0.3 * fs; i++) vuStep(engine, st, 1);
console.log(st.p.toFixed(2)); // 0.99
```

Build it with any TypeScript bundler, in the folder that holds this repo and the XTM's `src/`.

## Reuse it

- **The ballistics:** `web/ballistics/` (JavaScript) or `assembly/` (AssemblyScript, one function per file).
- **A face:** each file in `web/faces/` draws one scale as SVG about a pivot; it needs the XTM's `src/views/xtm/`.

The meter housing, needle and chamber are the XTM's (`src/views/xtm/meter/`), shared by each face. Other repos import
`VU_RED` through the XTM shell `src/meters/vu-scale.ts`.

Test procedure and link check: [TEST.md](TEST.md).

## Licence

Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
