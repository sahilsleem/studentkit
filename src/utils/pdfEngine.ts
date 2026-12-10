/**
 * Shared client-side PDF generation, page range parsing, text/font/structure extraction,
 * Office XML extraction helpers, and ISO 32000-1 R=3 (128-bit RC4) PDF encryption.
 */

import {
  PDFArray,
  PDFDict,
  PDFDocument,
  PDFHexString,
  PDFName,
  PDFNumber,
  PDFRawStream,
  PDFString,
  StandardFonts,
  rgb
} from 'pdf-lib';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export { pdfjsLib };

/** Parse page range strings like "1, 3-5, 8" into sorted or ordered 0-based indices. */
export function parsePageRanges(spec: string, totalPages: number): number[] {
  const out: number[] = [];
  const parts = spec.split(',').map((s) => s.trim()).filter(Boolean);
  for (const part of parts) {
    const m = /^(\d+)\s*-\s*(\d+)$/.exec(part);
    if (m) {
      const a = Math.max(1, Math.min(totalPages, Number(m[1])));
      const b = Math.max(1, Math.min(totalPages, Number(m[2])));
      const step = a <= b ? 1 : -1;
      for (let p = a; step > 0 ? p <= b : p >= b; p += step) {
        out.push(p - 1);
      }
    } else if (/^\d+$/.test(part)) {
      const p = Number(part);
      if (p >= 1 && p <= totalPages) out.push(p - 1);
    }
  }
  return out;
}

/** Generate a multi-page sample PDF with text, AcroForm field, metadata, and styling. */
export async function createSamplePdfBytes(pageCount = 3): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  doc.setTitle('StudentKit Sample Document');
  doc.setAuthor('StudentKit Labs');
  doc.setSubject('PDF Tools Demonstration');
  doc.setKeywords(['studentkit', 'pdf', 'sample']);
  doc.setCreator('StudentKit PDF Engine');
  doc.setProducer('pdf-lib');

  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const reg = await doc.embedFont(StandardFonts.Helvetica);

  for (let i = 0; i < pageCount; i++) {
    const page = doc.addPage([612, 792]);
    page.drawRectangle({ x: 0, y: 716, width: 612, height: 76, color: rgb(0.14, 0.11, 0.08) });
    page.drawText(`StudentKit Sample Report — Page ${i + 1} of ${pageCount}`, {
      x: 48,
      y: 744,
      size: 18,
      font: bold,
      color: rgb(0.99, 0.97, 0.92)
    });
    page.drawRectangle({ x: 48, y: 698, width: 516, height: 4, color: rgb(0.71, 0.33, 0.04) });

    const lines = [
      `Section ${i + 1}: Sample Client-Side Document Content`,
      'This PDF is generated purely in your browser for testing merging, splitting,',
      'page reordering, rotation, watermarks, redaction, text extraction, and metadata.',
      '',
      'Key metrics covered in this demonstration:',
      `• Page Index: ${i + 1} (US Letter 612 × 792 pt)`,
      '• Zero server uploads — every byte stays inside browser memory.',
      '• Supports searchable text layers, annotations, Bates stamps, and encryption.'
    ];
    let y = 656;
    lines.forEach((ln, idx) => {
      page.drawText(ln, {
        x: 48,
        y,
        size: idx === 0 ? 14 : 11.5,
        font: idx === 0 ? bold : reg,
        color: rgb(0.12, 0.09, 0.06)
      });
      y -= idx === 0 ? 28 : 20;
    });

    if (i === 0) {
      const form = doc.getForm();
      const field = form.createTextField('student_name');
      field.setText('Alex Rivera (Sample Form Field)');
      field.addToPage(page, { x: 48, y: 410, width: 320, height: 28 });
    }
  }

  return await doc.save();
}

/** Word-wrap lines and write paginated A4 PDF cleanly. */
export async function renderLinesToPdf(
  paragraphs: { text: string; bold?: boolean; size?: number }[],
  opts?: { monospace?: boolean }
): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const reg = await doc.embedFont(opts?.monospace ? StandardFonts.Courier : StandardFonts.Helvetica);
  const bold = await doc.embedFont(opts?.monospace ? StandardFonts.CourierBold : StandardFonts.HelveticaBold);

  const pageW = 595.28;
  const pageH = 841.89;
  const margin = 52;
  const maxW = pageW - margin * 2;
  let page = doc.addPage([pageW, pageH]);
  let y = pageH - margin;

  const ensureSpace = (needed: number) => {
    if (y - needed < margin) {
      page = doc.addPage([pageW, pageH]);
      y = pageH - margin;
    }
  };

  for (const para of paragraphs) {
    const size = para.size || 11.5;
    const font = para.bold ? bold : reg;
    const lineH = size * 1.42;

    if (!para.text.trim()) {
      y -= lineH * 0.65;
      continue;
    }

    const words = para.text.split(/\s+/);
    let line = '';
    for (const w of words) {
      const candidate = line ? `${line} ${w}` : w;
      if (font.widthOfTextAtSize(candidate, size) <= maxW) {
        line = candidate;
      } else {
        if (line) {
          ensureSpace(lineH);
          page.drawText(line, { x: margin, y, size, font, color: rgb(0.12, 0.09, 0.06) });
          y -= lineH;
        }
        line = w;
      }
    }
    if (line) {
      ensureSpace(lineH);
      page.drawText(line, { x: margin, y, size, font, color: rgb(0.12, 0.09, 0.06) });
      y -= lineH;
    }
    if (para.bold) y -= 4;
  }

  return await doc.save();
}

export async function extractPdfTextPages(
  bytes: Uint8Array,
  password?: string
): Promise<{ pageCount: number; pages: { page: number; text: string }[] }> {
  const pdf = await pdfjsLib.getDocument({ data: bytes.slice(), password }).promise;
  const pages: { page: number; text: string }[] = [];
  for (let p = 1; p <= pdf.numPages; p++) {
    const page = await pdf.getPage(p);
    const tc = await page.getTextContent();
    const parts: string[] = [];
    for (const item of tc.items) {
      if ('str' in item) {
        parts.push(item.str);
        if ('hasEOL' in item && item.hasEOL) parts.push('\n');
        else parts.push(' ');
      }
    }
    pages.push({ page: p, text: parts.join('').replace(/[ \t]+\n/g, '\n').trim() });
  }
  return { pageCount: pdf.numPages, pages };
}

/* ---------- Pure-TS MD5 + RC4 + ISO 32000-1 R=3 (128-bit) PDF Encryption ---------- */

function md5(data: Uint8Array): Uint8Array {
  const k = new Uint32Array([
    0xd76aa478, 0xe8c7b756, 0x242070db, 0xc1bdceee, 0xf57c0faf, 0x4787c62a, 0xa8304613, 0xfd469501,
    0x698098d8, 0x8b44f7af, 0xffff5bb1, 0x895cd7be, 0x6b901122, 0xfd987193, 0xa679438e, 0x49b40821,
    0xf61e2562, 0xc040b340, 0x265e5a51, 0xe9b6c7aa, 0xd62f105d, 0x02441453, 0xd8a1e681, 0xe7d3fbc8,
    0x21e1cde6, 0xc33707d6, 0xf4d50d87, 0x455a14ed, 0xa9e3e905, 0xfcefa3f8, 0x676f02d9, 0x8d2a4c8a,
    0xfffa3942, 0x8771f681, 0x6d9d6122, 0xfde5380c, 0xa4beea44, 0x4bdecfa9, 0xf6bb4b60, 0xbebfbc70,
    0x289b7ec6, 0xeaa127fa, 0xd4ef3085, 0x04881d05, 0xd9d4d039, 0xe6db99e5, 0x1fa27cf8, 0xc4ac5665,
    0xf4292244, 0x432aff97, 0xab9423a7, 0xfc93a039, 0x655b59c3, 0x8f0ccc92, 0xffeff47d, 0x85845dd1,
    0x6fa87e4f, 0xfe2ce6e0, 0xa3014314, 0x4e0811a1, 0xf7537e82, 0xbd3af235, 0x2ad7d2bb, 0xeb86d391
  ]);
  const s = [
    7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
    5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
    4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
    6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21
  ];
  const bitLen = data.length * 8;
  const padLen = ((data.length + 8) >> 6 << 6) + 64;
  const msg = new Uint8Array(padLen);
  msg.set(data);
  msg[data.length] = 0x80;
  const view = new DataView(msg.buffer);
  view.setUint32(padLen - 8, bitLen >>> 0, true);
  view.setUint32(padLen - 4, Math.floor(bitLen / 0x100000000), true);

  let a0 = 0x67452301, b0 = 0xefcdab89, c0 = 0x98badcfe, d0 = 0x10325476;
  for (let i = 0; i < padLen; i += 64) {
    const M = new Uint32Array(16);
    for (let j = 0; j < 16; j++) M[j] = view.getUint32(i + j * 4, true);
    let A = a0, B = b0, C = c0, D = d0;
    for (let j = 0; j < 64; j++) {
      let F = 0, g = 0;
      if (j < 16) { F = (B & C) | (~B & D); g = j; }
      else if (j < 32) { F = (D & B) | (~D & C); g = (5 * j + 1) % 16; }
      else if (j < 48) { F = B ^ C ^ D; g = (3 * j + 5) % 16; }
      else { F = C ^ (B | ~D); g = (7 * j) % 16; }
      const tmp = D;
      D = C;
      C = B;
      const sum = (A + F + k[j] + M[g]) >>> 0;
      const rot = s[j];
      B = (B + ((sum << rot) | (sum >>> (32 - rot)))) >>> 0;
      A = tmp;
    }
    a0 = (a0 + A) >>> 0; b0 = (b0 + B) >>> 0; c0 = (c0 + C) >>> 0; d0 = (d0 + D) >>> 0;
  }
  const res = new Uint8Array(16);
  const rv = new DataView(res.buffer);
  rv.setUint32(0, a0, true); rv.setUint32(4, b0, true); rv.setUint32(8, c0, true); rv.setUint32(12, d0, true);
  return res;
}

function rc4(key: Uint8Array, data: Uint8Array): Uint8Array {
  const S = new Uint8Array(256);
  for (let i = 0; i < 256; i++) S[i] = i;
  let j = 0;
  for (let i = 0; i < 256; i++) {
    j = (j + S[i] + key[i % key.length]) & 0xff;
    [S[i], S[j]] = [S[j], S[i]];
  }
  const out = new Uint8Array(data.length);
  let i = 0;
  j = 0;
  for (let k = 0; k < data.length; k++) {
    i = (i + 1) & 0xff;
    j = (j + S[i]) & 0xff;
    [S[i], S[j]] = [S[j], S[i]];
    out[k] = data[k] ^ S[(S[i] + S[j]) & 0xff];
  }
  return out;
}

const PDF_PADDING = new Uint8Array([
  0x28, 0xbf, 0x4e, 0x5e, 0x4e, 0x75, 0x8a, 0x41, 0x64, 0x00, 0x4e, 0x56, 0xff, 0xfa, 0x01, 0x08,
  0x2e, 0x2e, 0x00, 0xb6, 0xd0, 0x68, 0x3e, 0x80, 0x2f, 0x0c, 0xa9, 0xfe, 0x64, 0x53, 0x69, 0x7a
]);

function padPdfPw(pw: string): Uint8Array {
  const bytes = new TextEncoder().encode(pw);
  const out = new Uint8Array(32);
  const take = Math.min(32, bytes.length);
  out.set(bytes.subarray(0, take), 0);
  if (take < 32) out.set(PDF_PADDING.subarray(0, 32 - take), take);
  return out;
}

function toHexUpper(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
}

export async function encryptPdfBytes(
  pdfBytes: Uint8Array,
  userPassword: string,
  ownerPassword: string,
  permissionsP = -4
): Promise<Uint8Array> {
  const doc = await PDFDocument.load(pdfBytes, { ignoreEncryption: true });
  // Remove previous /Encrypt if re-encrypting
  delete doc.context.trailerInfo.Encrypt;

  const fileId = crypto.getRandomValues(new Uint8Array(16));
  const paddedOwner = padPdfPw(ownerPassword || userPassword || 'owner');
  const paddedUser = padPdfPw(userPassword);

  // Algorithm 3: Compute Owner /O entry (R=3)
  let ownerDigest = md5(paddedOwner);
  for (let i = 0; i < 50; i++) ownerDigest = md5(ownerDigest);
  let O = rc4(ownerDigest.subarray(0, 16), paddedUser);
  for (let step = 1; step <= 19; step++) {
    const k = new Uint8Array(16);
    for (let i = 0; i < 16; i++) k[i] = ownerDigest[i] ^ step;
    O = rc4(k, O);
  }

  // Algorithm 2: Compute File Encryption Key (128-bit)
  const pBytes = new Uint8Array(4);
  new DataView(pBytes.buffer).setInt32(0, permissionsP, true);
  const keyInput = new Uint8Array(32 + 32 + 4 + 16);
  keyInput.set(paddedUser, 0);
  keyInput.set(O, 32);
  keyInput.set(pBytes, 64);
  keyInput.set(fileId, 68);
  let fileKey = md5(keyInput);
  for (let i = 0; i < 50; i++) fileKey = md5(fileKey.subarray(0, 16));
  fileKey = fileKey.subarray(0, 16);

  // Algorithm 5: Compute User /U entry (R=3)
  const uInput = new Uint8Array(32 + 16);
  uInput.set(PDF_PADDING, 0);
  uInput.set(fileId, 32);
  let U = rc4(fileKey, md5(uInput));
  for (let step = 1; step <= 19; step++) {
    const k = new Uint8Array(16);
    for (let i = 0; i < 16; i++) k[i] = fileKey[i] ^ step;
    U = rc4(k, U);
  }
  const fullU = new Uint8Array(32);
  fullU.set(U, 0);

  // Encrypt all indirect object streams & strings
  const encryptValue = (val: unknown, objKey: Uint8Array) => {
    if (val instanceof PDFString) {
      const enc = rc4(objKey, val.asBytes());
      // Replace with encrypted PDFHexString inside parent container or mutate literal bytes
      return PDFHexString.of(toHexUpper(enc));
    }
    if (val instanceof PDFHexString) {
      const enc = rc4(objKey, val.asBytes());
      return PDFHexString.of(toHexUpper(enc));
    }
    if (val instanceof PDFDict) {
      for (const [k, v] of val.entries()) {
        const rep = encryptValue(v, objKey);
        if (rep) val.set(k, rep);
      }
    } else if (val instanceof PDFArray) {
      for (let i = 0; i < val.size(); i++) {
        const rep = encryptValue(val.get(i), objKey);
        if (rep) val.set(i, rep);
      }
    } else if (val instanceof PDFRawStream) {
      const repDict = encryptValue(val.dict, objKey);
      void repDict;
      (val as unknown as { contents: Uint8Array }).contents = rc4(objKey, val.contents);
    }
    return null;
  };

  for (const [ref, obj] of doc.context.enumerateIndirectObjects()) {
    const kBuf = new Uint8Array(16 + 5);
    kBuf.set(fileKey, 0);
    kBuf[16] = ref.objectNumber & 0xff;
    kBuf[17] = (ref.objectNumber >> 8) & 0xff;
    kBuf[18] = (ref.objectNumber >> 16) & 0xff;
    kBuf[19] = ref.generationNumber & 0xff;
    kBuf[20] = (ref.generationNumber >> 8) & 0xff;
    const objKey = md5(kBuf).subarray(0, 16);
    encryptValue(obj, objKey);
  }

  const encDict = doc.context.obj({
    Filter: PDFName.of('Standard'),
    V: PDFNumber.of(2),
    R: PDFNumber.of(3),
    Length: PDFNumber.of(128),
    P: PDFNumber.of(permissionsP),
    O: PDFHexString.of(toHexUpper(O)),
    U: PDFHexString.of(toHexUpper(fullU))
  });
  const encRef = doc.context.register(encDict);
  const idHex = PDFHexString.of(toHexUpper(fileId));
  doc.context.trailerInfo.Encrypt = encRef;
  doc.context.trailerInfo.ID = doc.context.obj([idHex, idHex]);

  return await doc.save({ useObjectStreams: false });
}
