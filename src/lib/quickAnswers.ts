export interface QuickAnswer {
  expression: string;
  answer: string;
  label: string;
}

const LENGTH_M: Record<string, number> = {
  mm: 0.001, millimeter: 0.001, millimeters: 0.001,
  cm: 0.01, centimeter: 0.01, centimeters: 0.01,
  m: 1, meter: 1, meters: 1, metre: 1, metres: 1,
  km: 1000, kilometer: 1000, kilometers: 1000,
  in: 0.0254, inch: 0.0254, inches: 0.0254,
  ft: 0.3048, foot: 0.3048, feet: 0.3048,
  yd: 0.9144, yard: 0.9144, yards: 0.9144,
  mi: 1609.344, mile: 1609.344, miles: 1609.344
};

const MASS_G: Record<string, number> = {
  mg: 0.001, g: 1, gram: 1, grams: 1,
  kg: 1000, kilogram: 1000, kilograms: 1000,
  oz: 28.349523125, ounce: 28.349523125, ounces: 28.349523125,
  lb: 453.59237, lbs: 453.59237, pound: 453.59237, pounds: 453.59237
};

const DATA_B: Record<string, number> = {
  b: 1, byte: 1, bytes: 1,
  kb: 1024, mb: 1024 ** 2, gb: 1024 ** 3, tb: 1024 ** 4
};

const TIME_S: Record<string, number> = {
  ms: 0.001, s: 1, sec: 1, secs: 1, second: 1, seconds: 1,
  min: 60, mins: 60, minute: 60, minutes: 60,
  h: 3600, hr: 3600, hrs: 3600, hour: 3600, hours: 3600,
  d: 86400, day: 86400, days: 86400,
  wk: 604800, week: 604800, weeks: 604800
};

const SPEED_MPS: Record<string, number> = {
  'm/s': 1, 'mps': 1,
  'km/h': 1 / 3.6, 'kph': 1 / 3.6, 'kmh': 1 / 3.6,
  'mph': 0.44704, 'mi/h': 0.44704
};

function fmtNum(n: number): string {
  if (!Number.isFinite(n)) return 'NaN';
  if (Math.abs(n) > 1e12 || (Math.abs(n) > 0 && Math.abs(n) < 1e-6)) {
    return n.toExponential(4);
  }
  const rounded = Math.round(n * 1e6) / 1e6;
  return Number.isInteger(rounded) ? rounded.toLocaleString() : String(rounded);
}

// Safe recursive-descent math parser (no eval)
export function evalMathExpression(raw: string): number | null {
  const input = raw.trim().replace(/×/g, '*').replace(/÷/g, '/').replace(/,/g, '');
  if (!input || !/^[\d\sa-zA-Z.+\-*/^()%]+$/.test(input)) return null;

  let pos = 0;
  const peek = () => input[pos] || '';
  const skipWs = () => {
    while (pos < input.length && /\s/.test(input[pos])) pos++;
  };

  function parseExpr(): number {
    let left = parseTerm();
    while (true) {
      skipWs();
      const ch = peek();
      if (ch === '+') { pos++; left += parseTerm(); }
      else if (ch === '-') { pos++; left -= parseTerm(); }
      else break;
    }
    return left;
  }

  function parseTerm(): number {
    let left = parsePower();
    while (true) {
      skipWs();
      const ch = peek();
      if (ch === '*') { pos++; left *= parsePower(); }
      else if (ch === '/') { pos++; left /= parsePower(); }
      else if (ch === '%') { pos++; left %= parsePower(); }
      else break;
    }
    return left;
  }

  function parsePower(): number {
    const base = parseUnary();
    skipWs();
    if (peek() === '^') {
      pos++;
      return Math.pow(base, parsePower());
    }
    return base;
  }

  function parseUnary(): number {
    skipWs();
    if (peek() === '+') { pos++; return parseUnary(); }
    if (peek() === '-') { pos++; return -parseUnary(); }
    return parsePrimary();
  }

  function parsePrimary(): number {
    skipWs();
    if (peek() === '(') {
      pos++;
      const val = parseExpr();
      skipWs();
      if (peek() !== ')') throw new Error('Mismatched parenthesis');
      pos++;
      return val;
    }

    const rest = input.slice(pos);
    const numMatch = rest.match(/^(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/);
    if (numMatch) {
      pos += numMatch[0].length;
      return parseFloat(numMatch[0]);
    }

    const idMatch = rest.match(/^[a-zA-Z_][a-zA-Z0-9_]*/);
    if (idMatch) {
      const name = idMatch[0].toLowerCase();
      pos += idMatch[0].length;
      if (name === 'pi') return Math.PI;
      if (name === 'e') return Math.E;
      skipWs();
      if (peek() !== '(') throw new Error('Unknown identifier');
      pos++;
      const arg = parseExpr();
      skipWs();
      if (peek() !== ')') throw new Error('Expected )');
      pos++;
      switch (name) {
        case 'sqrt': return Math.sqrt(arg);
        case 'abs': return Math.abs(arg);
        case 'sin': return Math.sin(arg);
        case 'cos': return Math.cos(arg);
        case 'tan': return Math.tan(arg);
        case 'log': return Math.log10(arg);
        case 'ln': return Math.log(arg);
        case 'round': return Math.round(arg);
        case 'floor': return Math.floor(arg);
        case 'ceil': return Math.ceil(arg);
        default: throw new Error('Unknown function');
      }
    }

    throw new Error('Invalid token');
  }

  try {
    const val = parseExpr();
    skipWs();
    if (pos !== input.length || !Number.isFinite(val)) return null;
    return val;
  } catch {
    return null;
  }
}

function convertTemp(val: number, from: string, to: string): number | null {
  const norm = (s: string) => {
    const k = s.toLowerCase().replace(/^°/, '');
    if (k === 'c' || k === 'celsius') return 'c';
    if (k === 'f' || k === 'fahrenheit') return 'f';
    if (k === 'k' || k === 'kelvin') return 'k';
    return null;
  };
  const a = norm(from);
  const b = norm(to);
  if (!a || !b) return null;
  const c = a === 'c' ? val : a === 'f' ? (val - 32) * (5 / 9) : val - 273.15;
  return b === 'c' ? c : b === 'f' ? c * (9 / 5) + 32 : c + 273.15;
}

export function evaluateQuickQuery(rawQuery: string): QuickAnswer | null {
  const q = rawQuery.trim();
  if (!q || q.length > 90) return null;

  // 1. Hex <-> RGB color lookup
  const hexMatch = q.match(/^#?([0-9a-fA-F]{6})(?:\s+(?:to|in)\s+rgb)?$/);
  if (hexMatch && (q.startsWith('#') || /\brgb\b/i.test(q))) {
    const hex = hexMatch[1];
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return {
      expression: `#${hex.toUpperCase()}`,
      answer: `rgb(${r}, ${g}, ${b})`,
      label: 'Color Conversion'
    };
  }

  const rgbMatch = q.match(/^rgb\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)(?:\s+(?:to|in)\s+hex)?$/i);
  if (rgbMatch) {
    const [r, g, b] = [Number(rgbMatch[1]), Number(rgbMatch[2]), Number(rgbMatch[3])].map((n) => Math.max(0, Math.min(255, n)));
    const hex = '#' + [r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('').toUpperCase();
    return { expression: `rgb(${r}, ${g}, ${b})`, answer: hex, label: 'Color Conversion' };
  }

  // 2. Number bases (255 to hex / bin, 0xff to dec)
  const decToBase = q.match(/^(-?\d+)\s+(?:to|in)\s+(hex|bin|binary|oct|octal)$/i);
  if (decToBase) {
    const n = parseInt(decToBase[1], 10);
    const target = decToBase[2].toLowerCase();
    if (target.startsWith('hex')) return { expression: `${n} (dec)`, answer: `0x${n.toString(16).toUpperCase()}`, label: 'Base Converter' };
    if (target.startsWith('bin')) return { expression: `${n} (dec)`, answer: `0b${n.toString(2)}`, label: 'Base Converter' };
    if (target.startsWith('oct')) return { expression: `${n} (dec)`, answer: `0o${n.toString(8)}`, label: 'Base Converter' };
  }

  const prefMatch = q.match(/^(0x[0-9a-fA-F]+|0b[01]+)(?:\s+(?:to|in)\s+dec)?$/i);
  if (prefMatch) {
    const val = Number(prefMatch[1]);
    if (Number.isFinite(val)) return { expression: prefMatch[1], answer: val.toLocaleString(), label: 'Base Converter' };
  }

  // 3. Percentages: "18% of 450", "450 + 18%", "450 - 20%"
  const pctOf = q.match(/^([-+]?\d*\.?\d+)\s*%\s+of\s+([-+]?\d*\.?\d+)$/i);
  if (pctOf) {
    const pct = parseFloat(pctOf[1]);
    const base = parseFloat(pctOf[2]);
    return { expression: `${pct}% of ${base}`, answer: fmtNum((pct / 100) * base), label: 'Percentage' };
  }

  const pctShift = q.match(/^([-+]?\d*\.?\d+)\s*([+-])\s*([-+]?\d*\.?\d+)\s*%$/);
  if (pctShift) {
    const base = parseFloat(pctShift[1]);
    const pct = parseFloat(pctShift[3]);
    const res = pctShift[2] === '+' ? base * (1 + pct / 100) : base * (1 - pct / 100);
    return { expression: `${base} ${pctShift[2]} ${pct}%`, answer: fmtNum(res), label: 'Percentage' };
  }

  // 4. Unit Conversions: "25 km to miles", "72 f to c"
  const conv = q.match(/^([-+]?\d*\.?\d+)\s*([a-zA-Z°/]+)\s+(?:to|in|into)\s+([a-zA-Z°/]+)$/i);
  if (conv) {
    const val = parseFloat(conv[1]);
    const from = conv[2].toLowerCase();
    const to = conv[3].toLowerCase();

    const tempRes = convertTemp(val, from, to);
    if (tempRes !== null) {
      return { expression: `${val} ${conv[2]}`, answer: `${fmtNum(tempRes)} °${to[0].toUpperCase()}`, label: 'Temperature' };
    }

    const tables: [Record<string, number>, string][] = [
      [LENGTH_M, 'Length'],
      [MASS_G, 'Mass'],
      [DATA_B, 'Data Size'],
      [TIME_S, 'Time'],
      [SPEED_MPS, 'Speed']
    ];
    for (const [table, label] of tables) {
      if (from in table && to in table) {
        const res = (val * table[from]) / table[to];
        return { expression: `${val} ${conv[2]}`, answer: `${fmtNum(res)} ${conv[3]}`, label };
      }
    }
  }

  // 5. Direct Arithmetic / Math expression (require operator or function call so plain numbers don't trigger)
  if (/[+\-*/^%()]|\b(?:sqrt|sin|cos|tan|log|ln|abs|round|floor|ceil|pi)\b/i.test(q)) {
    const res = evalMathExpression(q);
    if (res !== null) {
      return { expression: q, answer: fmtNum(res), label: 'Quick Calc' };
    }
  }

  return null;
}
