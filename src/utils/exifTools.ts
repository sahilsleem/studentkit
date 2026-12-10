/**
 * Pure TypeScript binary JPEG/PNG/WebP EXIF & metadata parser + lossless metadata stripper.
 */

export interface ExifTagEntry {
  group: string;
  tag: string;
  value: string;
}

export interface ImageMetadataReport {
  format: 'JPEG' | 'PNG' | 'WebP' | 'Unknown';
  width: number;
  height: number;
  bytes: number;
  hasGps: boolean;
  hasExif: boolean;
  segments: string[];
  tags: ExifTagEntry[];
}

const IFD_TAG_NAMES: Record<number, string> = {
  0x010f: 'Camera Make',
  0x0110: 'Camera Model',
  0x0112: 'Orientation',
  0x011a: 'X Resolution',
  0x011b: 'Y Resolution',
  0x0131: 'Software',
  0x0132: 'Date / Time',
  0x013b: 'Artist / Author',
  0x8298: 'Copyright',
  0x829a: 'Exposure Time',
  0x829d: 'F-Number',
  0x8827: 'ISO Speed',
  0x9003: 'Date Taken (Original)',
  0x9004: 'Create Date',
  0x920a: 'Focal Length',
  0xa434: 'Lens Model',
  0x0001: 'GPS Latitude Ref',
  0x0002: 'GPS Latitude',
  0x0003: 'GPS Longitude Ref',
  0x0004: 'GPS Longitude',
  0x0005: 'GPS Altitude Ref',
  0x0006: 'GPS Altitude'
};

function readUint16(view: DataView, off: number, le: boolean): number {
  return view.getUint16(off, le);
}

function readUint32(view: DataView, off: number, le: boolean): number {
  return view.getUint32(off, le);
}

function readAscii(bytes: Uint8Array, start: number, len: number): string {
  let out = '';
  for (let i = 0; i < len && start + i < bytes.length; i++) {
    const c = bytes[start + i];
    if (c === 0) break;
    out += String.fromCharCode(c);
  }
  return out.trim();
}

function formatRational(view: DataView, off: number, le: boolean): number {
  const num = readUint32(view, off, le);
  const den = readUint32(view, off + 4, le);
  return den === 0 ? 0 : num / den;
}

function parseTiffExif(tiffBytes: Uint8Array): { tags: ExifTagEntry[]; hasGps: boolean } {
  const tags: ExifTagEntry[] = [];
  let hasGps = false;
  if (tiffBytes.length < 8) return { tags, hasGps };

  const byteOrder = String.fromCharCode(tiffBytes[0], tiffBytes[1]);
  const le = byteOrder === 'II';
  if (byteOrder !== 'II' && byteOrder !== 'MM') return { tags, hasGps };

  const view = new DataView(tiffBytes.buffer, tiffBytes.byteOffset, tiffBytes.byteLength);
  if (readUint16(view, 2, le) !== 42) return { tags, hasGps };
  const ifd0Offset = readUint32(view, 4, le);

  const typeSizes: Record<number, number> = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 7: 1, 9: 4, 10: 8 };
  let exifPtr = 0;
  let gpsPtr = 0;

  const parseIfd = (offset: number, group: string) => {
    if (offset <= 0 || offset + 2 > tiffBytes.length) return;
    const count = readUint16(view, offset, le);
    for (let i = 0; i < count; i++) {
      const entryOff = offset + 2 + i * 12;
      if (entryOff + 12 > tiffBytes.length) break;
      const tagId = readUint16(view, entryOff, le);
      const type = readUint16(view, entryOff + 2, le);
      const numVals = readUint32(view, entryOff + 4, le);
      const valOrOff = entryOff + 8;

      if (tagId === 0x8769) {
        exifPtr = readUint32(view, valOrOff, le);
        continue;
      }
      if (tagId === 0x8825) {
        gpsPtr = readUint32(view, valOrOff, le);
        hasGps = true;
        continue;
      }

      const byteLen = (typeSizes[type] || 1) * numVals;
      const dataOff = byteLen <= 4 ? valOrOff : readUint32(view, valOrOff, le);
      if (dataOff + byteLen > tiffBytes.length) continue;

      const label = IFD_TAG_NAMES[tagId];
      if (!label) continue;

      let display = '';
      if (type === 2) {
        display = readAscii(tiffBytes, dataOff, numVals);
      } else if (type === 3 && numVals === 1) {
        display = String(readUint16(view, dataOff, le));
      } else if (type === 4 && numVals === 1) {
        display = String(readUint32(view, dataOff, le));
      } else if (type === 5 && numVals === 3 && group === 'GPS') {
        const d = formatRational(view, dataOff, le);
        const m = formatRational(view, dataOff + 8, le);
        const s = formatRational(view, dataOff + 16, le);
        const dec = d + m / 60 + s / 3600;
        display = `${d.toFixed(0)}° ${m.toFixed(0)}' ${s.toFixed(2)}" (${dec.toFixed(5)}°)`;
      } else if (type === 5 && numVals === 1) {
        const r = formatRational(view, dataOff, le);
        display = tagId === 0x829d ? `f/${r.toFixed(1)}` : Number(r.toFixed(4)).toString();
      }

      if (display) tags.push({ group, tag: label, value: display });
    }
  };

  parseIfd(ifd0Offset, 'Camera / File');
  if (exifPtr) parseIfd(exifPtr, 'EXIF');
  if (gpsPtr) parseIfd(gpsPtr, 'GPS');

  return { tags, hasGps };
}

export function parseImageMetadata(bytes: Uint8Array): ImageMetadataReport {
  const segments: string[] = [];
  let tags: ExifTagEntry[] = [];
  let hasGps = false;
  let hasExif = false;
  let width = 0;
  let height = 0;

  // JPEG: starts with FF D8
  if (bytes.length >= 4 && bytes[0] === 0xff && bytes[1] === 0xd8) {
    let pos = 2;
    while (pos + 4 <= bytes.length) {
      if (bytes[pos] !== 0xff) break;
      const marker = bytes[pos + 1];
      if (marker === 0xda || marker === 0xd9) break; // SOS or EOI
      if (marker === 0x00 || (marker >= 0xd0 && marker <= 0xd7)) {
        pos += 2;
        continue;
      }
      const segLen = (bytes[pos + 2] << 8) | bytes[pos + 3];
      if (segLen < 2 || pos + 2 + segLen > bytes.length) break;

      if (marker >= 0xc0 && marker <= 0xc3 && segLen >= 7) {
        height = (bytes[pos + 5] << 8) | bytes[pos + 6];
        width = (bytes[pos + 7] << 8) | bytes[pos + 8];
      } else if (marker === 0xe1) {
        const header = readAscii(bytes, pos + 4, 6);
        if (header === 'Exif') {
          hasExif = true;
          segments.push('APP1 (EXIF Metadata)');
          const parsed = parseTiffExif(bytes.subarray(pos + 10, pos + 2 + segLen));
          tags.push(...parsed.tags);
          if (parsed.hasGps) hasGps = true;
        } else {
          segments.push('APP1 (XMP Metadata)');
          hasExif = true;
        }
      } else if (marker === 0xfe) {
        segments.push('COM (Comment)');
        hasExif = true;
        const comment = readAscii(bytes, pos + 4, Math.min(200, segLen - 2));
        if (comment) tags.push({ group: 'Comment', tag: 'JPEG Comment', value: comment });
      } else if (marker >= 0xe2 && marker <= 0xef) {
        segments.push(`APP${marker - 0xe0} (${segLen} B)`);
      }
      pos += 2 + segLen;
    }
    return { format: 'JPEG', width, height, bytes: bytes.length, hasGps, hasExif, segments, tags };
  }

  // PNG: starts with 89 50 4E 47 0D 0A 1A 0A
  if (bytes.length >= 24 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    let pos = 8;
    while (pos + 12 <= bytes.length) {
      const len = view.getUint32(pos, false);
      const type = String.fromCharCode(bytes[pos + 4], bytes[pos + 5], bytes[pos + 6], bytes[pos + 7]);
      if (pos + 12 + len > bytes.length) break;
      if (type === 'IHDR' && len >= 8) {
        width = view.getUint32(pos + 8, false);
        height = view.getUint32(pos + 12, false);
      } else if (['tEXt', 'iTXt', 'zTXt', 'eXIf', 'tIME'].includes(type)) {
        hasExif = true;
        segments.push(`PNG ${type} (${len} B)`);
        if (type === 'tEXt') {
          const raw = new TextDecoder('latin1').decode(bytes.subarray(pos + 8, pos + 8 + len));
          const [k, v] = raw.split('\0');
          if (k) tags.push({ group: 'PNG tEXt', tag: k, value: v || '' });
        } else if (type === 'eXIf') {
          const parsed = parseTiffExif(bytes.subarray(pos + 8, pos + 8 + len));
          tags.push(...parsed.tags);
          if (parsed.hasGps) hasGps = true;
        }
      }
      if (type === 'IEND') break;
      pos += 12 + len;
    }
    return { format: 'PNG', width, height, bytes: bytes.length, hasGps, hasExif, segments, tags };
  }

  // WebP: RIFF .... WEBP
  if (bytes.length >= 16 && readAscii(bytes, 0, 4) === 'RIFF' && readAscii(bytes, 8, 4) === 'WEBP') {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    let pos = 12;
    while (pos + 8 <= bytes.length) {
      const chunkId = String.fromCharCode(bytes[pos], bytes[pos + 1], bytes[pos + 2], bytes[pos + 3]);
      const chunkSize = view.getUint32(pos + 4, true);
      if (chunkId === 'VP8X' && chunkSize >= 10 && pos + 18 <= bytes.length) {
        width = 1 + (bytes[pos + 12] | (bytes[pos + 13] << 8) | (bytes[pos + 14] << 16));
        height = 1 + (bytes[pos + 15] | (bytes[pos + 16] << 8) | (bytes[pos + 17] << 16));
      } else if (chunkId === 'EXIF' || chunkId === 'XMP ') {
        hasExif = true;
        segments.push(`WebP ${chunkId.trim()} (${chunkSize} B)`);
        if (chunkId === 'EXIF' && pos + 8 + chunkSize <= bytes.length) {
          const parsed = parseTiffExif(bytes.subarray(pos + 8, pos + 8 + chunkSize));
          tags.push(...parsed.tags);
          if (parsed.hasGps) hasGps = true;
        }
      }
      pos += 8 + chunkSize + (chunkSize % 2);
    }
    return { format: 'WebP', width, height, bytes: bytes.length, hasGps, hasExif, segments, tags };
  }

  return { format: 'Unknown', width: 0, height: 0, bytes: bytes.length, hasGps: false, hasExif: false, segments, tags };
}

export function stripMetadataLossless(bytes: Uint8Array): { cleaned: Uint8Array; removedSegments: number } {
  // JPEG lossless segment stripping (removes APP1..APP15 except APP0 JFIF, plus COM)
  if (bytes.length >= 4 && bytes[0] === 0xff && bytes[1] === 0xd8) {
    const chunks: Uint8Array[] = [bytes.subarray(0, 2)];
    let pos = 2;
    let removed = 0;
    while (pos + 4 <= bytes.length) {
      if (bytes[pos] !== 0xff) {
        chunks.push(bytes.subarray(pos));
        break;
      }
      const marker = bytes[pos + 1];
      if (marker === 0xda) {
        // Start of Scan: copy remainder of image stream verbatim
        chunks.push(bytes.subarray(pos));
        break;
      }
      if (marker === 0xd9) {
        chunks.push(bytes.subarray(pos, pos + 2));
        break;
      }
      if (marker === 0x00 || (marker >= 0xd0 && marker <= 0xd7)) {
        chunks.push(bytes.subarray(pos, pos + 2));
        pos += 2;
        continue;
      }
      const segLen = (bytes[pos + 2] << 8) | bytes[pos + 3];
      if (segLen < 2 || pos + 2 + segLen > bytes.length) {
        chunks.push(bytes.subarray(pos));
        break;
      }
      const isMetadata = (marker >= 0xe1 && marker <= 0xef) || marker === 0xfe;
      if (isMetadata) removed++;
      else chunks.push(bytes.subarray(pos, pos + 2 + segLen));
      pos += 2 + segLen;
    }
    const total = chunks.reduce((s, c) => s + c.length, 0);
    const out = new Uint8Array(total);
    let offset = 0;
    chunks.forEach((c) => {
      out.set(c, offset);
      offset += c.length;
    });
    return { cleaned: out, removedSegments: removed };
  }

  // PNG lossless chunk stripping
  if (bytes.length >= 24 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const chunks: Uint8Array[] = [bytes.subarray(0, 8)];
    let pos = 8;
    let removed = 0;
    while (pos + 12 <= bytes.length) {
      const len = view.getUint32(pos, false);
      const type = String.fromCharCode(bytes[pos + 4], bytes[pos + 5], bytes[pos + 6], bytes[pos + 7]);
      if (pos + 12 + len > bytes.length) break;
      if (['tEXt', 'iTXt', 'zTXt', 'eXIf', 'tIME'].includes(type)) {
        removed++;
      } else {
        chunks.push(bytes.subarray(pos, pos + 12 + len));
      }
      pos += 12 + len;
      if (type === 'IEND') break;
    }
    const total = chunks.reduce((s, c) => s + c.length, 0);
    const out = new Uint8Array(total);
    let offset = 0;
    chunks.forEach((c) => {
      out.set(c, offset);
      offset += c.length;
    });
    return { cleaned: out, removedSegments: removed };
  }

  return { cleaned: bytes, removedSegments: 0 };
}

/**
 * Generates an authentic in-memory sample JPEG containing real EXIF & GPS APP1 blocks for demos/testing.
 */
export async function createSampleExifJpeg(): Promise<Uint8Array> {
  const canvas = document.createElement('canvas');
  canvas.width = 480;
  canvas.height = 300;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 480, 300);
  grad.addColorStop(0, '#a9692e');
  grad.addColorStop(1, '#221f1b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 480, 300);
  ctx.fillStyle = '#fcfaf6';
  ctx.font = 'bold 26px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Sample Photo With EXIF + GPS', 240, 145);
  ctx.font = '14px monospace';
  ctx.fillText('StudentKit Metadata Demo', 240, 178);

  const blob = await new Promise<Blob>((resolve) => canvas.toBlob((b) => resolve(b!), 'image/jpeg', 0.9));
  const jpegBytes = new Uint8Array(await blob.arrayBuffer());

  // Build compact valid Little-Endian TIFF EXIF payload with Make, Model, Software, DateTime, GPS pointer + Lat/Lon
  const buf = new ArrayBuffer(240);
  const v = new DataView(buf);
  const b = new Uint8Array(buf);

  const writeStr = (off: number, s: string) => {
    for (let i = 0; i < s.length; i++) b[off + i] = s.charCodeAt(i);
    b[off + s.length] = 0;
  };
  const writeEntry = (off: number, tag: number, type: number, count: number, valOrPtr: number) => {
    v.setUint16(off, tag, true);
    v.setUint16(off + 2, type, true);
    v.setUint32(off + 4, count, true);
    v.setUint32(off + 8, valOrPtr, true);
  };

  // TIFF Header
  writeStr(0, 'II');
  v.setUint16(2, 42, true);
  v.setUint32(4, 8, true); // IFD0 starts at 8

  // IFD0: 5 entries -> 2 + 60 + 4 = 66 bytes (ends at 74)
  v.setUint16(8, 5, true);
  writeEntry(10, 0x010f, 2, 10, 76); // Make
  writeEntry(22, 0x0110, 2, 11, 88); // Model
  writeEntry(34, 0x0131, 2, 11, 100); // Software
  writeEntry(46, 0x0132, 2, 20, 112); // DateTime
  writeEntry(58, 0x8825, 4, 1, 134); // GPS IFD ptr
  v.setUint32(70, 0, true);

  writeStr(76, 'SampleCam');
  writeStr(88, 'Demo X-100');
  writeStr(100, 'Editor 2.4');
  writeStr(112, '2026:12:10 15:30:00');

  // GPS IFD at 134: 4 entries -> 2 + 48 + 4 = 54 bytes (ends at 188)
  v.setUint16(134, 4, true);
  writeEntry(136, 0x0001, 2, 2, 0x0000004e); // 'N\0' little endian inline
  writeEntry(148, 0x0002, 5, 3, 190); // Lat rationals
  writeEntry(160, 0x0003, 2, 2, 0x00000057); // 'W\0'
  writeEntry(172, 0x0004, 5, 3, 214); // Lon rationals
  v.setUint32(184, 0, true);

  // Lat 37 deg 46' 29.64"
  v.setUint32(190, 37, true); v.setUint32(194, 1, true);
  v.setUint32(198, 46, true); v.setUint32(202, 1, true);
  v.setUint32(206, 2964, true); v.setUint32(210, 100, true);

  // Lon 122 deg 25' 9.84"
  v.setUint32(214, 122, true); v.setUint32(218, 1, true);
  v.setUint32(222, 25, true); v.setUint32(226, 1, true);
  v.setUint32(230, 984, true); v.setUint32(234, 100, true);

  const app1Header = new Uint8Array([0xff, 0xe1, 0x00, 0, 0x45, 0x78, 0x69, 0x66, 0x00, 0x00]); // 10 bytes
  const segLen = 2 + 6 + b.length;
  app1Header[2] = (segLen >> 8) & 0xff;
  app1Header[3] = segLen & 0xff;

  const out = new Uint8Array(jpegBytes.length + app1Header.length + b.length);
  out.set(jpegBytes.subarray(0, 2), 0); // SOI
  out.set(app1Header, 2);
  out.set(b, 2 + app1Header.length);
  out.set(jpegBytes.subarray(2), 2 + app1Header.length + b.length);
  return out;
}
