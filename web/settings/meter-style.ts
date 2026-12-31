/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The meter style (the VU (Volume Unit) face) of each theme, and the METER STYLE and VU BALLISTICS selectors.
 *
 * Why: each theme has its own face, and the operator can choose one face for every theme. Until the operator chooses a
 * face (METER MOVEMENT in Settings, or the logo on a dial), the theme picks it. After that the chosen face shows in every
 * theme, so a footer logo never changes the scale that the operator reads (XTM (Ward-Beck XTM console) #334). THEME OWN in
 * the selector takes the choice back.
 * Used by: the XTM's src/app.ts (initialiseMeterStyle, applyModeMeter) and src/app/model-bindings.ts (chooseMeter, meterChoiceValue).
 */

import { type AppContext, saveApplicationConfiguration } from '../../../src/app/app-context';
import type { DrawerControls } from '../../../src/app/dom-refs';

/** Reads localStorage, or null when storage is blocked. */
const readStorage = (key: string): string | null => { try { return localStorage.getItem(key); } catch { return null; } };
/** Writes localStorage, and does nothing when storage is blocked. */
const writeStorage = (key: string, value: string) => { try { localStorage.setItem(key, value); } catch { /* storage blocked */ } };

/** The localStorage key of the face that the operator chose for every theme. */
const CHOSEN_KEY = 'xtm.meter.chosen';
/** The value of the selector while the operator chose no face: the theme picks it. */
export const THEME_OWN = 'theme';
/** Gives a stored face by its name of today. Why: three names were written with another spelling. */
const namedToday = (stored: string): string => ((stored === 'sifam') ? 'fisam' : (stored === 'simpson' || stored === 'pimsom') ? 'pimson' : stored);

/** Gives the face that the operator chose for every theme, or null: the theme picks it. */
export function chosenMeter(): string | null {
  const stored = readStorage(CHOSEN_KEY);
  return stored ? namedToday(stored) : null;
}

/** Keeps the face that the operator chose for every theme. `null`: the theme picks it again. */
export function chooseMeter(style: string | null): void {
  if (style) { writeStorage(CHOSEN_KEY, style); return; }
  try { localStorage.removeItem(CHOSEN_KEY); } catch { /* storage blocked */ }
}

/** Gives the value that the selector shows: the face that the operator chose (also under the MXL housing), or THEME OWN. */
export const meterChoiceValue = (): string => chosenMeter() ?? THEME_OWN;

/** Gives the localStorage key of the meter style that an earlier build kept for the current theme. Why: until the operator chooses, that face still shows. */
export function getMeterKey(): string {
  if (document.body.classList.contains('theme-mccurdy-dark')) return 'xtm.meter.v2.mccurdyDark';
  if (document.body.classList.contains('theme-mccurdy')) return 'xtm.meter.v2.mccurdyLight';
  if (document.body.classList.contains('theme-wbs-ca')) return 'xtm.meter.v2.wbsca';
  if (document.body.classList.contains('theme-wbs-uk')) return 'xtm.meter.v2.wbsuk';
  if (document.body.classList.contains('theme-leitch')) return 'xtm.meter.v2.leitch';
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

/**
 * Gives the meter style to show: MXL (Media eXchange Layer) its square meters, else the face that the operator chose for
 * every theme, else the face of the current theme (the one an earlier build kept for it, or its default).
 */
export function getMeterForMode(): string {
  // MXL: always its square meters, whatever the user selected before (user, 2026-12-04: "all the MXL meters should be square").
  if (document.body.classList.contains('theme-mxl')) return 'mxl_square';
  const stored = readStorage(getMeterKey());
  return chosenMeter() ?? (stored ? namedToday(stored) : getDefaultMeterForMode());
}

/** Sets the meter style to show (getMeterForMode) and the selector. Why: a theme change shows the theme's face, unless the operator chose one. */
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
    selectMeterStyle.value = meterChoiceValue();
    selectMeterStyle.disabled = mxl;
    selectMeterStyle.title = mxl ? 'MXL: the square MXL meters' : '';
  }
}

/** Connects the theme changes and the two selectors. Why: app.ts calls it once at start. */
export function initialiseMeterStyle(appContext: AppContext, drawerControls: DrawerControls): void {
  const { model, audio, view } = appContext;
  const { selectMeterStyle } = drawerControls;

  const onModeChange = () => applyModeMeter(appContext, selectMeterStyle);
  onModeChange();
  (window as any).applyModeMeter = onModeChange;
  new MutationObserver(onModeChange).observe(document.body, { attributes: true, attributeFilter: ['class'] });

  if (selectMeterStyle) {
    selectMeterStyle.value = meterChoiceValue();
    selectMeterStyle.addEventListener('change', (changeEvent: any) => {
      // THEME OWN takes the choice back; any face is the choice for every theme
      chooseMeter(changeEvent.target.value === THEME_OWN ? null : changeEvent.target.value);
      model.meterStyle = getMeterForMode() as any;
      audio.setVuStyle(model.meterStyle);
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
