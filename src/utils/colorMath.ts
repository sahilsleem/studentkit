/**
 * Pure TypeScript color conversions, WCAG contrast, shades, and palette harmonies.
 */

export interface RGB {
  r: number;
  g: number;
  b: number;
}

export interface HSL {
  h: number;
  s: number;
  l: number;
}

export function normalizeHex(hex: string): string {
  let clean = hex.trim().replace(/^#/, '');
  if (/^[0-9a-f]{3}$/i.test(clean)) {
    clean = clean
      .split('')
      .map((c) => c + c)
      .join('');
  }
  if (!/^[0-9a-f]{6}$/i.test(clean)) return '#a9692e';
  return `#${clean.toLowerCase()}`;
}

export function hexToRgb(hex: string): RGB {
  const n = normalizeHex(hex).slice(1);
  return {
    r: parseInt(n.slice(0, 2), 16),
    g: parseInt(n.slice(2, 4), 16),
    b: parseInt(n.slice(4, 6), 16)
  };
}

export function rgbToHex({ r, g, b }: RGB): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
  );
}

export function rgbToHsl({ r, g, b }: RGB): HSL {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  let h = 0;
  const l = (max + min) / 2;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));

  if (d !== 0) {
    if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) * 60;
    else if (max === gn) h = ((bn - rn) / d + 2) * 60;
    else h = ((rn - gn) / d + 4) * 60;
  }

  return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
}

export function hslToRgb({ h, s, l }: HSL): RGB {
  const hn = (((h % 360) + 360) % 360) / 360;
  const sn = Math.max(0, Math.min(100, s)) / 100;
  const ln = Math.max(0, Math.min(100, l)) / 100;
  if (sn === 0) {
    const v = Math.round(ln * 255);
    return { r: v, g: v, b: v };
  }
  const q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
  const p = 2 * ln - q;
  const hue2rgb = (t: number) => {
    let tn = t;
    if (tn < 0) tn += 1;
    if (tn > 1) tn -= 1;
    if (tn < 1 / 6) return p + (q - p) * 6 * tn;
    if (tn < 1 / 2) return q;
    if (tn < 2 / 3) return p + (q - p) * (2 / 3 - tn) * 6;
    return p;
  };
  return {
    r: Math.round(hue2rgb(hn + 1 / 3) * 255),
    g: Math.round(hue2rgb(hn) * 255),
    b: Math.round(hue2rgb(hn - 1 / 3) * 255)
  };
}

export function hslToHex(hsl: HSL): string {
  return rgbToHex(hslToRgb(hsl));
}

export function relativeLuminance(rgb: RGB): number {
  const chan = [rgb.r, rgb.g, rgb.b].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * chan[0] + 0.7152 * chan[1] + 0.0722 * chan[2];
}

export function contrastRatio(hexA: string, hexB: string): number {
  const l1 = relativeLuminance(hexToRgb(hexA));
  const l2 = relativeLuminance(hexToRgb(hexB));
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

export function generateColorScale(hex: string): { stop: number; hex: string }[] {
  const { h, s } = rgbToHsl(hexToRgb(hex));
  const stops = [
    { stop: 50, l: 97 },
    { stop: 100, l: 93 },
    { stop: 200, l: 86 },
    { stop: 300, l: 75 },
    { stop: 400, l: 63 },
    { stop: 500, l: 50 },
    { stop: 600, l: 41 },
    { stop: 700, l: 33 },
    { stop: 800, l: 25 },
    { stop: 900, l: 18 },
    { stop: 950, l: 11 }
  ];
  return stops.map(({ stop, l }) => ({
    stop,
    hex: hslToHex({ h, s: stop <= 100 ? Math.max(20, Math.round(s * 0.85)) : s, l })
  }));
}

export function getColorHarmonies(hex: string): { name: string; colors: string[] }[] {
  const base = normalizeHex(hex);
  const { h, s, l } = rgbToHsl(hexToRgb(base));
  const shift = (deg: number, lAdj = l) => hslToHex({ h: h + deg, s, l: Math.max(12, Math.min(90, lAdj)) });
  return [
    { name: 'Complementary', colors: [base, shift(180)] },
    { name: 'Analogous', colors: [shift(-30), base, shift(30)] },
    { name: 'Triadic', colors: [base, shift(120), shift(240)] },
    { name: 'Split-Complementary', colors: [base, shift(150), shift(210)] },
    { name: 'Tetradic', colors: [base, shift(90), shift(180), shift(270)] },
    { name: 'Monochromatic', colors: [shift(0, l + 24), shift(0, l + 12), base, shift(0, l - 12), shift(0, l - 24)] }
  ];
}

export function adjustHexBrightness(hex: string, deltaPct: number): string {
  const { r, g, b } = hexToRgb(hex);
  const f = deltaPct / 100;
  const shift = (c: number) => (f >= 0 ? c + (255 - c) * f : c * (1 + f));
  return rgbToHex({ r: shift(r), g: shift(g), b: shift(b) });
}
