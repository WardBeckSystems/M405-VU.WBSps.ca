/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The meter style (the VU (Volume Unit) face) of each theme, and the METER STYLE and VU BALLISTICS selectors.
 *
 * Why: each theme has its default face and remembers its own choice. Used by: the XTM's (Ward-Beck XTM console) src/app.ts (initialiseMeterStyle,
 * applyModeMeter) and src/app/model-bindings.ts (getMeterKey).
 */

import { type AppContext, saveApplicationConfiguration } from '../../../src/app/app-context';
import type { DrawerControls } from '../../../src/app/dom-refs';

/** Reads localStorage, or null when storage is blocked. */
const readStorage = (key: string): string | null => { try { return localStorage.getItem(key); } catch { return null; } };
/** Writes localStorage, and does nothing when storage is blocked. */
const writeStorage = (key: string, value: string) => { try { localStorage.setItem(key, value); } catch { /* storage blocked */ } };

/** Gives the localStorage key of the meter style of the current theme. Why: each theme remembers its own face. */
export function getMeterKey(): string {
  if (document.body.classList.contains('theme-mccurdy-dark')) return 'xtm.meter.v2.mccurdyDark';
  if (document.body.classList.contains('theme-mccurdy')) return 'xtm.meter.v2.mccurdyLight';
  if (document.body.classList.contains('theme-wbs-ca')) return 'xtm.meter.v2.wbsca';
  if (document.body.classList.contains('theme-wbs-uk')) return 'xtm.meter.v2.wbsuk';
  if (document.body.classList.contains('theme-leitch')) return 'xtm.meter.v2.leitch';
  if (document.body.classList.contains('theme-norcy')) return 'xtm.meter.v2.norcy';
  if (document.body.classList.contains('theme-mxl')) return 'xtm.meter.v2.mxl';
  if (document.body.classList.contains('theme-apk')) return 'xtm.meter.v2.apk';
  return 'xtm.meter.v2.wbsdark';
}

/** Gives the default meter style of the current theme. */
export function getDefaultMeterForMode(): string {
  if (document.body.classList.contains('theme-mccurdy-dark')) return 'mccurdy_vu'; // McCurdy.ca: the McCurdy broadcast console VU meter.
  if (document.body.classList.contains('theme-mccurdy')) return 'fisam';       // McCurdy.com: the Sifam with minimal lighting.
  if (document.body.classList.contains('theme-wbs-ca') || document.body.classList.contains('theme-wbs-uk')) return 'wbs_m405';     // Ward-Beck.ca: the Ward-Beck M405 extended range VU.
  if (document.body.classList.contains('theme-mxl')) return 'mxl_square';      // MediaExchangeLayer.com: the square MXL (Media eXchange Layer) blue panel meters, pivot in the corner.
  return 'fisam';                                                              // Ward-Beck.com: the Sifam.
}

/** Gives the meter style of the current theme: MXL (Media eXchange Layer) its square meters, else the stored choice, else the theme's default. */
export function getMeterForMode(): string {
  // MXL: always its square meters, whatever the user selected before (user, 2026-12-04: "all the MXL meters should be square").
  if (document.body.classList.contains('theme-mxl')) return 'mxl_square';
  const stored = readStorage(getMeterKey());
  return (stored === 'sifam') ? 'fisam' : (stored === 'simpson' || stored === 'pimsom') ? 'pimson' : (stored || getDefaultMeterForMode());
}

/** Sets the meter style of the current theme (stored or default) and the selector. Why: a theme change must show the theme's face. */
export function applyModeMeter(appContext: AppContext, selectMeterStyle?: HTMLSelectElement | null): void {
  const { model, audio, view } = appContext;
  const mxl = document.body.classList.contains('theme-mxl');
  const meter = getMeterForMode();
  if (meter !== model.meterStyle) {
    model.meterStyle = meter as any;
    audio.setVuStyle(meter);
    view.isBuilt = false;
    model.notify();
  }
  if (selectMeterStyle) {
    selectMeterStyle.value = model.meterStyle;
    selectMeterStyle.disabled = mxl;
    selectMeterStyle.title = mxl ? 'MXL: the square MXL meters' : '';
  }
}

/** Connects the theme changes, the logo push reset and the two selectors. Why: app.ts calls it once at start. */
export function initialiseMeterStyle(appContext: AppContext, drawerControls: DrawerControls): void {
  const { model, audio, view } = appContext;
  const { selectMeterStyle } = drawerControls;

  const onModeChange = () => applyModeMeter(appContext, selectMeterStyle);
  onModeChange();
  (window as any).applyModeMeter = onModeChange;
  // A logo push: the theme as it starts, in full (user, 2026-12-06: "pushing MXL once does not make them square VU …
  // each logo push shall yield a full reset … starting theme"). It removes the stored meter (MXL: also its housing,
  // sweep and COS φ range), and draws the meters again.
  (window as any).resetModeMeter = () => {
    try {
      localStorage.removeItem(getMeterKey());
      if (document.body.classList.contains('theme-mxl')) ['xtm.mxl.meter.v2', 'xtm.mxl.sweep.v1', 'xtm.mxl.cos.v1'].forEach((storageKey) => localStorage.removeItem(storageKey));
    } catch { /* storage blocked */ }
    model.meterStyle = '' as any; // Then the theme's meter is drawn again, also when the style is the same.
    onModeChange();
  };
  new MutationObserver(onModeChange).observe(document.body, { attributes: true, attributeFilter: ['class'] });

  if (selectMeterStyle) {
    selectMeterStyle.value = model.meterStyle;
    selectMeterStyle.addEventListener('change', (changeEvent: any) => {
      model.meterStyle = changeEvent.target.value;
      audio.setVuStyle(changeEvent.target.value);
      writeStorage(getMeterKey(), model.meterStyle);
      model.saveEEPROM();
      view.isBuilt = false;
      model.notify();
    });
  }

  const selectVuBallistics = document.getElementById('selectVuBallistics') as HTMLSelectElement | null;
  if (selectVuBallistics) {
    selectVuBallistics.value = audio.vuBallisticPreset || 'standard_vu';
    selectVuBallistics.addEventListener('change', (changeEvent: any) => {
      audio.setVuBallisticPreset(changeEvent.target.value);
      saveApplicationConfiguration(appContext);
    });
  }
}
