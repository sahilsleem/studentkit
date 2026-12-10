/**
 * Text encodings, ciphers, case transforms, XML/HTML/CSS/SQL formatters & minifiers.
 */

const BASE32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

const MORSE_MAP: Record<string, string> = {
  A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---',
  K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-',
  U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..',
  '0': '-----', '1': '.----', '2': '..---', '3': '...--', '4': '....-',
  '5': '.....', '6': '-....', '7': '--...', '8': '---..', '9': '----.',
  '.': '.-.-.-', ',': '--..--', '?': '..--..', '/': '-..-.', '-': '-....-', '@': '.--.-.'
};
const MORSE_REV: Record<string, string> = Object.fromEntries(Object.entries(MORSE_MAP).map(([k, v]) => [v, k]));

export function utf8ToBase64(text: string, urlSafe = false): string {
  const bytes = new TextEncoder().encode(text);
  let bin = '';
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  const b64 = btoa(bin);
  return urlSafe ? b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '') : b64;
}

export function base64ToUtf8(b64: string): string {
  let clean = b64.trim().replace(/^data:[^;]+;base64,/, '').replace(/-/g, '+').replace(/_/g, '/');
  while (clean.length % 4) clean += '=';
  const bin = atob(clean);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

export function encodeBase32(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let bits = 0;
  let value = 0;
  let out = '';
  for (const byte of bytes) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      out += BASE32_ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) out += BASE32_ALPHABET[(value << (5 - bits)) & 31];
  while (out.length % 8 !== 0) out += '=';
  return out;
}

export function decodeBase32(input: string): Uint8Array {
  const clean = input.toUpperCase().replace(/[^A-Z2-7]/g, '');
  let bits = 0;
  let value = 0;
  const out: number[] = [];
  for (const ch of clean) {
    const idx = BASE32_ALPHABET.indexOf(ch);
    if (idx < 0) continue;
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      out.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  return new Uint8Array(out);
}

export function encodeHex(text: string, sep = ' '): string {
  return Array.from(new TextEncoder().encode(text))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join(sep);
}

export function decodeHex(hexStr: string): string {
  const clean = hexStr.replace(/[^0-9a-fA-F]/g, '');
  if (clean.length % 2 !== 0) throw new Error('Hex string must have an even number of digits.');
  const bytes = new Uint8Array(clean.length / 2);
  for (let i = 0; i < bytes.length; i++) bytes[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  return new TextDecoder().decode(bytes);
}

export function encodeBinary(text: string): string {
  return Array.from(new TextEncoder().encode(text))
    .map((b) => b.toString(2).padStart(8, '0'))
    .join(' ');
}

export function decodeBinary(binStr: string): string {
  const tokens = binStr.trim().split(/[\s,]+/).filter(Boolean);
  const bytes = new Uint8Array(tokens.map((t) => {
    if (!/^[01]{1,8}$/.test(t)) throw new Error(`Invalid binary byte: ${t}`);
    return parseInt(t, 2);
  }));
  return new TextDecoder().decode(bytes);
}

export function encodeOctal(text: string): string {
  return Array.from(new TextEncoder().encode(text))
    .map((b) => b.toString(8).padStart(3, '0'))
    .join(' ');
}

export function decodeOctal(octStr: string): string {
  const tokens = octStr.trim().split(/[\s,]+/).filter(Boolean);
  const bytes = new Uint8Array(tokens.map((t) => {
    if (!/^[0-7]{1,3}$/.test(t)) throw new Error(`Invalid octal byte: ${t}`);
    return parseInt(t, 8);
  }));
  return new TextDecoder().decode(bytes);
}

export function rot13(text: string): string {
  return text.replace(/[a-zA-Z]/g, (c) => {
    const base = c <= 'Z' ? 65 : 97;
    return String.fromCharCode(((c.charCodeAt(0) - base + 13) % 26) + base);
  });
}

export function textToMorse(text: string): string {
  return text
    .toUpperCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => Array.from(word).map((ch) => MORSE_MAP[ch] || ch).join(' '))
    .join(' / ');
}

export function morseToText(morse: string): string {
  return morse
    .trim()
    .split(/\s*\/\s*/)
    .map((word) => word.trim().split(/\s+/).map((sym) => MORSE_REV[sym] || sym).join(''))
    .join(' ');
}

export function encodeHtmlEntities(text: string): string {
  return text.replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] || c)
  );
}

export function decodeHtmlEntities(html: string): string {
  const named: Record<string, string> = {
    '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&apos;': "'", '&nbsp;': ' '
  };
  return html
    .replace(/&(?:amp|lt|gt|quot|#39|apos|nbsp);/gi, (m) => named[m.toLowerCase()] || m)
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)));
}

export function splitIdentifierWords(text: string): string[] {
  return text
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean);
}

export function convertCaseBySlug(text: string, slug: string): string {
  const lines = text.split(/\r?\n/);
  const perLine = (fn: (s: string) => string) => lines.map(fn).join('\n');

  switch (slug) {
    case 'camel-case':
      return perLine((l) => {
        const w = splitIdentifierWords(l);
        return w.map((x, i) => (i === 0 ? x.toLowerCase() : x.charAt(0).toUpperCase() + x.slice(1).toLowerCase())).join('');
      });
    case 'pascal-case':
      return perLine((l) => splitIdentifierWords(l).map((x) => x.charAt(0).toUpperCase() + x.slice(1).toLowerCase()).join(''));
    case 'snake-case':
      return perLine((l) => splitIdentifierWords(l).map((x) => x.toLowerCase()).join('_'));
    case 'kebab-case':
    case 'slug-generator':
      return perLine((l) => splitIdentifierWords(l).map((x) => x.toLowerCase()).join('-'));
    case 'constant-case':
      return perLine((l) => splitIdentifierWords(l).map((x) => x.toUpperCase()).join('_'));
    case 'dot-case':
      return perLine((l) => splitIdentifierWords(l).map((x) => x.toLowerCase()).join('.'));
    case 'path-case':
      return perLine((l) => splitIdentifierWords(l).map((x) => x.toLowerCase()).join('/'));
    case 'lowercase':
      return text.toLowerCase();
    case 'uppercase':
      return text.toUpperCase();
    case 'title-case':
      return text.replace(/\b\w+/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
    case 'sentence-case':
      return text.toLowerCase().replace(/(^\s*|[.!?]\s+)([a-z])/g, (_, pre, ch) => pre + ch.toUpperCase());
    default:
      return text;
  }
}

export function formatSql(sql: string): string {
  const keywords = [
    'SELECT', 'FROM', 'WHERE', 'INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL JOIN', 'JOIN',
    'ON', 'GROUP BY', 'HAVING', 'ORDER BY', 'LIMIT', 'OFFSET', 'INSERT INTO', 'VALUES',
    'UPDATE', 'SET', 'DELETE FROM', 'CREATE TABLE', 'AND', 'OR', 'UNION', 'CASE', 'WHEN', 'THEN', 'ELSE', 'END'
  ];
  let out = sql.replace(/\s+/g, ' ').trim();
  keywords
    .sort((a, b) => b.length - a.length)
    .forEach((kw) => {
      const re = new RegExp(`\\b${kw.replace(/ /g, '\\s+')}\\b`, 'gi');
      if (['AND', 'OR'].includes(kw)) out = out.replace(re, `\n  ${kw}`);
      else out = out.replace(re, `\n${kw}`);
    });
  return out.replace(/,\s*/g, ',\n  ').trim();
}

export function minifySql(sql: string): string {
  return sql
    .replace(/--.*$/gm, '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function formatXmlOrHtml(markup: string, isHtml = false): string {
  const cleaned = markup.replace(/>\s+</g, '><').trim();
  if (!cleaned) return '';
  const tokens = cleaned.replace(/(>)(<)(\/*)/g, '$1\n$2$3').split('\n');
  const voids = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
  let indent = 0;
  return tokens
    .map((tok) => {
      if (tok.startsWith('</')) indent = Math.max(0, indent - 1);
      const line = `${'  '.repeat(indent)}${tok}`;
      const openMatch = tok.match(/^<([a-zA-Z0-9:-]+)/);
      const isClosing = tok.startsWith('</');
      const isSelfClose = tok.endsWith('/>') || tok.startsWith('<?') || tok.startsWith('<!');
      const isVoid = isHtml && openMatch && voids.has(openMatch[1].toLowerCase());
      const hasInlineClose = openMatch && tok.includes(`</${openMatch[1]}>`);
      if (!isClosing && !isSelfClose && !isVoid && !hasInlineClose && tok.startsWith('<')) {
        indent++;
      }
      return line;
    })
    .join('\n');
}

export function minifyHtml(html: string): string {
  return html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/>\s+</g, '><')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function formatCss(css: string): string {
  return css
    .replace(/\s+/g, ' ')
    .replace(/\s*\{\s*/g, ' {\n  ')
    .replace(/;\s*/g, ';\n  ')
    .replace(/\s*\}\s*/g, '\n}\n\n')
    .replace(/\n  \n\}/g, '\n}')
    .trim();
}

export function minifyCss(css: string): string {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{}:;,>+~])\s*/g, '$1')
    .replace(/;}/g, '}')
    .trim();
}
