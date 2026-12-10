/**
 * Shared pure-TypeScript client-side pixel processing, convolution kernels,
 * palette extraction, ICO binary packaging, chroma-keying, and sample image generators.
 */

export function createDemoPhotoCanvas(
  w = 640,
  h = 420,
  variant: 'scenic' | 'greenscreen' | 'whitebg' | 'signature' = 'scenic'
): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;

  if (variant === 'greenscreen') {
    ctx.fillStyle = '#00B140';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1E1710';
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, Math.min(w, h) * 0.28, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#B45309';
    ctx.fillRect(w / 2 - 48, h / 2 - 48, 96, 96);
    ctx.fillStyle = '#FFFDF9';
    ctx.font = 'bold 26px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SUBJECT', w / 2, h / 2 + 8);
    return c;
  }

  if (variant === 'whitebg') {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#B45309';
    ctx.beginPath();
    ctx.roundRect(w / 2 - 90, h / 2 - 90, 180, 180, 32);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 54px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SK', w / 2, h / 2 + 18);
    return c;
  }

  if (variant === 'signature') {
    ctx.fillStyle = '#F7F4ED';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#1D3557';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(w * 0.16, h * 0.65);
    ctx.bezierCurveTo(w * 0.26, h * 0.2, w * 0.34, h * 0.78, w * 0.45, h * 0.45);
    ctx.bezierCurveTo(w * 0.55, h * 0.25, w * 0.6, h * 0.72, w * 0.72, h * 0.48);
    ctx.quadraticCurveTo(w * 0.78, h * 0.62, w * 0.86, h * 0.52);
    ctx.stroke();
    return c;
  }

  // Warm sunset scenic composition with crisp edges for sketch/edge/filter tests
  const sky = ctx.createLinearGradient(0, 0, w, h * 0.72);
  sky.addColorStop(0, '#F59E0B');
  sky.addColorStop(0.55, '#B45309');
  sky.addColorStop(1, '#3B2314');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Sun disk
  ctx.fillStyle = '#FEF3C7';
  ctx.beginPath();
  ctx.arc(w * 0.72, h * 0.3, Math.min(w, h) * 0.14, 0, Math.PI * 2);
  ctx.fill();

  // Back ridge
  ctx.fillStyle = '#452715';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.66);
  ctx.lineTo(w * 0.24, h * 0.44);
  ctx.lineTo(w * 0.52, h * 0.6);
  ctx.lineTo(w * 0.78, h * 0.4);
  ctx.lineTo(w, h * 0.62);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Foreground ridge
  ctx.fillStyle = '#1E1710';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.78);
  ctx.lineTo(w * 0.36, h * 0.58);
  ctx.lineTo(w * 0.68, h * 0.76);
  ctx.lineTo(w, h * 0.68);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  return c;
}

export async function createDemoPhotoFile(
  filename = 'sample-photo.png',
  mime = 'image/png',
  variant: 'scenic' | 'greenscreen' | 'whitebg' | 'signature' = 'scenic'
): Promise<File> {
  const c = createDemoPhotoCanvas(640, 420, variant);
  const blob = await canvasToBlob(c, mime, 0.92);
  return new File([blob], filename, { type: mime });
}

export function canvasToBlob(
  canvas: HTMLCanvasElement,
  mime = 'image/png',
  quality = 0.92
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (b) => {
        if (b) resolve(b);
        else reject(new Error(`Browser could not encode ${mime}`));
      },
      mime,
      quality
    );
  });
}

export async function loadImageFromBlob(blob: Blob): Promise<HTMLImageElement> {
  const url = URL.createObjectURL(blob);
  try {
    const img = new Image();
    await new Promise<void>((res, rej) => {
      img.onload = () => res();
      img.onerror = () => rej(new Error('Could not decode image format in this browser.'));
      img.src = url;
    });
    return img;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function encodeIcoFromCanvases(
  entries: { canvas: HTMLCanvasElement; size: number }[]
): Promise<Blob> {
  const pngBlobs = await Promise.all(entries.map((e) => canvasToBlob(e.canvas, 'image/png')));
  const pngArrays = await Promise.all(pngBlobs.map(async (b) => new Uint8Array(await b.arrayBuffer())));

  const headerSize = 6 + entries.length * 16;
  const totalSize = headerSize + pngArrays.reduce((s, a) => s + a.length, 0);
  const out = new Uint8Array(totalSize);
  const view = new DataView(out.buffer);

  view.setUint16(0, 0, true); // reserved
  view.setUint16(2, 1, true); // type = ICO
  view.setUint16(4, entries.length, true);

  let dataOffset = headerSize;
  entries.forEach((e, i) => {
    const dir = 6 + i * 16;
    const sz = e.size >= 256 ? 0 : e.size;
    out[dir] = sz;
    out[dir + 1] = sz;
    out[dir + 2] = 0;
    out[dir + 3] = 0;
    view.setUint16(dir + 4, 1, true); // planes
    view.setUint16(dir + 6, 32, true); // bpp
    view.setUint32(dir + 8, pngArrays[i].length, true);
    view.setUint32(dir + 12, dataOffset, true);
    out.set(pngArrays[i], dataOffset);
    dataOffset += pngArrays[i].length;
  });

  return new Blob([out], { type: 'image/x-icon' });
}

export interface PaletteColor {
  hex: string;
  r: number;
  g: number;
  b: number;
  pct: number;
}

export function extractDominantColors(imgData: ImageData, count = 6): PaletteColor[] {
  const buckets = new Map<string, { rSum: number; gSum: number; bSum: number; hits: number }>();
  const d = imgData.data;
  const step = Math.max(4, Math.floor(d.length / 4 / 8000) * 4);
  let total = 0;

  for (let i = 0; i < d.length; i += step) {
    if (d[i + 3] < 128) continue;
    const r = d[i];
    const g = d[i + 1];
    const b = d[i + 2];
    const key = `${r >> 5}-${g >> 5}-${b >> 5}`;
    const entry = buckets.get(key) || { rSum: 0, gSum: 0, bSum: 0, hits: 0 };
    entry.rSum += r;
    entry.gSum += g;
    entry.bSum += b;
    entry.hits++;
    buckets.set(key, entry);
    total++;
  }

  return [...buckets.values()]
    .sort((a, b) => b.hits - a.hits)
    .slice(0, count)
    .map((b) => {
      const rr = Math.round(b.rSum / b.hits);
      const gg = Math.round(b.gSum / b.hits);
      const bb = Math.round(b.bSum / b.hits);
      const hex = '#' + [rr, gg, bb].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
      return { hex, r: rr, g: gg, b: bb, pct: total ? (b.hits / total) * 100 : 0 };
    });
}

function clamp(v: number): number {
  return v < 0 ? 0 : v > 255 ? 255 : v;
}

export function applyColorBlindnessData(
  imgData: ImageData,
  type: 'normal' | 'protanopia' | 'deuteranopia' | 'tritanopia' | 'achromatopsia'
): ImageData {
  if (type === 'normal') return imgData;
  const out = new ImageData(new Uint8ClampedArray(imgData.data), imgData.width, imgData.height);
  const d = out.data;
  const matrices: Record<string, number[]> = {
    protanopia: [0.567, 0.433, 0, 0.558, 0.442, 0, 0, 0.242, 0.758],
    deuteranopia: [0.625, 0.375, 0, 0.7, 0.3, 0, 0, 0.3, 0.7],
    tritanopia: [0.95, 0.05, 0, 0, 0.433, 0.567, 0, 0.475, 0.525],
    achromatopsia: [0.299, 0.587, 0.114, 0.299, 0.587, 0.114, 0.299, 0.587, 0.114]
  };
  const m = matrices[type];
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i], g = d[i + 1], b = d[i + 2];
    d[i] = clamp(r * m[0] + g * m[1] + b * m[2]);
    d[i + 1] = clamp(r * m[3] + g * m[4] + b * m[5]);
    d[i + 2] = clamp(r * m[6] + g * m[7] + b * m[8]);
  }
  return out;
}

export function applyConvolution(imgData: ImageData, kernel: number[], bias = 0): ImageData {
  const w = imgData.width;
  const h = imgData.height;
  const src = imgData.data;
  const out = new ImageData(w, h);
  const dst = out.data;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let r = 0, g = 0, b = 0;
      for (let ky = -1; ky <= 1; ky++) {
        const py = Math.max(0, Math.min(h - 1, y + ky));
        for (let kx = -1; kx <= 1; kx++) {
          const px = Math.max(0, Math.min(w - 1, x + kx));
          const wt = kernel[(ky + 1) * 3 + (kx + 1)];
          const idx = (py * w + px) * 4;
          r += src[idx] * wt;
          g += src[idx + 1] * wt;
          b += src[idx + 2] * wt;
        }
      }
      const o = (y * w + x) * 4;
      dst[o] = clamp(r + bias);
      dst[o + 1] = clamp(g + bias);
      dst[o + 2] = clamp(b + bias);
      dst[o + 3] = src[o + 3];
    }
  }
  return out;
}

export function applySobelEdges(imgData: ImageData, invertForSketch = false): ImageData {
  const w = imgData.width;
  const h = imgData.height;
  const src = imgData.data;
  const out = new ImageData(w, h);
  const dst = out.data;
  const lum = (x: number, y: number) => {
    const px = Math.max(0, Math.min(w - 1, x));
    const py = Math.max(0, Math.min(h - 1, y));
    const idx = (py * w + px) * 4;
    return 0.299 * src[idx] + 0.587 * src[idx + 1] + 0.114 * src[idx + 2];
  };
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const gx =
        -lum(x - 1, y - 1) + lum(x + 1, y - 1) -
        2 * lum(x - 1, y) + 2 * lum(x + 1, y) -
        lum(x - 1, y + 1) + lum(x + 1, y + 1);
      const gy =
        -lum(x - 1, y - 1) - 2 * lum(x, y - 1) - lum(x + 1, y - 1) +
        lum(x - 1, y + 1) + 2 * lum(x, y + 1) + lum(x + 1, y + 1);
      const mag = clamp(Math.hypot(gx, gy));
      const v = invertForSketch ? 255 - mag : mag;
      const o = (y * w + x) * 4;
      dst[o] = dst[o + 1] = dst[o + 2] = v;
      dst[o + 3] = src[o + 3];
    }
  }
  return out;
}

export function removeColorKey(
  imgData: ImageData,
  target: { r: number; g: number; b: number },
  tolerance = 55,
  feather = 18
): ImageData {
  const out = new ImageData(new Uint8ClampedArray(imgData.data), imgData.width, imgData.height);
  const d = out.data;
  for (let i = 0; i < d.length; i += 4) {
    const dr = d[i] - target.r;
    const dg = d[i + 1] - target.g;
    const db = d[i + 2] - target.b;
    const dist = Math.hypot(dr, dg, db);
    if (dist <= tolerance) {
      d[i + 3] = 0;
    } else if (dist < tolerance + feather) {
      d[i + 3] = Math.round(((dist - tolerance) / feather) * d[i + 3]);
    }
  }
  return out;
}

export function extractInkSignatureData(imgData: ImageData, cutoff = 180): ImageData {
  const out = new ImageData(new Uint8ClampedArray(imgData.data), imgData.width, imgData.height);
  const d = out.data;
  for (let i = 0; i < d.length; i += 4) {
    const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
    if (lum >= cutoff) {
      d[i + 3] = 0;
    } else {
      const darkness = Math.min(1, (cutoff - lum) / Math.max(20, cutoff * 0.5));
      d[i + 3] = Math.round(darkness * 255);
    }
  }
  return out;
}
