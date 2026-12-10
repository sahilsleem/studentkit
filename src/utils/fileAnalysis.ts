/**
 * Magic-byte signature detection, SHA-256 hashing, hex dump, and AES-GCM file encryption.
 */

export interface MagicDetection {
  mime: string;
  label: string;
  expectedExtensions: string[];
  isText: boolean;
}

function startsWith(bytes: Uint8Array, sig: number[], offset = 0): boolean {
  if (bytes.length < offset + sig.length) return false;
  for (let i = 0; i < sig.length; i++) {
    if (bytes[offset + i] !== sig[i]) return false;
  }
  return true;
}

function asciiAt(bytes: Uint8Array, start: number, len: number): string {
  if (bytes.length < start + len) return '';
  return String.fromCharCode(...bytes.subarray(start, start + len));
}

export function detectMagicSignature(bytes: Uint8Array): MagicDetection {
  if (startsWith(bytes, [0x25, 0x50, 0x44, 0x46])) return { mime: 'application/pdf', label: 'PDF Document', expectedExtensions: ['pdf'], isText: false };
  if (startsWith(bytes, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return { mime: 'image/png', label: 'PNG Image', expectedExtensions: ['png'], isText: false };
  if (startsWith(bytes, [0xff, 0xd8, 0xff])) return { mime: 'image/jpeg', label: 'JPEG Image', expectedExtensions: ['jpg', 'jpeg'], isText: false };
  if (startsWith(bytes, [0x47, 0x49, 0x46, 0x38])) return { mime: 'image/gif', label: 'GIF Image', expectedExtensions: ['gif'], isText: false };
  if (asciiAt(bytes, 0, 4) === 'RIFF' && asciiAt(bytes, 8, 4) === 'WEBP') return { mime: 'image/webp', label: 'WebP Image', expectedExtensions: ['webp'], isText: false };
  if (asciiAt(bytes, 0, 4) === 'RIFF' && asciiAt(bytes, 8, 4) === 'WAVE') return { mime: 'audio/wav', label: 'WAV Audio', expectedExtensions: ['wav'], isText: false };
  if (startsWith(bytes, [0x50, 0x4b, 0x03, 0x04])) return { mime: 'application/zip', label: 'ZIP / Office OpenXML Archive', expectedExtensions: ['zip', 'docx', 'xlsx', 'pptx', 'jar', 'epub'], isText: false };
  if (startsWith(bytes, [0x1f, 0x8b])) return { mime: 'application/gzip', label: 'GZIP Archive', expectedExtensions: ['gz', 'tgz'], isText: false };
  if (startsWith(bytes, [0x37, 0x7a, 0xbc, 0xaf, 0x27, 0x1c])) return { mime: 'application/x-7z-compressed', label: '7-Zip Archive', expectedExtensions: ['7z'], isText: false };
  if (startsWith(bytes, [0x52, 0x61, 0x72, 0x21, 0x1a, 0x07])) return { mime: 'application/vnd.rar', label: 'RAR Archive', expectedExtensions: ['rar'], isText: false };
  if (startsWith(bytes, [0x49, 0x44, 0x33]) || startsWith(bytes, [0xff, 0xfb])) return { mime: 'audio/mpeg', label: 'MP3 Audio', expectedExtensions: ['mp3'], isText: false };
  if (asciiAt(bytes, 4, 4) === 'ftyp') return { mime: 'video/mp4', label: 'MP4 / ISO Base Media', expectedExtensions: ['mp4', 'm4a', 'mov'], isText: false };
  if (startsWith(bytes, [0x1a, 0x45, 0xdf, 0xa3])) return { mime: 'video/webm', label: 'WebM / Matroska Media', expectedExtensions: ['webm', 'mkv'], isText: false };
  if (asciiAt(bytes, 0, 4) === 'OggS') return { mime: 'audio/ogg', label: 'Ogg Container', expectedExtensions: ['ogg', 'oga', 'ogv'], isText: false };
  if (asciiAt(bytes, 0, 4) === 'fLaC') return { mime: 'audio/flac', label: 'FLAC Audio', expectedExtensions: ['flac'], isText: false };
  if (asciiAt(bytes, 0, 15) === 'SQLite format 3') return { mime: 'application/vnd.sqlite3', label: 'SQLite Database', expectedExtensions: ['sqlite', 'db', 'sqlite3'], isText: false };
  if (startsWith(bytes, [0x77, 0x4f, 0x46, 0x32])) return { mime: 'font/woff2', label: 'WOFF2 Web Font', expectedExtensions: ['woff2'], isText: false };
  if (startsWith(bytes, [0x77, 0x4f, 0x46, 0x46])) return { mime: 'font/woff', label: 'WOFF Web Font', expectedExtensions: ['woff'], isText: false };
  if (startsWith(bytes, [0x00, 0x61, 0x73, 0x6d])) return { mime: 'application/wasm', label: 'WebAssembly Binary', expectedExtensions: ['wasm'], isText: false };
  if (startsWith(bytes, [0x4d, 0x5a])) return { mime: 'application/vnd.microsoft.portable-executable', label: 'Windows PE / EXE / DLL', expectedExtensions: ['exe', 'dll'], isText: false };
  if (startsWith(bytes, [0x7f, 0x45, 0x4c, 0x46])) return { mime: 'application/x-elf', label: 'Linux ELF Executable', expectedExtensions: ['elf', 'so', 'bin'], isText: false };
  if (asciiAt(bytes, 0, 4) === 'SKF1') return { mime: 'application/octet-stream', label: 'StudentKit AES-GCM Encrypted File', expectedExtensions: ['enc', 'skenc'], isText: false };

  // Text vs binary heuristic
  const sample = bytes.subarray(0, Math.min(bytes.length, 512));
  let nonPrintable = 0;
  for (let i = 0; i < sample.length; i++) {
    const c = sample[i];
    if (c === 0 || (c < 32 && c !== 9 && c !== 10 && c !== 13)) nonPrintable++;
  }
  if (sample.length === 0 || nonPrintable / sample.length < 0.05) {
    const txt = new TextDecoder().decode(sample).trimStart();
    if (txt.startsWith('<svg') || txt.includes('<svg')) return { mime: 'image/svg+xml', label: 'SVG Vector Graphic', expectedExtensions: ['svg'], isText: true };
    if (txt.startsWith('{') || txt.startsWith('[')) return { mime: 'application/json', label: 'JSON / Text Data', expectedExtensions: ['json', 'txt'], isText: true };
    if (txt.startsWith('<!DOCTYPE html') || txt.startsWith('<html')) return { mime: 'text/html', label: 'HTML Document', expectedExtensions: ['html', 'htm'], isText: true };
    return { mime: 'text/plain', label: 'UTF-8 / ASCII Text', expectedExtensions: ['txt', 'md', 'csv', 'json', 'js', 'ts', 'css', 'xml', 'log'], isText: true };
  }

  return { mime: 'application/octet-stream', label: 'Generic Binary Data', expectedExtensions: [], isText: false };
}

export async function sha256Hex(bytes: Uint8Array): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new Uint8Array(bytes));
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function formatBytes(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  if (n < 1024 * 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(2)} MB`;
  return `${(n / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

export function formatHexDump(bytes: Uint8Array, maxBytes = 256): string {
  const slice = bytes.subarray(0, Math.min(bytes.length, maxBytes));
  const lines: string[] = [];
  for (let off = 0; off < slice.length; off += 16) {
    const row = slice.subarray(off, off + 16);
    const hex = Array.from(row)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join(' ')
      .padEnd(47, ' ');
    const ascii = Array.from(row)
      .map((b) => (b >= 32 && b <= 126 ? String.fromCharCode(b) : '.'))
      .join('');
    lines.push(`${off.toString(16).padStart(6, '0')}  ${hex}  |${ascii}|`);
  }
  return lines.join('\n');
}

async function deriveAesKey(password: string, salt: Uint8Array, usage: KeyUsage[]): Promise<CryptoKey> {
  const baseKey = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: new Uint8Array(salt), iterations: 150000, hash: 'SHA-256' },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    usage
  );
}

/**
 * Encrypts binary file + metadata header with PBKDF2-SHA256 + AES-256-GCM.
 * Format: "SKF1" (4B) | salt (16B) | iv (12B) | ciphertext
 */
export async function encryptFileBytes(
  fileBytes: Uint8Array,
  fileName: string,
  mimeType: string,
  password: string
): Promise<Uint8Array> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveAesKey(password, salt, ['encrypt']);

  // Embed original name & mime length-prefixed inside encrypted payload so filename stays secret
  const metaJson = new TextEncoder().encode(JSON.stringify({ name: fileName, mime: mimeType || 'application/octet-stream' }));
  const payload = new Uint8Array(4 + metaJson.length + fileBytes.length);
  new DataView(payload.buffer).setUint32(0, metaJson.length, false);
  payload.set(metaJson, 4);
  payload.set(fileBytes, 4 + metaJson.length);

  const cipherBuf = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, payload);
  const cipherBytes = new Uint8Array(cipherBuf);

  const out = new Uint8Array(4 + 16 + 12 + cipherBytes.length);
  out.set([0x53, 0x4b, 0x46, 0x31], 0); // SKF1
  out.set(salt, 4);
  out.set(iv, 20);
  out.set(cipherBytes, 32);
  return out;
}

export async function decryptFileBytes(
  encBytes: Uint8Array,
  password: string
): Promise<{ name: string; mime: string; data: Uint8Array }> {
  if (encBytes.length < 36 || asciiAt(encBytes, 0, 4) !== 'SKF1') {
    throw new Error('Invalid encrypted file format (missing SKF1 header).');
  }
  const salt = encBytes.subarray(4, 20);
  const iv = encBytes.subarray(20, 32);
  const cipherBytes = encBytes.subarray(32);

  const key = await deriveAesKey(password, salt, ['decrypt']);
  const plainBuf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, new Uint8Array(cipherBytes));
  const plain = new Uint8Array(plainBuf);

  const metaLen = new DataView(plain.buffer, plain.byteOffset, plain.byteLength).getUint32(0, false);
  if (4 + metaLen > plain.length) throw new Error('Corrupted decrypted header.');
  const meta = JSON.parse(new TextDecoder().decode(plain.subarray(4, 4 + metaLen)));
  return {
    name: String(meta.name || 'decrypted-file'),
    mime: String(meta.mime || 'application/octet-stream'),
    data: plain.subarray(4 + metaLen)
  };
}
