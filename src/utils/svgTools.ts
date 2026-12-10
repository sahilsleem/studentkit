/**
 * Pure TypeScript SVG sanitizer, optimizer, and structural inspector.
 */

export interface SvgInspectReport {
  valid: boolean;
  error?: string;
  viewBox: string;
  width: string;
  height: string;
  bytes: number;
  elementCounts: Record<string, number>;
  totalElements: number;
  hasDefs: boolean;
  warnings: string[];
  sanitizedSvg: string;
}

const DANGEROUS_TAGS = ['script', 'foreignobject', 'iframe', 'object', 'embed'];

export function sanitizeSvgString(rawSvg: string): { safeSvg: string; warnings: string[] } {
  const warnings: string[] = [];
  if (!rawSvg.trim()) return { safeSvg: '', warnings };

  const parser = new DOMParser();
  const doc = parser.parseFromString(rawSvg, 'image/svg+xml');
  const parserErr = doc.querySelector('parsererror');
  if (parserErr) {
    return { safeSvg: '', warnings: ['XML parse error: could not render SVG safely.'] };
  }
  const svgEl = doc.documentElement;
  if (!svgEl || svgEl.tagName.toLowerCase() !== 'svg') {
    return { safeSvg: '', warnings: ['Root element is not <svg>.'] };
  }

  DANGEROUS_TAGS.forEach((tag) => {
    const found = svgEl.querySelectorAll(tag);
    if (found.length > 0) {
      warnings.push(`Removed ${found.length} <${tag}> element(s) for safety.`);
      found.forEach((n) => n.remove());
    }
  });

  const walk = (el: Element) => {
    Array.from(el.attributes).forEach((attr) => {
      const name = attr.name.toLowerCase();
      const val = attr.value.trim().toLowerCase();
      if (name.startsWith('on')) {
        warnings.push(`Stripped inline event attribute ${attr.name}.`);
        el.removeAttribute(attr.name);
      } else if ((name === 'href' || name === 'xlink:href') && val.startsWith('javascript:')) {
        warnings.push(`Blocked javascript: URI in ${attr.name}.`);
        el.removeAttribute(attr.name);
      } else if ((name === 'href' || name === 'xlink:href') && /^https?:\/\//i.test(val)) {
        warnings.push(`External resource reference found in ${attr.name} (${attr.value}).`);
      }
    });
    Array.from(el.children).forEach(walk);
  };
  walk(svgEl);

  const serialized = new XMLSerializer().serializeToString(svgEl);
  return { safeSvg: serialized, warnings };
}

export function inspectSvgString(rawSvg: string): SvgInspectReport {
  const bytes = new Blob([rawSvg]).size;
  if (!rawSvg.trim()) {
    return {
      valid: false,
      error: 'Empty input',
      viewBox: '—',
      width: '—',
      height: '—',
      bytes: 0,
      elementCounts: {},
      totalElements: 0,
      hasDefs: false,
      warnings: [],
      sanitizedSvg: ''
    };
  }

  const parser = new DOMParser();
  const doc = parser.parseFromString(rawSvg, 'image/svg+xml');
  const errEl = doc.querySelector('parsererror');
  if (errEl) {
    return {
      valid: false,
      error: errEl.textContent?.slice(0, 180) || 'Invalid SVG XML',
      viewBox: '—',
      width: '—',
      height: '—',
      bytes,
      elementCounts: {},
      totalElements: 0,
      hasDefs: false,
      warnings: ['Invalid XML markup'],
      sanitizedSvg: ''
    };
  }

  const root = doc.documentElement;
  if (!root || root.tagName.toLowerCase() !== 'svg') {
    return {
      valid: false,
      error: 'Root tag must be <svg>',
      viewBox: '—',
      width: '—',
      height: '—',
      bytes,
      elementCounts: {},
      totalElements: 0,
      hasDefs: false,
      warnings: ['Root element is not <svg>'],
      sanitizedSvg: ''
    };
  }

  const counts: Record<string, number> = {};
  let total = 0;
  root.querySelectorAll('*').forEach((node) => {
    const t = node.tagName.toLowerCase();
    counts[t] = (counts[t] || 0) + 1;
    total++;
  });

  const { safeSvg, warnings } = sanitizeSvgString(rawSvg);

  return {
    valid: true,
    viewBox: root.getAttribute('viewBox') || 'Not specified',
    width: root.getAttribute('width') || 'Auto',
    height: root.getAttribute('height') || 'Auto',
    bytes,
    elementCounts: counts,
    totalElements: total,
    hasDefs: Boolean(counts.defs),
    warnings,
    sanitizedSvg: safeSvg
  };
}

export function optimizeSvgString(
  rawSvg: string,
  options: {
    stripComments?: boolean;
    stripMetadata?: boolean;
    stripEditorAttrs?: boolean;
    roundDecimals?: number;
    collapseWhitespace?: boolean;
  }
): string {
  if (!rawSvg.trim()) return '';
  let out = rawSvg.trim();

  if (options.stripMetadata ?? true) {
    out = out
      .replace(/<\?xml[\s\S]*?\?>/gi, '')
      .replace(/<!DOCTYPE[\s\S]*?>/gi, '')
      .replace(/<metadata[\s\S]*?<\/metadata>/gi, '')
      .replace(/<(?:title|desc)>[\s\S]*?<\/(?:title|desc)>/gi, '');
  }

  if (options.stripComments ?? true) {
    out = out.replace(/<!--[\s\S]*?-->/g, '');
  }

  if (options.stripEditorAttrs ?? true) {
    out = out
      .replace(/\s+(?:xmlns:(?:inkscape|sodipodi|sketch|illustrator)|inkscape:[a-z-]+|sodipodi:[a-z-]+|data-name)="[^"]*"/gi, '')
      .replace(/<sodipodi:[^>]*\/>|<inkscape:[^>]*\/>/gi, '');
  }

  const dec = options.roundDecimals;
  if (typeof dec === 'number' && dec >= 0 && dec <= 4) {
    out = out.replace(/(-?\d+\.\d{2,})/g, (m) => {
      const n = Number(m);
      return Number.isFinite(n) ? String(Number(n.toFixed(dec))) : m;
    });
  }

  if (options.collapseWhitespace ?? true) {
    out = out
      .replace(/>\s+</g, '><')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }

  return out;
}
