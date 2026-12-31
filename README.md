# M405-VU.WBSps.ca

<!-- made:top -->
| Module | What it does | Live module | Archive document | Core code |
|---|---|---|---|---|
| **M405 Extended Range VU Meter** | AVERAGE LEVEL OF LEFT AND RIGHT | [#loudness](https://xtm.wbsps.ca/#loudness) | [M405](https://github.com/WardBeckSystems/MODULES.METER.M405-Extended-Range-VU-Meter) | [assembly](https://github.com/WardBeckSystems/M405-VU.WBSps.ca/tree/main/assembly) |
<!-- /made:top -->

The **VU** meter of the Ward-Beck XTM (after the Ward-Beck **M405** Extended Range VU Meter) shows the average level. It holds the ANSI C16.5 needle ballistics (300 ms to 99 %, a little overshoot) as a biquad model of the movement, both channels, from the rectified, calibrated input.

## Front

<!-- made:front -->
<img src="docs/front.png" alt="The front of the M405 Extended Range VU Meter" width="560">
<!-- /made:front -->

## In its bucket

<!-- made:bucket -->
<img src="docs/bucket.png" alt="The meters of the XTM, above its buckets" width="100%">
<!-- /made:bucket -->

## Its board

<!-- made:board -->
Hold the case under the needle for 0.6 s: the board opens.

<img src="docs/pcb.png" alt="The board: IN, GUIDE, CIRCUIT, SETTINGS, OUT" width="100%">
<!-- /made:board -->

## How to use

<!-- made:use -->
Open the XTM at [#loudness](https://xtm.wbsps.ca/#loudness).

1. HOLD input key 4 to open the list.
2. PICK the first POD-33 in the list.
3. TURN LEVEL on that POD-33 to −18.
4. WATCH both VU needles stop at 0.
<!-- /made:use -->

The steps are in [module.json](module.json). The VU has no module of its own: it is the lit
meters at the top of the XTM, and the needle of many modules. 0 VU is −18 dBFS. The movement, the light and the
needle are in SETTINGS → METERS → VU. Each look starts with its own face; Ward-Beck.ca has the M405.

## Ins and outs

<!-- made:io -->
In: audio; out: nothing.

It runs in the page of the XTM: no engine in the Audio Tap, so no MXL flow of its own.
<!-- /made:io -->

## API

The VU uses no Tap API. The XTM's audio engine and meter shell import it (see the Files table).

## Hooks and handles

<!-- made:hooks -->
### Face

<details>
<summary>34 exports</summary>

| Export | File | What it is |
|---|---|---|
| `const DEFAULT_VU_MOVEMENT` | [web/ballistics/vu.ts](web/ballistics/vu.ts) | The movement when the active style has no coefficients. |
| `const VU_AVERAGE_SCALE` | [web/ballistics/vu.ts](web/ballistics/vu.ts) | The VU scale factor, calibrated to 0.000 VU at the −18 dBFS reference level. |
| `activeVuMovement(engine)` | [web/ballistics/vu.ts](web/ballistics/vu.ts) | Gives the movement (naturalFrequency, zeta) of the active VU style. |
| `computeVuCoefficients(engine, sampleRate)` | [web/ballistics/vu.ts](web/ballistics/vu.ts) | Calculates the biquad coefficients of the VU movement for the sample rate `sampleRate`, into the engine. |
| `vuStep(engine, channel, rectifiedInput)` | [web/ballistics/vu.ts](web/ballistics/vu.ts) | Moves one VU channel by one sample of rectified, calibrated input, and keeps it between the pin stops. |
| `vuDecibelsOf(needlePosition)` | [web/ballistics/vu.ts](web/ballistics/vu.ts) | Gives the VU decibels of a needle position (0.708 = 0 VU), or −Infinity near zero. |
| `setVuStyle(engine, style)` | [web/ballistics/vu.ts](web/ballistics/vu.ts) | Sets the VU movement style: 'pimson' (classic amber, 300 milliseconds) or 'fisam' (crisp, 200 milliseconds); the old names map to them. |
| `setVuBallisticPreset(engine, presetKey)` | [web/ballistics/vu.ts](web/ballistics/vu.ts) | Sets a preset of the VU ballistics library on the active style (sourced from LikeDotAudio / APK.softapp.TEST.AUDIO.VuAnalog). |
| `const VU_BALLISTICS_LIBRARY` | [web/ballistics-library.ts](web/ballistics-library.ts) | The movements by key. |
| `const FISAM_STYLE` | [web/faces/fisam.ts](web/faces/fisam.ts) | The Fisam face style. |
| `const SIFAM_STYLE` | [web/faces/fisam.ts](web/faces/fisam.ts) | The old name of the Fisam face style. |
| `vuFaceStyle(meterStyle)` | [web/faces/index.ts](web/faces/index.ts) | Gives the face style of a meterStyle. |
| `renderMcCurdyScale(faceContext)` | [web/faces/mccurdy-vu.ts](web/faces/mccurdy-vu.ts) | Gives the SVG of the McCurdy scale. |
| `mccurdyVuNeedle(pivotHorizontal, pivotVertical, radius)` | [web/faces/mccurdy-vu.ts](web/faces/mccurdy-vu.ts) | Gives the McCurdy VU needle: a tapered shaft with a teardrop tip and a large pivot hub. |
| `renderMcCurdyFaceLogo(centreHorizontal, centreVertical, ink)` | [web/faces/mccurdy-vu.ts](web/faces/mccurdy-vu.ts) | Gives the SVG of the McCurdy badge on a VU face. |
| `const MCCURDY_VU_STYLE` | [web/faces/mccurdy-vu.ts](web/faces/mccurdy-vu.ts) | The McCurdy face style, with its own scale and the Pimson PPM (Peak Programme Meter) needle. |
| `const PIMSON_STYLE` | [web/faces/pimson.ts](web/faces/pimson.ts) | The Pimson face style. |
| `const SIMPSON_STYLE` | [web/faces/pimson.ts](web/faces/pimson.ts) | An old name of the Pimson face style. |
| `const PIMSOM_STYLE` | [web/faces/pimson.ts](web/faces/pimson.ts) | An old name of the Pimson face style. |
| `const STANDARD_VU_STYLE` | [web/faces/standard-vu.ts](web/faces/standard-vu.ts) | The face style of the standard VU (the Pimson parts). |
| `const VU_RED` | [web/faces/vu-scale.ts](web/faces/vu-scale.ts) | The red of the VU scale. |
| `renderVuScale(faceContext)` | [web/faces/vu-scale.ts](web/faces/vu-scale.ts) | Gives the SVG (Scalable Vector Graphics) of the VU scale for a face. |
| `renderWbsM405Scale(faceContext)` | [web/faces/wbs-m405.ts](web/faces/wbs-m405.ts) | Gives the SVG of the M405 scale. |
| `renderWbsM405FaceLogo(centreHorizontal, centreVertical, ink)` | [web/faces/wbs-m405.ts](web/faces/wbs-m405.ts) | Gives the SVG of the small WBS cartouche logo on the meter face. |
| `wbsOrangeVuNeedle(pivotHorizontal, pivotVertical, radius)` | [web/faces/wbs-m405.ts](web/faces/wbs-m405.ts) | Gives the orange VU needle (R244 G144 B44). |
| `wbsOrangePpmNeedle(pivotHorizontal, pivotVertical, radius)` | [web/faces/wbs-m405.ts](web/faces/wbs-m405.ts) | Gives the orange PPM (Peak Programme Meter) needle (R244 G144 B44). |
| `const WBS_M405_STYLE` | [web/faces/wbs-m405.ts](web/faces/wbs-m405.ts) | The M405 face style, with its own scale. |
| `getMeterKey()` | [web/settings/meter-style.ts](web/settings/meter-style.ts) | Gives the localStorage key of the meter style of the current theme. |
| `getDefaultMeterForMode()` | [web/settings/meter-style.ts](web/settings/meter-style.ts) | Gives the default meter style of the current theme. |
| `getMeterForMode()` | [web/settings/meter-style.ts](web/settings/meter-style.ts) | Gives the meter style of the current theme: MXL (Media eXchange Layer) its square meters, else the stored choice, else the theme's default. |
| `applyModeMeter(appContext, selectMeterStyle?)` | [web/settings/meter-style.ts](web/settings/meter-style.ts) | Sets the meter style of the current theme (stored or default) and the selector. |
| `initialiseMeterStyle(appContext, drawerControls)` | [web/settings/meter-style.ts](web/settings/meter-style.ts) | Connects the theme changes, the logo push reset and the two selectors. |
| `renderMcCurdyVuBadge(centreHorizontal, centreVertical, ink, isPpm)` | [web/skins/mccurdy/vu-badge.ts](web/skins/mccurdy/vu-badge.ts) | Gives the SVG (Scalable Vector Graphics) of the two badges; the theme CSS (Cascading Style Sheets) (mc-com-only, mc-ca-only) shows one. |
| `const MC_VUFACE_GRADIENT` | [web/skins/mccurdy/vu-face-gradient.ts](web/skins/mccurdy/vu-face-gradient.ts) | The SVG (Scalable Vector Graphics) linearGradient 'mc_vuface'. |

</details>
<!-- /made:hooks -->

## Build with it

<!-- made:build -->
The example [docs/example.ts](docs/example.ts):

```ts
// The needle after 0.3 seconds of a steady signal, 99 % of its end value
import { computeVuCoefficients, vuStep } from '../web/ballistics/vu';

const sampleRate = 48000;
const engine: any = { vuStyle: 'pimson', vuMovements: { pimson: { naturalFrequency: 2.16, zeta: 0.815 } } };
computeVuCoefficients(engine, sampleRate);
const channel: any = { x1: 0, x2: 0, y1: 0, y2: 0, p: 0 };
for (let sampleIndex = 0; sampleIndex < 0.3 * sampleRate; sampleIndex++) vuStep(engine, channel, 1);
console.log(channel.p.toFixed(2)); // 0.99
```

Build and test:

```sh
# the face, in the XTM
git clone --recurse-submodules https://github.com/WardBeckSystems/XTM.WBSps.ca && cd XTM.WBSps.ca
npm install && npx vite
```
<!-- /made:build -->

Build it with any TypeScript bundler, in the folder that holds this repo and the XTM's `src/`.

## Reuse it

<!-- made:reuse -->
- **As a face**: the XTM mounts this repo as `VU.WBSps.ca/`. The face imports the parts that it shares (the module shell, the dot screens) from the `src/` of the XTM, so it runs inside the XTM or a page with that folder. The XTM uses it so (`src/app.ts`):

  ```ts
  import { initialiseMeterStyle, applyModeMeter, getMeterForMode } from '../VU.WBSps.ca/web/settings/meter-style';
  ```
- **Licence**: Apache 2.0 ([LICENSE](LICENSE), [NOTICE](NOTICE)). Keep the notices. Ward-Beck Systems is a trademark; the licence does not cover the name.
<!-- /made:reuse -->

- **The ballistics:** `web/ballistics/` (JavaScript) or `assembly/` (AssemblyScript, one function per file).
- **A face:** each file in `web/faces/` draws one scale as SVG about a pivot; it needs the XTM's `src/views/xtm/`.

The meter housing, needle and chamber are the XTM's (`src/views/xtm/meter/`), shared by each face. Other repos import
`VU_RED` through the XTM shell `src/meters/vu-scale.ts`.

## Test

<!-- made:test -->
The tests and the procedure by hand: [TEST.md](TEST.md). From the XTM's folder:

```sh
node tools/module-test.mjs VU.WBSps.ca
```
<!-- /made:test -->

## Files

| File | Job |
|---|---|
| `assembly/constants.ts` | The VU calibration (`VU_AVERAGE_SCALE`), the default movement and the pin stops |
| `assembly/state.ts` | The biquad coefficients and the state of each channel |
| `assembly/setVuBallistics.ts` | Calculates the biquad coefficients from naturalFrequency and zeta |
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

## MIDI 2.0

The draft profile is [midi/README.md](midi/README.md) and [midi/profile.json](midi/profile.json) (generated). This
module has no Tap plugin, thus it is not a MIDI (Musical Instrument Digital Interface) 2.0 device yet.

## Install and deploy

This repository does not install alone. In the XTM, `npm run build` compiles `assembly/` into the WebAssembly module
and bundles the faces into `dist/`. The XTM maintainer publishes the XTM with `python3 deploy.py`. The meter needs no
Audio Tap.

## Licence

Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
