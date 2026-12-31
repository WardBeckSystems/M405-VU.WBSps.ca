# Test: VU

The VU needle ballistics (ANSI C16.5) and the VU faces.

## Automated test

From a clone of this repository alone: `node test/run.mjs` (it fetches the shell that
[module-interface.json](module-interface.json) names and writes `test/results/`; the guide is "Test a module" in the XTM's
[docs/SDK.md](https://github.com/WardBeckSystems/XTM.WBSps.ca/blob/main/docs/SDK.md#test-a-module)).

Run this command in the XTM ([XTM.WBSps.ca](https://github.com/WardBeckSystems/XTM.WBSps.ca), where this repo is a
submodule):

```sh
node tools/module-test.mjs VU.WBSps.ca
```

The command uses [test/module-test.json](test/module-test.json). It checks these items:

| Check | What it checks |
|---|---|
| Links | Each link in the Markdown and HTML of this repo goes to a file that git tracks, and each `#anchor` to a heading |
| The XTM, headless, on ANALYZERS → LOUDNESS | `#visualizerStage .xtm-meter-group` (2), `#visualizerStage .xt-face` (2), `#visualizerStage .xt-scale` (2). No part goes out of its module. No script error |

Exit 0: each part passed or was skipped. A failure shows the reason below the summary table. The screenshot is in the
scratch folder.

`npx tsc --noEmit -p .` in the XTM checks the types. `npm run build:wasm` in the XTM compiles `assembly/`.

## Test by hand

Start the Audio Tap (`http://localhost:8467`) and open the XTM.

1. Play 1 kHz at −18 dBFS (TONES → REF TONES). Make sure that the VUs read 0 VU.
2. Switch the tone on and off. Make sure that the needle gets to 99 % in 300 ms with a small overshoot.
3. In the settings, change the meter style (standard, Sifam, Pimson, McCurdy, M405) and the VU ballistics. Make sure
   that the face and the movement change.
4. With METER MOVEMENT at THEME OWN, change the theme. Make sure that the default face of each theme shows.
5. Select a face at METER MOVEMENT (not THEME OWN). Push each footer logo. Make sure that the look changes and the
   face stays, in every theme (XTM#334). MXL shows its square housing, and your face comes back in the next theme.
   Select THEME OWN again, and make sure that each theme shows its own face.

Last test by hand: no record.

## Links

[.github/workflows/links.yml](.github/workflows/links.yml) checks each Markdown link on each push, on each pull request
and each week (two at a time; a 429 counts as a pass). To check the links to other sites, add `--external` to the
command above.
