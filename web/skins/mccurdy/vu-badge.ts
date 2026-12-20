/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The vintage dial badge of McCurdy Radio Industries Limited:
 * - McCurdyRadio.com (ATS-100 cream mode): a rectangle cartouche and the wordmark (outline in one colour).
 * - McCurdyRadio.ca (studio broadcast mode): a faceted hexagonal shield badge (the crest).
 * At a small dial size (less than 160 pixels), the crest has no micro-text 'RADIO INDUSTRIES LIMITED'. Why: it stays sharp.
 * Used by: faces/mccurdy-vu.ts and the XTM's (Ward-Beck XTM console) meter shell and src/modules/insert-panel.ts.
 */

/** Gives the SVG (Scalable Vector Graphics) of the two badges; the theme CSS (Cascading Style Sheets) (mc-com-only, mc-ca-only) shows one. `isPpm`: the light colours of a PPM (Peak Programme Meter) dial. Why: one function for each McCurdy dial. */
export function renderMcCurdyVuBadge(centreHorizontal: number, centreVertical: number, ink: string, isPpm = false): string {
  const badgeWidth = 88;
  const badgeHeight = 32.3; // The 600:220 aspect ratio (2.727).
  const badgeLeft = centreHorizontal - (badgeWidth / 2);
  const badgeTop = centreVertical + 18;
  const badgeFill = 'none';
  const badgeStroke = isPpm ? '#cbd5e1' : (ink || '#1a1715');
  const badgeInk = isPpm ? '#f8fafc' : (ink || '#1a1715');

  return `
    <!-- McCurdyRadio.com ATS-100 Cream Console: Authentic Rectangle Cartouche Box & Wordmark (Monochrome) -->
    <g class="mc-only mc-com-only" transform="translate(${(centreHorizontal - 84).toFixed(1)}, ${(centreVertical + 8).toFixed(1)})">
      <rect x="0" y="0" width="168" height="56" rx="5"
            fill="none" stroke="${badgeStroke}" stroke-width="2" stroke-opacity="0.85" />
      <text x="84" y="38"
            font-family="'Arial Black', Helvetica, Arial, sans-serif"
            font-size="27" font-weight="900" letter-spacing="-0.6" text-anchor="middle"
            fill="none" stroke="${badgeStroke}" stroke-width="1.2" stroke-opacity="0.9">McCurdy</text>
    </g>

    <!-- McCurdyRadio.ca Studio Broadcast Mode: Authentic Vintage Crest Dial Badge (gemini-svg (13).svg) -->
    <g class="mc-only mc-ca-only mc-vu-brand-badge" transform="translate(${badgeLeft.toFixed(1)}, ${badgeTop.toFixed(1)})">
      <svg width="${badgeWidth}" height="${badgeHeight}" viewBox="0 0 600 220" aria-label="McCurdy Radio Industries">
        <defs>
          <path id="mc_badge_shape_${centreHorizontal}" d="
            M 294,14
            Q 300,12.5 306,14
            L 556,48
            Q 566,49.5 562,60
            L 517,156
            Q 514,162 506,163
            L 306,204
            Q 300,205.5 294,204
            L 94,163
            Q 86,162 83,156
            L 38,60
            Q 34,49.5 44,48
            Z" />
        </defs>

        <!-- Elongated Faceted Hexagon Shield Body (Transparent inside; crisp outline on dial) -->
        <use href="#mc_badge_shape_${centreHorizontal}" fill="${badgeFill}" stroke="${badgeStroke}" stroke-width="4.0" />

        <!-- Authentic Lowercase Serif 'm' with Tall Stem -->
        <path fill="${badgeInk}" d="
          M 101,46
          L 139,46
          L 139,62
          C 149,49 164,43 181,43
          C 199,43 213,50 221,63
          C 231,49 246,43 263,43
          C 289,43 306,59 306,87
          L 306,156
          L 317,156
          L 317,163
          L 271,163
          L 271,156
          L 281,156
          L 281,89
          C 281,71 271,61 255,61
          C 239,61 227,72 227,91
          L 227,156
          L 238,156
          L 238,163
          L 192,163
          L 192,156
          L 202,156
          L 202,89
          C 202,71 192,61 176,61
          C 160,61 148,72 148,91
          L 148,156
          L 159,156
          L 159,163
          L 113,163
          L 113,156
          L 123,156
          L 123,54
          L 101,54
          Z" />

        <!-- Serif 'cCURDY' Letterforms -->
        <text x="323" y="84" font-family="Georgia, 'Times New Roman', serif" font-weight="bold" font-size="33" fill="${badgeInk}">C</text>
        <text x="349" y="109" font-family="Georgia, 'Times New Roman', serif" font-weight="bold" font-size="56" letter-spacing="1.5" fill="${badgeInk}">CURDY</text>

        <!-- Horizontal Capsule / Pill Bar Underline -->
        <path fill="${badgeInk}" d="
          M 264,118
          L 523,118
          A 11,11 0 0 1 523,140
          L 264,140
          A 11,11 0 0 1 264,118
          Z" />
        <!-- On meter dial (<160px), sub-pixel micro-text 'RADIO INDUSTRIES LIMITED' is omitted per specification for pristine edge acuity -->
      </svg>
    </g>`;
}
