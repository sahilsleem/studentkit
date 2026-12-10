/**
 * Pure TypeScript JSON, JSONPath, JSON Schema, TypeScript, and YAML conversion utilities.
 */

export interface JsonValidationResult {
  valid: boolean;
  data?: unknown;
  error?: string;
  line?: number;
  column?: number;
  snippet?: string;
}

export function validateJsonWithLocation(raw: string): JsonValidationResult {
  if (!raw.trim()) {
    return { valid: false, error: 'Input is empty.', line: 1, column: 1 };
  }
  try {
    const data = JSON.parse(raw);
    return { valid: true, data };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    let line: number | undefined;
    let column: number | undefined;

    const lcMatch = msg.match(/line\s+(\d+)\s+column\s+(\d+)/i);
    if (lcMatch) {
      line = Number(lcMatch[1]);
      column = Number(lcMatch[2]);
    } else {
      const posMatch = msg.match(/position\s+(\d+)/i);
      if (posMatch) {
        const pos = Math.min(raw.length, Number(posMatch[1]));
        const slice = raw.slice(0, pos);
        const lines = slice.split(/\r?\n/);
        line = lines.length;
        column = lines[lines.length - 1].length + 1;
      }
    }

    let snippet = '';
    if (line !== undefined) {
      const allLines = raw.split(/\r?\n/);
      const target = allLines[line - 1] ?? '';
      const pointer = ' '.repeat(Math.max(0, (column || 1) - 1)) + '^';
      snippet = `${line} | ${target}\n${' '.repeat(String(line).length)} | ${pointer}`;
    }
    return { valid: false, error: msg, line, column, snippet };
  }
}

export function sortJsonKeys(value: unknown, desc = false): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => sortJsonKeys(item, desc));
  }
  if (value !== null && typeof value === 'object') {
    const obj = value as Record<string, unknown>;
    const keys = Object.keys(obj).sort((a, b) => (desc ? b.localeCompare(a) : a.localeCompare(b)));
    const out: Record<string, unknown> = {};
    for (const k of keys) {
      out[k] = sortJsonKeys(obj[k], desc);
    }
    return out;
  }
  return value;
}

export function flattenJson(
  value: unknown,
  separator = '.',
  prefix = '',
  out: Record<string, unknown> = {}
): Record<string, unknown> {
  if (value === null || typeof value !== 'object') {
    if (prefix) out[prefix] = value;
    else out['value'] = value;
    return out;
  }
  if (Array.isArray(value)) {
    if (value.length === 0 && prefix) {
      out[prefix] = [];
      return out;
    }
    value.forEach((item, idx) => {
      const key = prefix ? `${prefix}${separator}${idx}` : String(idx);
      flattenJson(item, separator, key, out);
    });
    return out;
  }
  const entries = Object.entries(value as Record<string, unknown>);
  if (entries.length === 0 && prefix) {
    out[prefix] = {};
    return out;
  }
  for (const [k, v] of entries) {
    const key = prefix ? `${prefix}${separator}${k}` : k;
    flattenJson(v, separator, key, out);
  }
  return out;
}

export function unflattenJson(flat: Record<string, unknown>, separator = '.'): unknown {
  const root: Record<string, unknown> = {};
  for (const [compoundKey, val] of Object.entries(flat)) {
    const parts = compoundKey.split(separator);
    let curr: Record<string, unknown> | unknown[] = root;
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      const isLast = i === parts.length - 1;
      const nextIsIndex = !isLast && /^\d+$/.test(parts[i + 1]);
      if (isLast) {
        (curr as Record<string, unknown>)[part] = val;
      } else {
        const container = curr as Record<string, unknown>;
        if (container[part] === undefined || typeof container[part] !== 'object' || container[part] === null) {
          container[part] = nextIsIndex ? [] : {};
        }
        curr = container[part] as Record<string, unknown> | unknown[];
      }
    }
  }
  return root;
}

export interface JsonDiffEntry {
  type: 'added' | 'removed' | 'changed';
  path: string;
  left?: unknown;
  right?: unknown;
}

export function diffJson(left: unknown, right: unknown, path = '$', out: JsonDiffEntry[] = []): JsonDiffEntry[] {
  if (left === right) return out;
  if (left === null || right === null || typeof left !== 'object' || typeof right !== 'object') {
    out.push({ type: 'changed', path, left, right });
    return out;
  }
  const leftArr = Array.isArray(left);
  const rightArr = Array.isArray(right);
  if (leftArr !== rightArr) {
    out.push({ type: 'changed', path, left, right });
    return out;
  }
  if (leftArr && rightArr) {
    const maxLen = Math.max(left.length, right.length);
    for (let i = 0; i < maxLen; i++) {
      const p = `${path}[${i}]`;
      if (i >= left.length) out.push({ type: 'added', path: p, right: right[i] });
      else if (i >= right.length) out.push({ type: 'removed', path: p, left: left[i] });
      else diffJson(left[i], right[i], p, out);
    }
    return out;
  }

  const lObj = left as Record<string, unknown>;
  const rObj = right as Record<string, unknown>;
  const keys = Array.from(new Set([...Object.keys(lObj), ...Object.keys(rObj)])).sort();
  for (const k of keys) {
    const p = /^[a-zA-Z_$][\w$]*$/.test(k) ? `${path}.${k}` : `${path}["${k}"]`;
    if (!(k in lObj)) out.push({ type: 'added', path: p, right: rObj[k] });
    else if (!(k in rObj)) out.push({ type: 'removed', path: p, left: lObj[k] });
    else diffJson(lObj[k], rObj[k], p, out);
  }
  return out;
}

function detectStringFormat(s: string): string | undefined {
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(s)) return 'date-time';
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return 'date';
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)) return 'email';
  if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s)) return 'uuid';
  if (/^https?:\/\/\S+$/.test(s)) return 'uri';
  return undefined;
}

export function inferJsonSchema(value: unknown, title = 'Root', markRequired = true): Record<string, unknown> {
  const inferNode = (v: unknown): Record<string, unknown> => {
    if (v === null) return { type: 'null' };
    if (typeof v === 'boolean') return { type: 'boolean' };
    if (typeof v === 'number') return { type: Number.isInteger(v) ? 'integer' : 'number' };
    if (typeof v === 'string') {
      const fmt = detectStringFormat(v);
      return fmt ? { type: 'string', format: fmt } : { type: 'string' };
    }
    if (Array.isArray(v)) {
      if (v.length === 0) return { type: 'array', items: {} };
      const firstSchema = inferNode(v[0]);
      // Merge object keys if array of objects
      if (firstSchema.type === 'object') {
        const mergedProps: Record<string, Record<string, unknown>> = {};
        const keyCounts = new Map<string, number>();
        v.forEach((item) => {
          if (item && typeof item === 'object' && !Array.isArray(item)) {
            Object.entries(item as Record<string, unknown>).forEach(([k, val]) => {
              keyCounts.set(k, (keyCounts.get(k) || 0) + 1);
              if (!mergedProps[k]) mergedProps[k] = inferNode(val);
            });
          }
        });
        const req = markRequired
          ? Array.from(keyCounts.entries())
              .filter(([, count]) => count === v.length)
              .map(([k]) => k)
          : [];
        return {
          type: 'array',
          items: {
            type: 'object',
            properties: mergedProps,
            ...(req.length ? { required: req } : {})
          }
        };
      }
      return { type: 'array', items: firstSchema };
    }
    const obj = v as Record<string, unknown>;
    const props: Record<string, unknown> = {};
    const keys = Object.keys(obj);
    for (const k of keys) props[k] = inferNode(obj[k]);
    return {
      type: 'object',
      properties: props,
      ...(markRequired && keys.length ? { required: keys } : {})
    };
  };

  return {
    $schema: 'https://json-schema.org/draft/2020-12/schema',
    title,
    ...inferNode(value)
  };
}

function toPascal(name: string): string {
  const parts = name.replace(/[^a-zA-Z0-9]+/g, ' ').trim().split(/\s+/);
  return parts.map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join('') || 'Item';
}

export function jsonToTypeScript(value: unknown, rootName = 'Root', exportTypes = true): string {
  const interfaces: string[] = [];
  const prefix = exportTypes ? 'export ' : '';

  const buildType = (val: unknown, nameHint: string): string => {
    if (val === null) return 'null';
    if (typeof val === 'string') return 'string';
    if (typeof val === 'number') return 'number';
    if (typeof val === 'boolean') return 'boolean';
    if (Array.isArray(val)) {
      if (val.length === 0) return 'unknown[]';
      const firstObj = val.every((x) => x !== null && typeof x === 'object' && !Array.isArray(x));
      if (firstObj) {
        const merged: Record<string, unknown[]> = {};
        for (const item of val) {
          for (const [k, v] of Object.entries(item as Record<string, unknown>)) {
            if (!merged[k]) merged[k] = [];
            merged[k].push(v);
          }
        }
        const ifaceName = toPascal(nameHint);
        const lines = Object.entries(merged).map(([k, vals]) => {
          const opt = vals.length < val.length ? '?' : '';
          const types = Array.from(new Set(vals.map((v) => buildType(v, k))));
          const safeKey = /^[a-zA-Z_$][\w$]*$/.test(k) ? k : `"${k}"`;
          return `  ${safeKey}${opt}: ${types.join(' | ')};`;
        });
        interfaces.push(`${prefix}interface ${ifaceName} {\n${lines.join('\n')}\n}`);
        return `${ifaceName}[]`;
      }
      const elemTypes = Array.from(new Set(val.map((x) => buildType(x, nameHint))));
      return elemTypes.length === 1 ? `${elemTypes[0]}[]` : `(${elemTypes.join(' | ')})[]`;
    }
    const obj = val as Record<string, unknown>;
    const ifaceName = toPascal(nameHint);
    const lines = Object.entries(obj).map(([k, v]) => {
      const safeKey = /^[a-zA-Z_$][\w$]*$/.test(k) ? k : `"${k}"`;
      return `  ${safeKey}: ${buildType(v, k)};`;
    });
    interfaces.push(`${prefix}interface ${ifaceName} {\n${lines.join('\n')}\n}`);
    return ifaceName;
  };

  const rootType = buildType(value, rootName);
  if (Array.isArray(value) && interfaces.length === 0) {
    return `${prefix}type ${toPascal(rootName)} = ${rootType};`;
  }
  if (Array.isArray(value)) {
    interfaces.push(`${prefix}type ${toPascal(rootName)}List = ${rootType};`);
  }
  return interfaces.reverse().join('\n\n');
}

export function jsonToTabular(data: unknown): { headers: string[]; rows: string[][] } {
  const arr = Array.isArray(data) ? data : [data];
  if (!arr.length) return { headers: [], rows: [] };

  const flattened = arr.map((item) => {
    if (item !== null && typeof item === 'object') {
      return flattenJson(item, '.');
    }
    return { value: item };
  });

  const headers: string[] = [];
  const seen = new Set<string>();
  for (const row of flattened) {
    for (const key of Object.keys(row)) {
      if (!seen.has(key)) {
        seen.add(key);
        headers.push(key);
      }
    }
  }

  const rows = flattened.map((obj) =>
    headers.map((h) => {
      const v = obj[h];
      if (v === null || v === undefined) return '';
      if (typeof v === 'object') return JSON.stringify(v);
      return String(v);
    })
  );

  return { headers, rows };
}

function collectRecursive(node: unknown, key?: string): unknown[] {
  const out: unknown[] = [];
  const visit = (cur: unknown) => {
    if (cur === null || typeof cur !== 'object') return;
    if (Array.isArray(cur)) {
      if (!key) out.push(...cur);
      cur.forEach(visit);
    } else {
      const obj = cur as Record<string, unknown>;
      if (key) {
        if (key in obj) out.push(obj[key]);
      } else {
        out.push(...Object.values(obj));
      }
      Object.values(obj).forEach(visit);
    }
  };
  visit(node);
  return out;
}

function evalFilter(item: unknown, expr: string): boolean {
  if (item === null || typeof item !== 'object') return false;
  const obj = item as Record<string, unknown>;
  // Handle @.prop op val or @.prop
  const cmp = expr.match(/^@\.([a-zA-Z0-9_.-]+)\s*(==|!=|>=|<=|>|<)\s*(.+)$/);
  if (cmp) {
    const [, propPath, op, rawRight] = cmp;
    let left: unknown = obj;
    for (const seg of propPath.split('.')) {
      if (left && typeof left === 'object' && seg in (left as Record<string, unknown>)) {
        left = (left as Record<string, unknown>)[seg];
      } else {
        left = undefined;
        break;
      }
    }
    let right: unknown = rawRight.trim();
    if ((right as string).startsWith('"') || (right as string).startsWith("'")) {
      right = (right as string).slice(1, -1);
    } else if (right === 'true') right = true;
    else if (right === 'false') right = false;
    else if (right === 'null') right = null;
    else if (!Number.isNaN(Number(right))) right = Number(right);

    switch (op) {
      case '==': return left == right; // eslint-disable-line eqeqeq
      case '!=': return left != right; // eslint-disable-line eqeqeq
      case '>': return Number(left) > Number(right);
      case '<': return Number(left) < Number(right);
      case '>=': return Number(left) >= Number(right);
      case '<=': return Number(left) <= Number(right);
    }
  }
  const exists = expr.match(/^@\.([a-zA-Z0-9_.-]+)$/);
  if (exists) {
    return exists[1] in obj && obj[exists[1]] !== undefined && obj[exists[1]] !== null && obj[exists[1]] !== false;
  }
  return false;
}

export function evaluateJsonPath(data: unknown, rawPath: string): unknown[] {
  const path = rawPath.trim();
  if (!path || path === '$') return [data];

  // Tokenize after leading $
  let rest = path.startsWith('$') ? path.slice(1) : path;
  const tokens: { recursive: boolean; value: string }[] = [];

  while (rest.length > 0) {
    let recursive = false;
    if (rest.startsWith('..')) {
      recursive = true;
      rest = rest.slice(2);
    } else if (rest.startsWith('.')) {
      rest = rest.slice(1);
    }

    if (rest.startsWith('[')) {
      const end = rest.indexOf(']');
      if (end < 0) throw new Error('Unclosed bracket [ in JSONPath');
      tokens.push({ recursive, value: rest.slice(0, end + 1) });
      rest = rest.slice(end + 1);
    } else {
      const m = rest.match(/^[^.\[]+/);
      if (!m) break;
      tokens.push({ recursive, value: m[0] });
      rest = rest.slice(m[0].length);
    }
  }

  let current: unknown[] = [data];
  for (const tok of tokens) {
    const next: unknown[] = [];
    const val = tok.value;

    if (tok.recursive) {
      if (val === '*') {
        current.forEach((n) => next.push(...collectRecursive(n)));
      } else if (!val.startsWith('[')) {
        current.forEach((n) => next.push(...collectRecursive(n, val)));
      } else {
        current.forEach((n) => next.push(n, ...collectRecursive(n)));
      }
      if (!val.startsWith('[') || val === '*') {
        current = next;
        continue;
      }
    }

    for (const node of current) {
      if (val === '*') {
        if (Array.isArray(node)) next.push(...node);
        else if (node && typeof node === 'object') next.push(...Object.values(node));
      } else if (val.startsWith('[')) {
        const inner = val.slice(1, -1).trim();
        if (inner === '*') {
          if (Array.isArray(node)) next.push(...node);
          else if (node && typeof node === 'object') next.push(...Object.values(node));
        } else if (inner.startsWith('?(') && inner.endsWith(')')) {
          const expr = inner.slice(2, -1).trim();
          const list = Array.isArray(node) ? node : node && typeof node === 'object' ? Object.values(node) : [];
          list.forEach((item) => {
            if (evalFilter(item, expr)) next.push(item);
          });
        } else if (inner.includes(':')) {
          if (Array.isArray(node)) {
            const [s, e] = inner.split(':').map((x) => (x.trim() === '' ? undefined : Number(x)));
            next.push(...node.slice(s, e));
          }
        } else if (/^-?\d+$/.test(inner)) {
          if (Array.isArray(node)) {
            const idx = Number(inner) < 0 ? node.length + Number(inner) : Number(inner);
            if (idx >= 0 && idx < node.length) next.push(node[idx]);
          }
        } else if ((inner.startsWith("'") && inner.endsWith("'")) || (inner.startsWith('"') && inner.endsWith('"'))) {
          const key = inner.slice(1, -1);
          if (node && typeof node === 'object' && !Array.isArray(node) && key in (node as Record<string, unknown>)) {
            next.push((node as Record<string, unknown>)[key]);
          }
        }
      } else {
        if (node && typeof node === 'object' && !Array.isArray(node) && val in (node as Record<string, unknown>)) {
          next.push((node as Record<string, unknown>)[val]);
        }
      }
    }
    current = next;
  }

  return current;
}

export function jsonToYaml(value: unknown, indent = 0): string {
  const pad = '  '.repeat(indent);
  if (value === null || value === undefined) return 'null';
  if (typeof value === 'boolean' || typeof value === 'number') return String(value);
  if (typeof value === 'string') {
    if (value.includes('\n')) {
      return `|\n${value.split('\n').map((l) => `${'  '.repeat(indent + 1)}${l}`).join('\n')}`;
    }
    if (
      value === '' ||
      /^(true|false|null|~|-?\d+(?:\.\d+)?)$/i.test(value) ||
      /[:#\[\]{},&*!|>'"%@`]/.test(value) ||
      value.trim() !== value
    ) {
      return JSON.stringify(value);
    }
    return value;
  }
  if (Array.isArray(value)) {
    if (value.length === 0) return '[]';
    return value
      .map((item) => {
        if (item !== null && typeof item === 'object' && !Array.isArray(item) && Object.keys(item).length > 0) {
          const entries = Object.entries(item as Record<string, unknown>);
          const [firstKey, firstVal] = entries[0];
          const firstStr =
            firstVal !== null && typeof firstVal === 'object'
              ? `${firstKey}:\n${jsonToYaml(firstVal, indent + 2)}`
              : `${firstKey}: ${jsonToYaml(firstVal, indent + 1)}`;
          const rest = entries
            .slice(1)
            .map(([k, v]) => {
              const sub =
                v !== null && typeof v === 'object'
                  ? `${k}:\n${jsonToYaml(v, indent + 2)}`
                  : `${k}: ${jsonToYaml(v, indent + 1)}`;
              return `${'  '.repeat(indent + 1)}${sub}`;
            })
            .join('\n');
          return rest ? `${pad}- ${firstStr}\n${rest}` : `${pad}- ${firstStr}`;
        }
        if (Array.isArray(item) && item.length > 0) {
          return `${pad}-\n${jsonToYaml(item, indent + 1)}`;
        }
        return `${pad}- ${jsonToYaml(item, indent + 1)}`;
      })
      .join('\n');
  }

  const obj = value as Record<string, unknown>;
  const entries = Object.entries(obj);
  if (entries.length === 0) return '{}';
  return entries
    .map(([k, v]) => {
      const safeKey = /^[a-zA-Z0-9_.-]+$/.test(k) ? k : JSON.stringify(k);
      if (v !== null && typeof v === 'object' && ((Array.isArray(v) && v.length > 0) || (!Array.isArray(v) && Object.keys(v).length > 0))) {
        return `${pad}${safeKey}:\n${jsonToYaml(v, indent + 1)}`;
      }
      return `${pad}${safeKey}: ${jsonToYaml(v, indent + 1)}`;
    })
    .join('\n');
}

function parseYamlScalar(raw: string): unknown {
  const s = raw.trim();
  if (s === '' || s === 'null' || s === '~') return null;
  if (s === 'true') return true;
  if (s === 'false') return false;
  if (/^-?\d+$/.test(s)) return Number(s);
  if (/^-?\d+\.\d+$/.test(s)) return Number(s);
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    if (s.startsWith('"')) {
      try {
        return JSON.parse(s);
      } catch {
        return s.slice(1, -1);
      }
    }
    return s.slice(1, -1).replace(/''/g, "'");
  }
  if ((s.startsWith('[') && s.endsWith(']')) || (s.startsWith('{') && s.endsWith('}'))) {
    try {
      return JSON.parse(s);
    } catch {
      if (s.startsWith('[') && s.endsWith(']')) {
        return s
          .slice(1, -1)
          .split(',')
          .map((x) => parseYamlScalar(x))
          .filter((_, idx, arr) => !(arr.length === 1 && s.slice(1, -1).trim() === ''));
      }
    }
  }
  return s;
}

function stripYamlComment(line: string): string {
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === "'" && !inDouble) inSingle = !inSingle;
    else if (ch === '"' && !inSingle && line[i - 1] !== '\\') inDouble = !inDouble;
    else if (ch === '#' && !inSingle && !inDouble && (i === 0 || /\s/.test(line[i - 1]))) {
      return line.slice(0, i);
    }
  }
  return line;
}

export function yamlToJson(yamlText: string): unknown {
  const rawLines = yamlText
    .replace(/^---\s*$/gm, '')
    .split(/\r?\n/)
    .map(stripYamlComment);

  const lines: { indent: number; text: string }[] = [];
  for (const l of rawLines) {
    if (!l.trim()) continue;
    const indent = l.length - l.trimStart().length;
    lines.push({ indent, text: l.trim() });
  }
  if (!lines.length) return {};

  let idx = 0;

  const parseBlock = (minIndent: number): unknown => {
    if (idx >= lines.length) return null;
    const isArray = lines[idx].text.startsWith('- ') || lines[idx].text === '-';

    if (isArray) {
      const arr: unknown[] = [];
      const arrIndent = lines[idx].indent;
      while (idx < lines.length && lines[idx].indent === arrIndent && (lines[idx].text.startsWith('- ') || lines[idx].text === '-')) {
        const afterDash = lines[idx].text === '-' ? '' : lines[idx].text.slice(2).trim();
        idx++;

        if (!afterDash) {
          if (idx < lines.length && lines[idx].indent > arrIndent) arr.push(parseBlock(lines[idx].indent));
          else arr.push(null);
        } else if (/^[^"':]+:\s*(.*)?$/.test(afterDash) && !afterDash.startsWith('{')) {
          const colon = afterDash.indexOf(':');
          const k = afterDash.slice(0, colon).trim().replace(/^['"]|['"]$/g, '');
          const vRaw = afterDash.slice(colon + 1).trim();
          const itemObj: Record<string, unknown> = {};
          if (vRaw) itemObj[k] = parseYamlScalar(vRaw);
          else if (idx < lines.length && lines[idx].indent > arrIndent + 1) itemObj[k] = parseBlock(lines[idx].indent);
          else itemObj[k] = null;

          // Consume sibling keys indented under `- `
          if (idx < lines.length && lines[idx].indent > arrIndent) {
            const sibIndent = lines[idx].indent;
            while (idx < lines.length && lines[idx].indent === sibIndent && !lines[idx].text.startsWith('- ')) {
              const cPos = lines[idx].text.indexOf(':');
              if (cPos < 0) break;
              const sk = lines[idx].text.slice(0, cPos).trim().replace(/^['"]|['"]$/g, '');
              const sv = lines[idx].text.slice(cPos + 1).trim();
              idx++;
              if (sv) itemObj[sk] = parseYamlScalar(sv);
              else if (idx < lines.length && lines[idx].indent > sibIndent) itemObj[sk] = parseBlock(lines[idx].indent);
              else itemObj[sk] = null;
            }
          }
          arr.push(itemObj);
        } else {
          arr.push(parseYamlScalar(afterDash));
        }
      }
      return arr;
    }

    const obj: Record<string, unknown> = {};
    const objIndent = lines[idx].indent;
    if (objIndent < minIndent) return obj;

    while (idx < lines.length && lines[idx].indent === objIndent && !lines[idx].text.startsWith('- ')) {
      const line = lines[idx].text;
      const cPos = line.indexOf(':');
      if (cPos < 0) {
        idx++;
        continue;
      }
      const key = line.slice(0, cPos).trim().replace(/^['"]|['"]$/g, '');
      const valRaw = line.slice(cPos + 1).trim();
      idx++;

      if (valRaw === '|' || valRaw === '>') {
        const blockLines: string[] = [];
        const baseIndent = idx < lines.length ? lines[idx].indent : objIndent + 2;
        while (idx < lines.length && lines[idx].indent >= baseIndent) {
          blockLines.push(lines[idx].text);
          idx++;
        }
        obj[key] = blockLines.join(valRaw === '|' ? '\n' : ' ');
      } else if (valRaw) {
        obj[key] = parseYamlScalar(valRaw);
      } else if (idx < lines.length && (lines[idx].indent > objIndent || (lines[idx].indent === objIndent && lines[idx].text.startsWith('- ')))) {
        obj[key] = parseBlock(lines[idx].indent);
      } else {
        obj[key] = null;
      }
    }
    return obj;
  };

  return parseBlock(0);
}
