/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The cream VU (Volume Unit) face gradient of the McCurdy ATS-100.
 *
 * Why: the McCurdy faces fill with it. Used by: the XTM's (Ward-Beck XTM console) src/views/xtm/shell/defs.ts (it puts it in the shell `<defs>`).
 */
/** The SVG (Scalable Vector Graphics) linearGradient 'mc_vuface'. */
export const MC_VUFACE_GRADIENT = `<linearGradient id="mc_vuface" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#dfc784"/><stop offset="25%" stop-color="#eedba1"/>
          <stop offset="85%" stop-color="#ebd699"/><stop offset="100%" stop-color="#d5bd7b"/>
        </linearGradient>`;
