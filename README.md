# VU.WBSps.ca

The **VU** meter of the Ward-Beck XTM: ANSI C16.5 needle ballistics (300 ms to 99 %, a little overshoot) as a biquad model of the movement, both channels, from the rectified, calibrated input.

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
| `test/module-test.json` | The checks for `tools/module-test.mjs` (see [TEST.md](TEST.md)) |

The AssemblyScript in `assembly/` compiles with the rest of the meter DSP into one WebAssembly module
(`public/meter-dsp.wasm`) in [XTM.WBSps.ca](https://github.com/WardBeckSystems/XTM.WBSps.ca) (`npm run build:wasm`), where
this repo is mounted as `VU.WBSps.ca/`. One function per file. The engine's shared parts (buffers, sample rate,
calibration, `processBlock`) stay in the XTM's `assembly/core/`.

The meter housing, needle and chamber are the XTM's (`src/views/xtm/meter/`), shared by each face. Other repos import
`VU_RED` through the XTM shell `src/meters/vu-scale.ts`.

Test procedure and link check: [TEST.md](TEST.md).

## Licence

Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
