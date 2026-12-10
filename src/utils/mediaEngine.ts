/**
 * Client-side pure TypeScript utilities for audio PCM/WAV encoding,
 * FFT spectrogram computation, OLA time-stretch/pitch-shift, synthetic test media,
 * and GIF89a animated LZW encoding.
 */

export function getAudioContext(): AudioContext {
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  return new Ctx();
}

export async function decodeAudioFile(file: Blob): Promise<AudioBuffer> {
  const ctx = getAudioContext();
  try {
    const buf = await file.arrayBuffer();
    return await ctx.decodeAudioData(buf);
  } finally {
    await ctx.close().catch(() => {});
  }
}

export function createDemoAudioBuffer(durationSec = 3.2, sampleRate = 44100): AudioBuffer {
  const ctx = new OfflineAudioContext(2, Math.floor(durationSec * sampleRate), sampleRate);
  const buffer = ctx.createBuffer(2, Math.floor(durationSec * sampleRate), sampleRate);
  const L = buffer.getChannelData(0);
  const R = buffer.getChannelData(1);
  // 4-note warm arpeggio chord with slight stereo spread & clean trailing silence
  const notes = [261.63, 329.63, 392.0, 523.25];
  const noteLen = Math.floor(sampleRate * 0.65);
  for (let n = 0; n < notes.length; n++) {
    const start = n * noteLen + Math.floor(sampleRate * 0.25);
    const freq = notes[n];
    for (let i = 0; i < noteLen && start + i < L.length; i++) {
      const t = i / sampleRate;
      const env = Math.min(1, t / 0.03) * Math.exp(-t * 3.5);
      const val = (Math.sin(2 * Math.PI * freq * t) * 0.65 + Math.sin(4 * Math.PI * freq * t) * 0.2) * env;
      L[start + i] += val * (n % 2 === 0 ? 0.9 : 0.65);
      R[start + i] += val * (n % 2 === 0 ? 0.65 : 0.9);
    }
  }
  return buffer;
}

export async function createDemoVideoFile(): Promise<File> {
  const canvas = document.createElement('canvas');
  canvas.width = 480;
  canvas.height = 270;
  const ctx = canvas.getContext('2d')!;
  const stream = canvas.captureStream(24);
  const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
    ? 'video/webm;codecs=vp9'
    : 'video/webm';
  const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 900_000 });
  const chunks: BlobPart[] = [];
  rec.ondataavailable = (e) => {
    if (e.data.size > 0) chunks.push(e.data);
  };

  return await new Promise<File>((resolve) => {
    let frame = 0;
    const totalFrames = 30;
    rec.onstop = () => {
      const blob = new Blob(chunks, { type: 'video/webm' });
      resolve(new File([blob], 'sample-clip.webm', { type: 'video/webm' }));
    };
    rec.start();
    const timer = window.setInterval(() => {
      const p = frame / totalFrames;
      ctx.fillStyle = '#1E1710';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      const grad = ctx.createLinearGradient(0, 0, 480, 270);
      grad.addColorStop(0, '#B45309');
      grad.addColorStop(1, '#1E1710');
      ctx.fillStyle = grad;
      ctx.fillRect(16, 16, 448, 238);
      ctx.fillStyle = '#FFFDF9';
      ctx.beginPath();
      ctx.arc(80 + p * 320, 135 + Math.sin(p * Math.PI * 2) * 35, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText(`StudentKit Sample · ${(p * 1.25).toFixed(2)}s`, 32, 54);
      frame++;
      if (frame >= totalFrames) {
        window.clearInterval(timer);
        rec.stop();
      }
    }, 40);
  });
}

export async function resampleBuffer(
  buffer: AudioBuffer,
  targetRate: number
): Promise<AudioBuffer> {
  if (buffer.sampleRate === targetRate) return buffer;
  const newLen = Math.max(1, Math.round((buffer.length * targetRate) / buffer.sampleRate));
  const off = new OfflineAudioContext(buffer.numberOfChannels, newLen, targetRate);
  const src = off.createBufferSource();
  src.buffer = buffer;
  src.connect(off.destination);
  src.start(0);
  return await off.startRendering();
}

export function audioBufferToWav(
  buffer: AudioBuffer,
  bitDepth: 16 | 24 | 32 = 16
): Blob {
  const numCh = buffer.numberOfChannels;
  const sampleRate = buffer.sampleRate;
  const numFrames = buffer.length;
  const bytesPerSample = bitDepth / 8;
  const blockAlign = numCh * bytesPerSample;
  const dataBytes = numFrames * blockAlign;
  const out = new ArrayBuffer(44 + dataBytes);
  const view = new DataView(out);

  const writeStr = (off: number, s: string) => {
    for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i));
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataBytes, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, bitDepth === 32 ? 3 : 1, true); // 3 = IEEE float, 1 = PCM
  view.setUint16(22, numCh, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * blockAlign, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitDepth, true);
  writeStr(36, 'data');
  view.setUint32(40, dataBytes, true);

  const channels: Float32Array[] = [];
  for (let c = 0; c < numCh; c++) channels.push(buffer.getChannelData(c));

  let offset = 44;
  for (let i = 0; i < numFrames; i++) {
    for (let c = 0; c < numCh; c++) {
      const s = Math.max(-1, Math.min(1, channels[c][i]));
      if (bitDepth === 16) {
        view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
      } else if (bitDepth === 24) {
        const v = Math.round(s < 0 ? s * 0x800000 : s * 0x7fffff);
        view.setUint8(offset, v & 0xff);
        view.setUint8(offset + 1, (v >> 8) & 0xff);
        view.setUint8(offset + 2, (v >> 16) & 0xff);
      } else {
        view.setFloat32(offset, s, true);
      }
      offset += bytesPerSample;
    }
  }
  return new Blob([out], { type: 'audio/wav' });
}

export function analyzeAudioStats(buffer: AudioBuffer) {
  let peak = 0;
  let sqSum = 0;
  let totalSamples = 0;
  for (let c = 0; c < buffer.numberOfChannels; c++) {
    const ch = buffer.getChannelData(c);
    for (let i = 0; i < ch.length; i++) {
      const a = Math.abs(ch[i]);
      if (a > peak) peak = a;
      sqSum += ch[i] * ch[i];
      totalSamples++;
    }
  }
  const rms = Math.sqrt(sqSum / Math.max(1, totalSamples));
  const peakDb = peak > 0 ? 20 * Math.log10(peak) : -Infinity;
  const rmsDb = rms > 0 ? 20 * Math.log10(rms) : -Infinity;
  return { peak, rms, peakDb, rmsDb };
}

/** Pure TS Radix-2 Cooley-Tukey FFT magnitude (power of 2 length). */
export function fftMagnitude(samples: Float32Array): Float32Array {
  const n = samples.length;
  const re = new Float32Array(n);
  const im = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    // Hann window
    const w = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (n - 1)));
    re[i] = samples[i] * w;
  }
  let j = 0;
  for (let i = 1; i < n; i++) {
    let bit = n >> 1;
    while (j & bit) {
      j ^= bit;
      bit >>= 1;
    }
    j ^= bit;
    if (i < j) {
      [re[i], re[j]] = [re[j], re[i]];
      [im[i], im[j]] = [im[j], im[i]];
    }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = (-2 * Math.PI) / len;
    const wlenR = Math.cos(ang);
    const wlenI = Math.sin(ang);
    for (let i = 0; i < n; i += len) {
      let wR = 1;
      let wI = 0;
      const half = len >> 1;
      for (let k = 0; k < half; k++) {
        const uR = re[i + k];
        const uI = im[i + k];
        const vR = re[i + k + half] * wR - im[i + k + half] * wI;
        const vI = re[i + k + half] * wI + im[i + k + half] * wR;
        re[i + k] = uR + vR;
        im[i + k] = uI + vI;
        re[i + k + half] = uR - vR;
        im[i + k + half] = uI - vI;
        const nextR = wR * wlenR - wI * wlenI;
        wI = wR * wlenI + wI * wlenR;
        wR = nextR;
      }
    }
  }
  const mag = new Float32Array(n >> 1);
  for (let i = 0; i < mag.length; i++) {
    mag[i] = Math.hypot(re[i], im[i]) / (n >> 1);
  }
  return mag;
}

/** Overlap-Add time stretching (tempoFactor > 1 makes audio faster/shorter without changing pitch). */
export function timeStretchChannel(input: Float32Array, tempoFactor: number): Float32Array {
  if (Math.abs(tempoFactor - 1) < 0.005) return input.slice();
  const winSize = 2048;
  const synHop = 512;
  const anaHop = Math.max(64, Math.round(synHop * tempoFactor));
  const outLen = Math.max(winSize, Math.round(input.length / tempoFactor));
  const out = new Float32Array(outLen);
  const norm = new Float32Array(outLen);
  const win = new Float32Array(winSize);
  for (let i = 0; i < winSize; i++) {
    win[i] = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (winSize - 1)));
  }

  let inPos = 0;
  let outPos = 0;
  while (inPos + winSize < input.length && outPos + winSize < outLen) {
    for (let i = 0; i < winSize; i++) {
      const w = win[i];
      out[outPos + i] += input[inPos + i] * w;
      norm[outPos + i] += w;
    }
    inPos += anaHop;
    outPos += synHop;
  }
  for (let i = 0; i < outLen; i++) {
    if (norm[i] > 1e-4) out[i] /= norm[i];
  }
  return out;
}

/** Resample 1D channel with linear interpolation by playback rate (> 1 raises pitch & shortens). */
export function resampleChannelLinear(input: Float32Array, rate: number): Float32Array {
  const outLen = Math.max(1, Math.round(input.length / rate));
  const out = new Float32Array(outLen);
  for (let i = 0; i < outLen; i++) {
    const pos = i * rate;
    const i0 = Math.floor(pos);
    const i1 = Math.min(input.length - 1, i0 + 1);
    const frac = pos - i0;
    out[i] = input[i0] * (1 - frac) + input[i1] * frac;
  }
  return out;
}

/** Pure TypeScript GIF89a animated encoder with 216-web-safe + 40 gray quantized palette + LZW. */
export function encodeGifFromFrames(frames: ImageData[], delayMs: number): Blob {
  if (!frames.length) throw new Error('No frames to encode');
  const w = frames[0].width;
  const h = frames[0].height;
  const bytes: number[] = [];
  const pushStr = (s: string) => {
    for (let i = 0; i < s.length; i++) bytes.push(s.charCodeAt(i));
  };
  const pushU16 = (v: number) => {
    bytes.push(v & 0xff, (v >> 8) & 0xff);
  };

  // Build uniform 6x6x6 RGB cube (216 colors) + 40 grayscale ramp = 256 colors
  const palette: number[] = [];
  for (let r = 0; r < 6; r++) {
    for (let g = 0; g < 6; g++) {
      for (let b = 0; b < 6; b++) {
        palette.push(Math.round((r * 255) / 5), Math.round((g * 255) / 5), Math.round((b * 255) / 5));
      }
    }
  }
  for (let i = 0; i < 40; i++) {
    const v = Math.round((i * 255) / 39);
    palette.push(v, v, v);
  }

  // GIF89a header + Logical Screen Descriptor
  pushStr('GIF89a');
  pushU16(w);
  pushU16(h);
  bytes.push(0xf7, 0, 0); // GCT flag + 8-bit color (256 entries)
  for (let i = 0; i < palette.length; i++) bytes.push(palette[i]);

  // Netscape looping extension (infinite loop)
  bytes.push(0x21, 0xff, 11);
  pushStr('NETSCAPE2.0');
  bytes.push(3, 1, 0, 0, 0);

  const delayCs = Math.max(2, Math.round(delayMs / 10));

  for (const frame of frames) {
    // Graphic Control Extension
    bytes.push(0x21, 0xf9, 4, 0x04);
    pushU16(delayCs);
    bytes.push(0, 0);

    // Image Descriptor
    bytes.push(0x2c);
    pushU16(0);
    pushU16(0);
    pushU16(w);
    pushU16(h);
    bytes.push(0);

    // Quantize RGBA pixels to 256-color table indices
    const data = frame.data;
    const pixels = new Uint8Array(w * h);
    for (let i = 0, p = 0; i < pixels.length; i++, p += 4) {
      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];
      // Check near-gray first for smooth monochrome gradients
      const maxD = Math.max(Math.abs(r - g), Math.abs(g - b), Math.abs(r - b));
      if (maxD < 8) {
        const grayIdx = Math.min(39, Math.round(((r + g + b) / 3 / 255) * 39));
        pixels[i] = 216 + grayIdx;
      } else {
        const ri = Math.round((r * 5) / 255);
        const gi = Math.round((g * 5) / 255);
        const bi = Math.round((b * 5) / 255);
        pixels[i] = ri * 36 + gi * 6 + bi;
      }
    }

    // LZW compression (minCodeSize = 8)
    const minCodeSize = 8;
    bytes.push(minCodeSize);
    const clearCode = 1 << minCodeSize;
    const eoiCode = clearCode + 1;
    let codeSize = minCodeSize + 1;
    let nextCode = eoiCode + 1;
    let dict = new Map<number, number>();

    const subBlock: number[] = [];
    let bitBuf = 0;
    let bitCnt = 0;

    const writeBits = (code: number, size: number) => {
      bitBuf |= code << bitCnt;
      bitCnt += size;
      while (bitCnt >= 8) {
        subBlock.push(bitBuf & 0xff);
        bitBuf >>= 8;
        bitCnt -= 8;
        if (subBlock.length === 255) {
          bytes.push(255, ...subBlock);
          subBlock.length = 0;
        }
      }
    };

    const resetDict = () => {
      dict = new Map();
      codeSize = minCodeSize + 1;
      nextCode = eoiCode + 1;
    };

    writeBits(clearCode, codeSize);
    let prefix = pixels[0];
    for (let i = 1; i < pixels.length; i++) {
      const k = pixels[i];
      const key = (prefix << 12) | k;
      const hit = dict.get(key);
      if (hit !== undefined) {
        prefix = hit;
      } else {
        writeBits(prefix, codeSize);
        if (nextCode < 4096) {
          dict.set(key, nextCode++);
          if (nextCode > 1 << codeSize && codeSize < 12) codeSize++;
        } else {
          writeBits(clearCode, codeSize);
          resetDict();
        }
        prefix = k;
      }
    }
    writeBits(prefix, codeSize);
    writeBits(eoiCode, codeSize);
    if (bitCnt > 0) subBlock.push(bitBuf & 0xff);
    if (subBlock.length > 0) bytes.push(subBlock.length, ...subBlock);
    bytes.push(0); // block terminator
  }

  bytes.push(0x3b); // GIF trailer
  return new Blob([new Uint8Array(bytes)], { type: 'image/gif' });
}
