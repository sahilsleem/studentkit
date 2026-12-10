/**
 * URL parsers, HTTP/cURL code generators, SemVer, Cron explainer, IP/CIDR/chmod math.
 */

const TRACKING_PARAMS = [
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id',
  'fbclid', 'gclid', 'gbraid', 'wbraid', 'dclid', 'msclkid', 'mc_cid', 'mc_eid', 'igshid', '_hsenc', '_hsmi'
];

export function stripTrackingParams(rawUrl: string, utmOnly = false): { cleanUrl: string; removed: string[] } {
  const url = new URL(rawUrl.trim());
  const removed: string[] = [];
  const keys = Array.from(url.searchParams.keys());
  for (const k of keys) {
    const kl = k.toLowerCase();
    const match = utmOnly ? kl.startsWith('utm_') : TRACKING_PARAMS.includes(kl) || kl.startsWith('utm_');
    if (match) {
      removed.push(`${k}=${url.searchParams.get(k)}`);
      url.searchParams.delete(k);
    }
  }
  return { cleanUrl: url.toString(), removed };
}

export interface ParsedHttpRequest {
  method: string;
  url: string;
  headers: Record<string, string>;
  body: string;
}

export function parseCurlCommand(curlCmd: string): ParsedHttpRequest {
  const normalized = curlCmd.replace(/\\\r?\n/g, ' ').trim();
  const tokens: string[] = [];
  const re = /"((?:[^"\\]|\\.)*)"|'([^']*)'|(\S+)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(normalized)) !== null) {
    tokens.push(m[1] ?? m[2] ?? m[3]);
  }

  let method = '';
  let url = '';
  const headers: Record<string, string> = {};
  let body = '';

  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t === 'curl') continue;
    if ((t === '-X' || t === '--request') && tokens[i + 1]) {
      method = tokens[++i].toUpperCase();
    } else if ((t === '-H' || t === '--header') && tokens[i + 1]) {
      const h = tokens[++i];
      const idx = h.indexOf(':');
      if (idx > 0) headers[h.slice(0, idx).trim()] = h.slice(idx + 1).trim();
    } else if (['-d', '--data', '--data-raw', '--data-binary'].includes(t) && tokens[i + 1]) {
      body = tokens[++i];
    } else if ((t === '-A' || t === '--user-agent') && tokens[i + 1]) {
      headers['User-Agent'] = tokens[++i];
    } else if (!t.startsWith('-') && /^https?:\/\//i.test(t)) {
      url = t;
    } else if (!t.startsWith('-') && !url && i > 0 && !tokens[i - 1].startsWith('-')) {
      url = t;
    }
  }

  if (!method) method = body ? 'POST' : 'GET';
  return { method, url: url || 'https://api.example.com/resource', headers, body };
}

export function generateHttpSnippet(
  req: ParsedHttpRequest,
  target: 'curl' | 'fetch' | 'axios' | 'httpie' | 'python' | 'go' | 'php'
): string {
  const hdrEntries = Object.entries(req.headers);

  if (target === 'curl') {
    const lines = [`curl -X ${req.method} "${req.url}"`];
    hdrEntries.forEach(([k, v]) => lines.push(`  -H "${k}: ${v}"`));
    if (req.body) lines.push(`  -d '${req.body.replace(/'/g, "'\\''")}'`);
    return lines.join(' \\\n');
  }

  if (target === 'httpie') {
    const parts = [`http ${req.method} "${req.url}"`];
    hdrEntries.forEach(([k, v]) => parts.push(`  "${k}:${v}"`));
    if (req.body) return `echo '${req.body}' | ${parts.join(' \\\n')}`;
    return parts.join(' \\\n');
  }

  if (target === 'fetch') {
    const opts: Record<string, unknown> = { method: req.method };
    if (hdrEntries.length) opts.headers = req.headers;
    if (req.body) opts.body = req.body;
    return `const response = await fetch("${req.url}", ${JSON.stringify(opts, null, 2)});\nconst data = await response.json();\nconsole.log(data);`;
  }

  if (target === 'axios') {
    const cfg: Record<string, unknown> = { method: req.method.toLowerCase(), url: req.url };
    if (hdrEntries.length) cfg.headers = req.headers;
    if (req.body) {
      try {
        cfg.data = JSON.parse(req.body);
      } catch {
        cfg.data = req.body;
      }
    }
    return `import axios from 'axios';\n\nconst { data } = await axios(${JSON.stringify(cfg, null, 2)});\nconsole.log(data);`;
  }

  if (target === 'python') {
    const hdrJson = JSON.stringify(req.headers, null, 2);
    return `import requests\n\nresponse = requests.request(\n  "${req.method}",\n  "${req.url}",\n  headers=${hdrJson}${req.body ? `,\n  data=${JSON.stringify(req.body)}` : ''}\n)\nprint(response.text)`;
  }

  if (target === 'go') {
    const bodyArg = req.body ? `strings.NewReader(${JSON.stringify(req.body)})` : 'nil';
    const hdrLines = hdrEntries.map(([k, v]) => `\treq.Header.Set(${JSON.stringify(k)}, ${JSON.stringify(v)})`).join('\n');
    return `req, err := http.NewRequest(${JSON.stringify(req.method)}, ${JSON.stringify(req.url)}, ${bodyArg})\n${hdrLines}\nresp, err := http.DefaultClient.Do(req)`;
  }

  // php
  const hdrArr = hdrEntries.map(([k, v]) => `"${k}: ${v}"`).join(', ');
  return `$ch = curl_init(${JSON.stringify(req.url)});\ncurl_setopt($ch, CURLOPT_CUSTOMREQUEST, ${JSON.stringify(req.method)});\ncurl_setopt($ch, CURLOPT_RETURNTRANSFER, true);\n${hdrArr ? `curl_setopt($ch, CURLOPT_HTTPHEADER, [${hdrArr}]);\n` : ''}${req.body ? `curl_setopt($ch, CURLOPT_POSTFIELDS, ${JSON.stringify(req.body)});\n` : ''}$res = curl_exec($ch);`;
}

export interface SemverParts {
  major: number;
  minor: number;
  patch: number;
  prerelease: string;
  build: string;
}

export function parseSemver(v: string): SemverParts | null {
  const m = v.trim().replace(/^v/, '').match(/^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+([0-9A-Za-z.-]+))?$/);
  if (!m) return null;
  return {
    major: Number(m[1]),
    minor: Number(m[2]),
    patch: Number(m[3]),
    prerelease: m[4] || '',
    build: m[5] || ''
  };
}

export function compareSemver(aStr: string, bStr: string): number {
  const a = parseSemver(aStr);
  const b = parseSemver(bStr);
  if (!a || !b) return 0;
  if (a.major !== b.major) return a.major - b.major;
  if (a.minor !== b.minor) return a.minor - b.minor;
  if (a.patch !== b.patch) return a.patch - b.patch;
  if (a.prerelease && !b.prerelease) return -1;
  if (!a.prerelease && b.prerelease) return 1;
  return a.prerelease.localeCompare(b.prerelease);
}

export function matchesSemverRange(versionStr: string, rangeStr: string): boolean {
  const v = parseSemver(versionStr);
  if (!v) return false;
  const r = rangeStr.trim();
  if (r.startsWith('^')) {
    const base = parseSemver(r.slice(1));
    if (!base) return false;
    if (compareSemver(versionStr, r.slice(1)) < 0) return false;
    if (base.major > 0) return v.major === base.major;
    if (base.minor > 0) return v.major === 0 && v.minor === base.minor;
    return v.major === 0 && v.minor === 0 && v.patch === base.patch;
  }
  if (r.startsWith('~')) {
    const base = parseSemver(r.slice(1));
    if (!base) return false;
    return compareSemver(versionStr, r.slice(1)) >= 0 && v.major === base.major && v.minor === base.minor;
  }
  if (r.startsWith('>=')) return compareSemver(versionStr, r.slice(2)) >= 0;
  if (r.startsWith('<=')) return compareSemver(versionStr, r.slice(2)) <= 0;
  if (r.startsWith('>')) return compareSemver(versionStr, r.slice(1)) > 0;
  if (r.startsWith('<')) return compareSemver(versionStr, r.slice(1)) < 0;
  return compareSemver(versionStr, r) === 0;
}

function matchCronField(field: string, value: number, min: number, max: number): boolean {
  if (field === '*') return true;
  return field.split(',').some((part) => {
    const [range, stepStr] = part.split('/');
    const step = stepStr ? Math.max(1, Number(stepStr)) : 1;
    if (range === '*') return (value - min) % step === 0;
    if (range.includes('-')) {
      const [s, e] = range.split('-').map(Number);
      return value >= s && value <= e && (value - s) % step === 0;
    }
    return Number(range) === value;
  });
}

export function explainAndPreviewCron(expr: string, count = 6): { description: string; nextRuns: string[]; valid: boolean } {
  const parts = expr.trim().split(/\s+/);
  if (parts.length !== 5) {
    return { description: 'Expected 5 space-separated fields: minute hour day-of-month month day-of-week.', nextRuns: [], valid: false };
  }
  const [minF, hrF, domF, monF, dowF] = parts;
  const fieldOk = parts.every((p) => /^[\d*,\-/]+$/.test(p));
  if (!fieldOk) return { description: 'Unsupported characters in cron expression.', nextRuns: [], valid: false };

  const desc = `Runs at minute (${minF}), hour (${hrF}), day-of-month (${domF}), month (${monF}), day-of-week (${dowF}).`;
  const runs: string[] = [];
  const d = new Date();
  d.setSeconds(0, 0);
  d.setMinutes(d.getMinutes() + 1);

  let steps = 0;
  while (runs.length < count && steps < 100000) {
    steps++;
    if (
      matchCronField(minF, d.getMinutes(), 0, 59) &&
      matchCronField(hrF, d.getHours(), 0, 23) &&
      matchCronField(domF, d.getDate(), 1, 31) &&
      matchCronField(monF, d.getMonth() + 1, 1, 12) &&
      matchCronField(dowF, d.getDay(), 0, 6)
    ) {
      runs.push(d.toLocaleString());
    }
    d.setMinutes(d.getMinutes() + 1);
  }
  return { description: desc, nextRuns: runs, valid: true };
}

export function ipv4ToInt(ip: string): number {
  const parts = ip.trim().split('.');
  if (parts.length !== 4 || parts.some((p) => !/^\d+$/.test(p) || Number(p) < 0 || Number(p) > 255)) {
    throw new Error(`Invalid IPv4 address: ${ip}`);
  }
  return (((Number(parts[0]) << 24) | (Number(parts[1]) << 16) | (Number(parts[2]) << 8) | Number(parts[3])) >>> 0);
}

export function intToIpv4(num: number): string {
  const n = num >>> 0;
  return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
}

export function splitCidrSubnets(cidrStr: string, newPrefix: number): { cidr: string; range: string; hosts: number }[] {
  const [ipStr, prefStr] = cidrStr.trim().split('/');
  const oldPrefix = Number(prefStr);
  if (Number.isNaN(oldPrefix) || oldPrefix < 0 || oldPrefix > 32 || newPrefix < oldPrefix || newPrefix > 32) {
    throw new Error('New prefix must be between the base prefix and 32.');
  }
  const mask = oldPrefix === 0 ? 0 : (0xffffffff << (32 - oldPrefix)) >>> 0;
  const network = (ipv4ToInt(ipStr) & mask) >>> 0;
  const count = Math.min(256, Math.pow(2, newPrefix - oldPrefix));
  const blockSize = Math.pow(2, 32 - newPrefix);
  const results: { cidr: string; range: string; hosts: number }[] = [];

  for (let i = 0; i < count; i++) {
    const start = (network + i * blockSize) >>> 0;
    const end = (start + blockSize - 1) >>> 0;
    const usable = newPrefix >= 31 ? blockSize : Math.max(0, blockSize - 2);
    results.push({
      cidr: `${intToIpv4(start)}/${newPrefix}`,
      range: `${intToIpv4(start)} – ${intToIpv4(end)}`,
      hosts: usable
    });
  }
  return results;
}

export function ipRangeToCidrs(startIp: string, endIp: string): string[] {
  let start = ipv4ToInt(startIp);
  const end = ipv4ToInt(endIp);
  if (start > end) throw new Error('Start IP must be less than or equal to End IP.');
  const cidrs: string[] = [];
  while (start <= end) {
    let maxSize = 32;
    while (maxSize > 0) {
      const mask = (0xffffffff << (32 - (maxSize - 1))) >>> 0;
      if ((start & mask) !== start) break;
      const nextEnd = start + Math.pow(2, 32 - (maxSize - 1)) - 1;
      if (nextEnd > end) break;
      maxSize--;
    }
    cidrs.push(`${intToIpv4(start)}/${maxSize}`);
    start = (start + Math.pow(2, 32 - maxSize)) >>> 0;
    if (start === 0) break;
  }
  return cidrs;
}

export function expandIpv6(addr: string): string {
  const clean = addr.trim().split('/')[0];
  const parts = clean.split('::');
  if (parts.length > 2) throw new Error('Invalid IPv6: multiple :: compressions.');
  const left = parts[0] ? parts[0].split(':') : [];
  const right = parts[1] !== undefined ? (parts[1] ? parts[1].split(':') : []) : [];
  const missing = 8 - (left.length + right.length);
  if ((parts.length === 1 && left.length !== 8) || missing < 0) {
    throw new Error('Invalid IPv6 group count.');
  }
  const full = parts.length === 2 ? [...left, ...Array(missing).fill('0'), ...right] : left;
  return full.map((g) => g.padStart(4, '0').toLowerCase()).join(':');
}

export function compressIpv6(expanded: string): string {
  const groups = expanded.split(':').map((g) => g.replace(/^0+/, '') || '0');
  let bestStart = -1;
  let bestLen = 0;
  let curStart = -1;
  let curLen = 0;
  groups.forEach((g, i) => {
    if (g === '0') {
      if (curStart < 0) curStart = i;
      curLen++;
      if (curLen > bestLen) {
        bestLen = curLen;
        bestStart = curStart;
      }
    } else {
      curStart = -1;
      curLen = 0;
    }
  });
  if (bestLen < 2) return groups.join(':');
  const before = groups.slice(0, bestStart).join(':');
  const after = groups.slice(bestStart + bestLen).join(':');
  return `${before}::${after}`;
}
