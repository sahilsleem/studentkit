/**
 * Pure TypeScript QR Code (ISO/IEC 18004 Byte-mode, versions 1-10) and 1D Barcode (EAN-13, UPC-A, Code 128B, Code 39) SVG generators.
 */

// --- 1D BARCODES ---

const EAN_L = ['0001101','0011001','0010011','0111101','0100011','0110001','0101111','0111011','0110111','0001011'];
const EAN_G = ['0100111','0110011','0011011','0100001','0011101','0111001','0000101','0010001','0001001','0010111'];
const EAN_R = ['1110010','1100110','1101100','1000010','1011100','1001110','1010000','1000100','1001000','1110100'];
const EAN13_PARITY = ['LLLLLL','LLGLGG','LLGGLG','LLGGGL','LGLLGG','LGGLLG','LGGGLL','LGLGLG','LGLGGL','LGGLGL'];

const CODE128_PATTERNS = [
  '212222','222122','222221','121223','121322','131222','122213','122312','132212','221213',
  '221312','231212','112232','122132','122231','113222','123122','123221','223211','221132',
  '221231','213212','223112','312131','311222','321122','321221','312212','322112','322211',
  '212123','212321','232121','111323','131123','131321','112313','132113','132311','211313',
  '231113','231311','112133','112331','132131','113123','113321','133121','313121','211331',
  '231131','213113','213311','213131','311123','311321','331121','312113','312311','332111',
  '314111','221411','431111','111224','111422','121124','121421','141122','141221','112214',
  '112412','122114','122411','142112','142211','241211','221114','413111','241112','134111',
  '111242','121142','121241','114212','124112','124211','411212','421112','421211','212141',
  '214121','412121','111143','111341','131141','114113','114311','411113','411311','113141',
  '114131','311141','411131','211412','211214','211232','2331112'
];

const CODE39_MAP: Record<string, string> = {
  '0':'101001101101','1':'110100101011','2':'101100101011','3':'110110010101','4':'101001101011',
  '5':'110100110101','6':'101100110101','7':'101001011011','8':'110100101101','9':'101100101101',
  A:'110101001011',B:'101101001011',C:'110110100101',D:'101011001011',E:'110101100101',
  F:'101101100101',G:'101010011011',H:'110101001101',I:'101101001101',J:'101011001101',
  K:'110101010011',L:'101101010011',M:'110110101001',N:'101011010011',O:'110101101001',
  P:'101101101001',Q:'101010110011',R:'110101011001',S:'101101011001',T:'101011011001',
  U:'110010101011',V:'100110101011',W:'110011010101',X:'100101101011',Y:'110010110101',
  Z:'100110110101','-':'100101011011','.':'110010101101',' ':'100110101101','$':'100100100101',
  '/':'100100101001','+':'100101001001','%':'101001001001','*':'100101101101'
};

export function eanCheckDigit(digitsWithoutCheck: string): string {
  const digits = digitsWithoutCheck.replace(/\D/g, '').split('').map(Number);
  // Standard GS1 weight: right-to-left alternating 3, 1, 3, 1...
  let sum = 0;
  for (let i = 0; i < digits.length; i++) {
    const revIdx = digits.length - 1 - i;
    sum += digits[revIdx] * (i % 2 === 0 ? 3 : 1);
  }
  return String((10 - (sum % 10)) % 10);
}

export function encodeBarcodeBits(value: string, format: 'code128' | 'ean13' | 'upca' | 'ean8' | 'code39'): { bits: string; text: string } {
  if (format === 'ean13' || format === 'upca') {
    let d = value.replace(/\D/g, '');
    const targetLen = format === 'upca' ? 11 : 12;
    d = d.padStart(targetLen, '0').slice(0, targetLen);
    const full = d + eanCheckDigit(d);
    const ean13 = format === 'upca' ? '0' + full : full;
    const parity = EAN13_PARITY[Number(ean13[0])];
    let bits = '101';
    for (let i = 1; i <= 6; i++) {
      const digit = Number(ean13[i]);
      bits += parity[i - 1] === 'L' ? EAN_L[digit] : EAN_G[digit];
    }
    bits += '01010';
    for (let i = 7; i <= 12; i++) bits += EAN_R[Number(ean13[i])];
    bits += '101';
    return { bits, text: full };
  }

  if (format === 'ean8') {
    const d = value.replace(/\D/g, '').padStart(7, '0').slice(0, 7);
    const full = d + eanCheckDigit(d);
    let bits = '101';
    for (let i = 0; i < 4; i++) bits += EAN_L[Number(full[i])];
    bits += '01010';
    for (let i = 4; i < 8; i++) bits += EAN_R[Number(full[i])];
    bits += '101';
    return { bits, text: full };
  }

  if (format === 'code39') {
    const clean = `*${value.toUpperCase().replace(/[^A-Z0-9\-. $/+%]/g, '')}*`;
    const bits = Array.from(clean, (c) => CODE39_MAP[c] || CODE39_MAP[' ']).join('0');
    return { bits, text: value.toUpperCase() };
  }

  // Code 128B
  const text = value || 'STUDENTKIT';
  const codes: number[] = [104]; // Start Code B
  for (let i = 0; i < text.length; i++) {
    const cp = text.charCodeAt(i);
    const sym = cp >= 32 && cp <= 126 ? cp - 32 : 0;
    codes.push(sym);
  }
  let checksum = codes[0];
  for (let i = 1; i < codes.length; i++) checksum += codes[i] * i;
  codes.push(checksum % 103);
  codes.push(106); // Stop

  const bits = codes
    .map((c) => {
      const widths = CODE128_PATTERNS[c];
      return Array.from(widths, (w, idx) => (idx % 2 === 0 ? '1' : '0').repeat(Number(w))).join('');
    })
    .join('');
  return { bits, text };
}

export function renderBarcodeSvg(value: string, format: 'code128' | 'ean13' | 'upca' | 'ean8' | 'code39'): string {
  const { bits, text } = encodeBarcodeBits(value, format);
  const barW = 2;
  const padX = 16;
  const width = bits.length * barW + padX * 2;
  const height = 112;
  const barH = 74;

  // Coalesce adjacent '1' bits into wider rects for crisp SVG output
  const rects: string[] = [];
  let i = 0;
  while (i < bits.length) {
    if (bits[i] === '1') {
      let j = i;
      while (j < bits.length && bits[j] === '1') j++;
      rects.push(`<rect x="${padX + i * barW}" y="12" width="${(j - i) * barW}" height="${barH}" fill="#171411"/>`);
      i = j;
    } else {
      i++;
    }
  }

  const safeText = text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] || c));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}"><rect width="100%" height="100%" fill="#ffffff"/>${rects.join('')}<text x="${width / 2}" y="${barH + 29}" text-anchor="middle" font-family="ui-monospace,monospace" font-size="14" font-weight="600" fill="#171411">${safeText}</text></svg>`;
}

// --- QR CODE MATRIX GENERATOR (ISO/IEC 18004 Byte Mode, Versions 1..10, ECC M) ---

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
})();

function gfMul(a: number, b: number): number {
  return a === 0 || b === 0 ? 0 : GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGenerator(degree: number): number[] {
  let poly = [1];
  for (let i = 0; i < degree; i++) {
    const next = new Array(poly.length + 1).fill(0);
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], GF_EXP[i]);
    }
    poly = next;
  }
  return poly;
}

function rsRemainder(data: number[], ecLen: number): number[] {
  const gen = rsGenerator(ecLen);
  const buf = [...data, ...new Array(ecLen).fill(0)];
  for (let i = 0; i < data.length; i++) {
    const factor = buf[i];
    if (factor !== 0) {
      for (let j = 0; j < gen.length; j++) buf[i + j] ^= gfMul(gen[j], factor);
    }
  }
  return buf.slice(data.length);
}

// Version 1-10 ECC Level M table: [totalCodewords, ecPerBlock, blocks] (or split blocks handled cleanly)
const QR_VER_M: { ver: number; totalDataBytes: number; ecPerBlock: number; blocks1: number; data1: number; blocks2: number; data2: number; align: number[] }[] = [
  { ver: 1, totalDataBytes: 16, ecPerBlock: 10, blocks1: 1, data1: 16, blocks2: 0, data2: 0, align: [] },
  { ver: 2, totalDataBytes: 28, ecPerBlock: 16, blocks1: 1, data1: 28, blocks2: 0, data2: 0, align: [6, 18] },
  { ver: 3, totalDataBytes: 44, ecPerBlock: 26, blocks1: 1, data1: 44, blocks2: 0, data2: 0, align: [6, 22] },
  { ver: 4, totalDataBytes: 64, ecPerBlock: 18, blocks1: 2, data1: 32, blocks2: 0, data2: 0, align: [6, 26] },
  { ver: 5, totalDataBytes: 86, ecPerBlock: 24, blocks1: 2, data1: 43, blocks2: 0, data2: 0, align: [6, 30] },
  { ver: 6, totalDataBytes: 108, ecPerBlock: 16, blocks1: 4, data1: 27, blocks2: 0, data2: 0, align: [6, 34] },
  { ver: 7, totalDataBytes: 124, ecPerBlock: 18, blocks1: 4, data1: 31, blocks2: 0, data2: 0, align: [6, 22, 38] },
  { ver: 8, totalDataBytes: 154, ecPerBlock: 22, blocks1: 2, data1: 38, blocks2: 2, data2: 39, align: [6, 24, 42] },
  { ver: 9, totalDataBytes: 182, ecPerBlock: 22, blocks1: 3, data1: 36, blocks2: 2, data2: 37, align: [6, 26, 46] },
  { ver: 10, totalDataBytes: 216, ecPerBlock: 26, blocks1: 4, data1: 43, blocks2: 1, data2: 44, align: [6, 28, 50] }
];

const QR_REMAINDER_BITS = [0, 0, 7, 7, 7, 7, 7, 0, 0, 0, 0];

export function encodeQrMatrix(text: string): boolean[][] {
  const payloadBytes = Array.from(new TextEncoder().encode(text || 'https://studentkit.in'));
  const spec =
    QR_VER_M.find((s) => {
      const charCountBits = s.ver <= 9 ? 8 : 16;
      const bitsNeeded = 4 + charCountBits + payloadBytes.length * 8;
      return Math.ceil(bitsNeeded / 8) <= s.totalDataBytes;
    }) || QR_VER_M[QR_VER_M.length - 1];

  const maxPayload = Math.min(payloadBytes.length, spec.totalDataBytes - 2);
  const trimmedBytes = payloadBytes.slice(0, maxPayload);

  // Build data bit stream (Byte mode 0100)
  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
  };
  pushBits(0b0100, 4);
  pushBits(trimmedBytes.length, spec.ver <= 9 ? 8 : 16);
  trimmedBytes.forEach((b) => pushBits(b, 8));
  const capacityBits = spec.totalDataBytes * 8;
  pushBits(0, Math.min(4, capacityBits - bits.length));
  while (bits.length % 8 !== 0) bits.push(0);

  const codewords: number[] = [];
  for (let i = 0; i < bits.length; i += 8) {
    let byte = 0;
    for (let k = 0; k < 8; k++) byte = (byte << 1) | bits[i + k];
    codewords.push(byte);
  }
  const padBytes = [0xec, 0x11];
  let pIdx = 0;
  while (codewords.length < spec.totalDataBytes) {
    codewords.push(padBytes[pIdx % 2]);
    pIdx++;
  }

  // Split blocks & interleave Data + ECC
  const dataBlocks: number[][] = [];
  const ecBlocks: number[][] = [];
  let ptr = 0;
  for (let i = 0; i < spec.blocks1; i++) {
    const blk = codewords.slice(ptr, ptr + spec.data1);
    ptr += spec.data1;
    dataBlocks.push(blk);
    ecBlocks.push(rsRemainder(blk, spec.ecPerBlock));
  }
  for (let i = 0; i < spec.blocks2; i++) {
    const blk = codewords.slice(ptr, ptr + spec.data2);
    ptr += spec.data2;
    dataBlocks.push(blk);
    ecBlocks.push(rsRemainder(blk, spec.ecPerBlock));
  }

  const finalBits: number[] = [];
  const maxDataLen = Math.max(spec.data1, spec.data2);
  for (let col = 0; col < maxDataLen; col++) {
    dataBlocks.forEach((blk) => {
      if (col < blk.length) for (let b = 7; b >= 0; b--) finalBits.push((blk[col] >>> b) & 1);
    });
  }
  for (let col = 0; col < spec.ecPerBlock; col++) {
    ecBlocks.forEach((blk) => {
      for (let b = 7; b >= 0; b--) finalBits.push((blk[col] >>> b) & 1);
    });
  }
  for (let r = 0; r < QR_REMAINDER_BITS[spec.ver]; r++) finalBits.push(0);

  // Module matrix setup
  const size = spec.ver * 4 + 17;
  const grid: (boolean | null)[][] = Array.from({ length: size }, () => Array(size).fill(null));
  const reserved: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));

  const setMod = (r: number, c: number, val: boolean) => {
    if (r < 0 || c < 0 || r >= size || c >= size) return;
    grid[r][c] = val;
    reserved[r][c] = true;
  };

  const placeFinder = (top: number, left: number) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        if (top + r < 0 || top + r >= size || left + c < 0 || left + c >= size) continue;
        const inOuter = r >= 0 && r <= 6 && c >= 0 && c <= 6;
        const isBlack =
          inOuter &&
          (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
        setMod(top + r, left + c, isBlack);
      }
    }
  };
  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);

  // Alignment patterns
  spec.align.forEach((r) => {
    spec.align.forEach((c) => {
      if (reserved[r][c]) return;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const isBlack = Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0);
          setMod(r + dr, c + dc, isBlack);
        }
      }
    });
  });

  // Timing strips + dark module + reserve format info
  for (let i = 8; i < size - 8; i++) {
    setMod(6, i, i % 2 === 0);
    setMod(i, 6, i % 2 === 0);
  }
  setMod(size - 8, 8, true);

  for (let i = 0; i < 9; i++) {
    if (!reserved[8][i]) reserved[8][i] = true;
    if (!reserved[i][8]) reserved[i][8] = true;
  }
  for (let i = 0; i < 8; i++) {
    reserved[8][size - 1 - i] = true;
    if (i < 7) reserved[size - 1 - i][8] = true;
  }
  if (spec.ver >= 7) {
    for (let i = 0; i < 6; i++) {
      for (let j = 0; j < 3; j++) {
        reserved[i][size - 11 + j] = true;
        reserved[size - 11 + j][i] = true;
      }
    }
  }

  // Place bits zigzag with Mask 0 ((r + c) % 2 === 0)
  let bitIdx = 0;
  let upward = true;
  for (let rightCol = size - 1; rightCol >= 1; rightCol -= 2) {
    if (rightCol === 6) rightCol--;
    for (let step = 0; step < size; step++) {
      const r = upward ? size - 1 - step : step;
      for (let dx = 0; dx < 2; dx++) {
        const c = rightCol - dx;
        if (!reserved[r][c]) {
          const bit = bitIdx < finalBits.length ? finalBits[bitIdx++] : 0;
          const masked = ((r + c) % 2 === 0) ? bit ^ 1 : bit;
          grid[r][c] = masked === 1;
        }
      }
    }
    upward = !upward;
  }

  // Apply Format Information (ECC M = 00, Mask 0 = 000 -> 15-bit BCH + XOR mask 0x5412 -> 0b101010000010010 -> 0x5412)
  // Exact 15-bit format sequence for (ECC=M=00, Mask=000) after BCH + 0x5412 mask = 0b101010000010010 (0x5412)
  const fmtBits = [1,0,1,0,1,0,0,0,0,0,1,0,0,1,0];
  for (let i = 0; i < 6; i++) grid[8][i] = fmtBits[i] === 1;
  grid[8][7] = fmtBits[6] === 1;
  grid[8][8] = fmtBits[7] === 1;
  grid[7][8] = fmtBits[8] === 1;
  for (let i = 9; i < 15; i++) grid[14 - i][8] = fmtBits[i] === 1;

  for (let i = 0; i < 7; i++) grid[size - 1 - i][8] = fmtBits[i] === 1;
  for (let i = 7; i < 15; i++) grid[8][size - 15 + i] = fmtBits[i] === 1;

  // Version info for v >= 7 (18-bit Golay code for v=7..10)
  const VER_INFO: Record<number, number> = { 7: 0x07c94, 8: 0x085bc, 9: 0x09a99, 10: 0x0a4d3 };
  if (spec.ver >= 7 && VER_INFO[spec.ver] !== undefined) {
    const vBits = VER_INFO[spec.ver];
    for (let i = 0; i < 18; i++) {
      const bit = ((vBits >>> i) & 1) === 1;
      const r = Math.floor(i / 3);
      const c = size - 11 + (i % 3);
      grid[r][c] = bit;
      grid[c][r] = bit;
    }
  }

  return grid.map((row) => row.map((cell) => Boolean(cell)));
}

export function renderQrSvg(text: string, fgColor = '#171411', bgColor = '#ffffff'): string {
  const matrix = encodeQrMatrix(text);
  const quiet = 4;
  const modCount = matrix.length + quiet * 2;
  const rects: string[] = [];
  for (let r = 0; r < matrix.length; r++) {
    for (let c = 0; c < matrix.length; c++) {
      if (matrix[r][c]) {
        rects.push(`<rect x="${c + quiet}" y="${r + quiet}" width="1" height="1" fill="${fgColor}"/>`);
      }
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${modCount} ${modCount}" width="320" height="320" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="${bgColor}"/>${rects.join('')}</svg>`;
}
