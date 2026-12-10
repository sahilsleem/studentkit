/**
 * Pure TypeScript RFC 4180 CSV / delimited text parser, profiler, and serializer.
 */

export interface CsvParseResult {
  headers: string[];
  rows: string[][];
  delimiter: string;
  raggedRows: { rowNumber: number; expected: number; actual: number }[];
  duplicateHeaders: string[];
  unclosedQuote: boolean;
}

export interface ColumnProfile {
  name: string;
  index: number;
  type: 'number' | 'boolean' | 'date' | 'string' | 'empty';
  total: number;
  nonEmpty: number;
  missing: number;
  missingPct: number;
  unique: number;
  min?: number;
  max?: number;
  mean?: number;
  median?: number;
  stdDev?: number;
  outliers?: number;
  topValues: { value: string; count: number }[];
}

export function detectDelimiter(text: string): string {
  const sampleLines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
    .slice(0, 8);
  if (!sampleLines.length) return ',';

  const candidates = [',', '\t', ';', '|'];
  let best = ',';
  let bestScore = -1;

  for (const delim of candidates) {
    const counts = sampleLines.map((line) => {
      let count = 0;
      let inQuotes = false;
      for (let i = 0; i < line.length; i++) {
        if (line[i] === '"') inQuotes = !inQuotes;
        else if (!inQuotes && line[i] === delim) count++;
      }
      return count;
    });
    const nonZero = counts.filter((c) => c > 0);
    if (!nonZero.length) continue;
    const consistency = counts.every((c) => c === counts[0]) ? 10 : 1;
    const score = nonZero.reduce((a, b) => a + b, 0) * consistency;
    if (score > bestScore) {
      bestScore = score;
      best = delim;
    }
  }
  return best;
}

export function parseCsv(
  rawText: string,
  delimiter?: string,
  options?: { trimCells?: boolean; skipEmptyRows?: boolean }
): CsvParseResult {
  const text = rawText.replace(/^\uFEFF/, '');
  const delim = delimiter === 'auto' || !delimiter ? detectDelimiter(text) : delimiter;
  const trimCells = options?.trimCells ?? false;
  const skipEmpty = options?.skipEmptyRows ?? true;

  const matrix: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"' && cell.length === 0) {
      inQuotes = true;
    } else if (ch === delim) {
      row.push(trimCells ? cell.trim() : cell);
      cell = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(trimCells ? cell.trim() : cell);
      matrix.push(row);
      row = [];
      cell = '';
      i++;
    } else if (ch === '\n' || ch === '\r') {
      row.push(trimCells ? cell.trim() : cell);
      matrix.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(trimCells ? cell.trim() : cell);
    matrix.push(row);
  }

  const filtered = skipEmpty
    ? matrix.filter((r) => r.length > 1 || (r.length === 1 && r[0].trim() !== ''))
    : matrix;

  if (!filtered.length) {
    return {
      headers: [],
      rows: [],
      delimiter: delim,
      raggedRows: [],
      duplicateHeaders: [],
      unclosedQuote: inQuotes
    };
  }

  const headers = filtered[0].map((h, i) => (h.trim() ? h.trim() : `Column_${i + 1}`));
  const seen = new Set<string>();
  const duplicateHeaders: string[] = [];
  headers.forEach((h) => {
    const key = h.toLowerCase();
    if (seen.has(key) && !duplicateHeaders.includes(h)) duplicateHeaders.push(h);
    seen.add(key);
  });

  const rows = filtered.slice(1);
  const raggedRows: { rowNumber: number; expected: number; actual: number }[] = [];
  rows.forEach((r, idx) => {
    if (r.length !== headers.length) {
      raggedRows.push({ rowNumber: idx + 2, expected: headers.length, actual: r.length });
    }
  });

  return { headers, rows, delimiter: delim, raggedRows, duplicateHeaders, unclosedQuote: inQuotes };
}

export function serializeCsv(
  headers: string[],
  rows: string[][],
  delimiter = ',',
  quoteAll = false
): string {
  const escCell = (val: string) => {
    const s = val ?? '';
    if (quoteAll || s.includes(delimiter) || s.includes('"') || s.includes('\n') || s.includes('\r')) {
      return `"${s.replace(/"/g, '""')}"`;
    }
    return s;
  };
  const lines = [headers.map(escCell).join(delimiter)];
  for (const r of rows) {
    const padded = headers.map((_, idx) => escCell(r[idx] ?? ''));
    lines.push(padded.join(delimiter));
  }
  return lines.join('\n');
}

export function profileCsv(headers: string[], rows: string[][]): ColumnProfile[] {
  return headers.map((name, index) => {
    const rawVals = rows.map((r) => (r[index] ?? '').trim());
    const nonEmptyVals = rawVals.filter((v) => v !== '');
    const missing = rawVals.length - nonEmptyVals.length;
    const freq = new Map<string, number>();
    nonEmptyVals.forEach((v) => freq.set(v, (freq.get(v) || 0) + 1));

    const nums = nonEmptyVals.map((v) => Number(v));
    const isNumeric = nonEmptyVals.length > 0 && nums.every((n) => !Number.isNaN(n) && Number.isFinite(n));
    const isBoolean =
      nonEmptyVals.length > 0 &&
      nonEmptyVals.every((v) => ['true', 'false', 'yes', 'no', '0', '1'].includes(v.toLowerCase()));
    const isDate =
      !isNumeric &&
      nonEmptyVals.length > 0 &&
      nonEmptyVals.every((v) => /\d{4}[-/]\d{1,2}[-/]\d{1,2}|\d{1,2}[-/]\d{1,2}[-/]\d{2,4}/.test(v) && !Number.isNaN(Date.parse(v)));

    let type: ColumnProfile['type'] = 'empty';
    if (nonEmptyVals.length > 0) {
      type = isNumeric ? 'number' : isBoolean ? 'boolean' : isDate ? 'date' : 'string';
    }

    const profile: ColumnProfile = {
      name,
      index,
      type,
      total: rawVals.length,
      nonEmpty: nonEmptyVals.length,
      missing,
      missingPct: rawVals.length ? Math.round((missing / rawVals.length) * 1000) / 10 : 0,
      unique: freq.size,
      topValues: Array.from(freq.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([value, count]) => ({ value, count }))
    };

    if (isNumeric && nums.length > 0) {
      const sorted = [...nums].sort((a, b) => a - b);
      const sum = nums.reduce((a, b) => a + b, 0);
      const mean = sum / nums.length;
      const mid = Math.floor(sorted.length / 2);
      const median = sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
      const variance = nums.reduce((acc, n) => acc + (n - mean) ** 2, 0) / nums.length;
      const q1 = sorted[Math.floor((sorted.length - 1) * 0.25)];
      const q3 = sorted[Math.floor((sorted.length - 1) * 0.75)];
      const iqr = q3 - q1;
      const outliers = sorted.filter((n) => n < q1 - 1.5 * iqr || n > q3 + 1.5 * iqr).length;

      profile.min = sorted[0];
      profile.max = sorted[sorted.length - 1];
      profile.mean = Number(mean.toFixed(4));
      profile.median = Number(median.toFixed(4));
      profile.stdDev = Number(Math.sqrt(variance).toFixed(4));
      profile.outliers = outliers;
    }

    return profile;
  });
}

export function normalizeSqlIdent(name: string, dialect: 'postgres' | 'mysql' | 'sqlite'): string {
  const clean = name.trim().replace(/[^a-zA-Z0-9_]/g, '_') || 'col';
  if (dialect === 'mysql') return `\`${clean}\``;
  return `"${clean}"`;
}

export function rowsToSql(
  tableName: string,
  headers: string[],
  rows: unknown[][],
  options: { dialect: 'postgres' | 'mysql' | 'sqlite'; includeCreate: boolean; batchSize?: number }
): string {
  if (!headers.length) return '';
  const { dialect, includeCreate, batchSize = 50 } = options;
  const tbl = normalizeSqlIdent(tableName || 'dataset', dialect);
  const cols = headers.map((h) => normalizeSqlIdent(h, dialect));
  const out: string[] = [];

  if (includeCreate) {
    const colDefs = headers.map((h, i) => {
      const colVals = rows.map((r) => r[i]).filter((v) => v !== null && v !== undefined && String(v).trim() !== '');
      let sqlType = 'TEXT';
      if (colVals.length > 0) {
        const asStrings = colVals.map((v) => String(v).trim());
        if (asStrings.every((s) => /^-?\d+$/.test(s))) sqlType = 'INTEGER';
        else if (asStrings.every((s) => /^-?\d+(?:\.\d+)?$/.test(s))) sqlType = dialect === 'postgres' ? 'DOUBLE PRECISION' : 'REAL';
        else if (asStrings.every((s) => ['true', 'false'].includes(s.toLowerCase()))) sqlType = 'BOOLEAN';
      }
      return `  ${normalizeSqlIdent(h, dialect)} ${sqlType}`;
    });
    out.push(`CREATE TABLE IF NOT EXISTS ${tbl} (\n${colDefs.join(',\n')}\n);\n`);
  }

  const fmtVal = (v: unknown): string => {
    if (v === null || v === undefined) return 'NULL';
    if (typeof v === 'number' && Number.isFinite(v)) return String(v);
    if (typeof v === 'boolean') return v ? 'TRUE' : 'FALSE';
    const s = String(v).trim();
    if (s === '') return 'NULL';
    if (/^-?\d+(?:\.\d+)?$/.test(s) && !/^0\d+/.test(s)) return s;
    if (s.toLowerCase() === 'true') return 'TRUE';
    if (s.toLowerCase() === 'false') return 'FALSE';
    return `'${s.replace(/'/g, "''")}'`;
  };

  for (let start = 0; start < rows.length; start += batchSize) {
    const chunk = rows.slice(start, start + batchSize);
    const tuples = chunk.map((r) => `(${headers.map((_, i) => fmtVal(r[i])).join(', ')})`);
    out.push(`INSERT INTO ${tbl} (${cols.join(', ')}) VALUES\n  ${tuples.join(',\n  ')};`);
  }

  return out.join('\n\n');
}
