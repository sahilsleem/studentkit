/**
 * Browser-native Markdown utilities: GFM-like parser with XSS sanitization,
 * HTML-to-Markdown converter, TOC generator, link extractor, and formatter.
 */

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeUrl(url: string): string {
  const trimmed = url.trim();
  if (/^(https?:|mailto:|tel:|#|\/)/i.test(trimmed)) return trimmed;
  if (!/^[a-z][a-z0-9+.-]*:/i.test(trimmed)) return trimmed;
  return '#';
}

function parseInline(text: string): string {
  let out = escapeHtml(text);

  // Inline code (protect first using placeholders)
  const codes: string[] = [];
  out = out.replace(/`([^`]+)`/g, (_, code) => {
    const idx = codes.length;
    codes.push(`<code class="px-1.5 py-0.5 rounded bg-search font-mono text-[0.875em]">${code}</code>`);
    return `\u0000CODE${idx}\u0000`;
  });

  // Images ![alt](url)
  out = out.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+&quot;([^&]*)&quot;)?\)/g, (_, alt, src, title) => {
    const safeSrc = escapeHtml(sanitizeUrl(src));
    const titleAttr = title ? ` title="${title}"` : '';
    return `<img src="${safeSrc}" alt="${alt}"${titleAttr} class="max-w-full rounded-lg my-2" loading="lazy" />`;
  });

  // Links [text](url)
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+&quot;([^&]*)&quot;)?\)/g, (_, label, href, title) => {
    const safeHref = escapeHtml(sanitizeUrl(href));
    const titleAttr = title ? ` title="${title}"` : '';
    return `<a href="${safeHref}"${titleAttr} target="_blank" rel="noopener noreferrer" class="text-brand underline hover:text-brand-accent">${label}</a>`;
  });

  // Bold + Italic, Bold, Italic, Strikethrough
  out = out.replace(/\*\*\*([^*]+)\*\*\*/g, '<strong><em>$1</em></strong>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/__([^_]+)__/g, '<strong>$1</strong>');
  out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  out = out.replace(/_([^_]+)_/g, '<em>$1</em>');
  out = out.replace(/~~([^~]+)~~/g, '<del>$1</del>');

  // Restore inline code
  out = out.replace(/\u0000CODE(\d+)\u0000/g, (_, i) => codes[Number(i)]);
  return out;
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`*_~[\]()]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

export function markdownToHtml(md: string): string {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const html: string[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Fenced code block
    const fence = line.match(/^```(\w*)\s*$/);
    if (fence) {
      const lang = escapeHtml(fence[1] || '');
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !/^```\s*$/.test(lines[i])) {
        codeLines.push(lines[i]);
        i++;
      }
      html.push(
        `<pre class="p-3.5 rounded-xl bg-search border border-border-line overflow-x-auto my-3 text-xs font-mono"><code${
          lang ? ` class="language-${lang}"` : ''
        }>${escapeHtml(codeLines.join('\n'))}</code></pre>`
      );
      i++;
      continue;
    }

    // Blank line
    if (!line.trim()) {
      i++;
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})\s*$/.test(line.trim())) {
      html.push('<hr class="my-4 border-border-line" />');
      i++;
      continue;
    }

    // Headings
    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      const level = heading[1].length;
      const content = heading[2].replace(/\s+#+\s*$/, '');
      const id = slugifyHeading(content);
      const sizes: Record<number, string> = {
        1: 'text-2xl font-bold mt-5 mb-2.5',
        2: 'text-xl font-bold mt-4 mb-2',
        3: 'text-lg font-bold mt-3.5 mb-1.5',
        4: 'text-base font-bold mt-3 mb-1',
        5: 'text-sm font-bold mt-2.5 mb-1',
        6: 'text-xs font-bold uppercase tracking-wider mt-2.5 mb-1'
      };
      html.push(`<h${level} id="${id}" class="${sizes[level]} text-ink">${parseInline(content)}</h${level}>`);
      i++;
      continue;
    }

    // Table
    if (
      line.includes('|') &&
      i + 1 < lines.length &&
      /^\s*\|?\s*[-:]+[-|\s:]*$/.test(lines[i + 1])
    ) {
      const splitRow = (row: string) =>
        row
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim());

      const headers = splitRow(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].includes('|') && lines[i].trim()) {
        rows.push(splitRow(lines[i]));
        i++;
      }
      html.push(
        `<div class="overflow-x-auto my-3"><table class="w-full text-left text-xs sm:text-sm border-collapse border border-border-line"><thead><tr class="bg-search">${headers
          .map((h) => `<th class="px-3 py-2 border border-border-line font-semibold">${parseInline(h)}</th>`)
          .join('')}</tr></thead><tbody>${rows
          .map(
            (r) =>
              `<tr>${headers
                .map((_, idx) => `<td class="px-3 py-2 border border-border-line">${parseInline(r[idx] || '')}</td>`)
                .join('')}</tr>`
          )
          .join('')}</tbody></table></div>`
      );
      continue;
    }

    // Blockquote
    if (/^>\s?/.test(line)) {
      const quoteLines: string[] = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        quoteLines.push(lines[i].replace(/^>\s?/, ''));
        i++;
      }
      html.push(
        `<blockquote class="border-l-4 border-brand pl-3.5 py-1 my-3 text-slate-muted italic">${quoteLines
          .map((q) => parseInline(q))
          .join('<br />')}</blockquote>`
      );
      continue;
    }

    // Unordered list
    if (/^\s*[-*+]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
        const rawItem = lines[i].replace(/^\s*[-*+]\s+/, '');
        const task = rawItem.match(/^\[([ xX])\]\s+(.*)$/);
        if (task) {
          const checked = task[1].toLowerCase() === 'x';
          items.push(
            `<li class="list-none -ml-4 flex items-start gap-2"><input type="checkbox" disabled ${
              checked ? 'checked' : ''
            } class="mt-1" /><span>${parseInline(task[2])}</span></li>`
          );
        } else {
          items.push(`<li>${parseInline(rawItem)}</li>`);
        }
        i++;
      }
      html.push(`<ul class="list-disc pl-5 my-2.5 space-y-1">${items.join('')}</ul>`);
      continue;
    }

    // Ordered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(`<li>${parseInline(lines[i].replace(/^\s*\d+\.\s+/, ''))}</li>`);
        i++;
      }
      html.push(`<ol class="list-decimal pl-5 my-2.5 space-y-1">${items.join('')}</ol>`);
      continue;
    }

    // Paragraph
    const para: string[] = [line];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,6}\s|```|>|\s*[-*+]\s|\s*\d+\.\s|(-{3,}|\*{3,}|_{3,})\s*$)/.test(lines[i])
    ) {
      para.push(lines[i]);
      i++;
    }
    html.push(`<p class="my-2.5 leading-relaxed">${parseInline(para.join(' '))}</p>`);
  }

  return html.join('\n');
}

export function htmlToMarkdown(rawHtml: string): string {
  if (typeof DOMParser === 'undefined') return rawHtml;
  const doc = new DOMParser().parseFromString(rawHtml, 'text/html');
  // Strip unsafe elements
  doc.querySelectorAll('script, style, iframe, object, embed, noscript').forEach((el) => el.remove());

  const walk = (node: Node): string => {
    if (node.nodeType === Node.TEXT_NODE) {
      return node.textContent || '';
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return '';
    const el = node as HTMLElement;
    const tag = el.tagName.toLowerCase();
    const inner = Array.from(el.childNodes).map(walk).join('');

    switch (tag) {
      case 'h1': return `\n# ${inner.trim()}\n\n`;
      case 'h2': return `\n## ${inner.trim()}\n\n`;
      case 'h3': return `\n### ${inner.trim()}\n\n`;
      case 'h4': return `\n#### ${inner.trim()}\n\n`;
      case 'h5': return `\n##### ${inner.trim()}\n\n`;
      case 'h6': return `\n###### ${inner.trim()}\n\n`;
      case 'p': return `\n${inner.trim()}\n\n`;
      case 'br': return '  \n';
      case 'hr': return '\n---\n\n';
      case 'strong':
      case 'b': return `**${inner.trim()}**`;
      case 'em':
      case 'i': return `*${inner.trim()}*`;
      case 'del':
      case 's': return `~~${inner.trim()}~~`;
      case 'code': {
        if (el.parentElement?.tagName.toLowerCase() === 'pre') return inner;
        return `\`${inner}\``;
      }
      case 'pre': return `\n\`\`\`\n${el.textContent?.trim() || ''}\n\`\`\`\n\n`;
      case 'blockquote':
        return '\n' + inner.trim().split('\n').map((l) => `> ${l}`).join('\n') + '\n\n';
      case 'a': {
        const href = el.getAttribute('href') || '';
        return `[${inner.trim() || href}](${sanitizeUrl(href)})`;
      }
      case 'img': {
        const src = el.getAttribute('src') || '';
        const alt = el.getAttribute('alt') || '';
        return `![${alt}](${sanitizeUrl(src)})`;
      }
      case 'ul': {
        const lis = Array.from(el.children)
          .map((c) => `- ${walk(c).trim()}`)
          .join('\n');
        return `\n${lis}\n\n`;
      }
      case 'ol': {
        const lis = Array.from(el.children)
          .map((c, idx) => `${idx + 1}. ${walk(c).trim()}`)
          .join('\n');
        return `\n${lis}\n\n`;
      }
      case 'li': return inner;
      case 'table': {
        const rows = Array.from(el.querySelectorAll('tr'));
        if (rows.length === 0) return '';
        const mdRows = rows.map((tr) =>
          '| ' + Array.from(tr.children).map((td) => walk(td).trim().replace(/\n+/g, ' ')).join(' | ') + ' |'
        );
        const colCount = rows[0].children.length || 1;
        const sep = '| ' + Array(colCount).fill('---').join(' | ') + ' |';
        mdRows.splice(1, 0, sep);
        return `\n${mdRows.join('\n')}\n\n`;
      }
      default:
        return inner;
    }
  };

  return walk(doc.body)
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function generateMarkdownToc(md: string, maxDepth = 4): string {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const toc: string[] = [];
  let inCode = false;
  const slugCounts = new Map<string, number>();

  for (const line of lines) {
    if (/^```/.test(line)) {
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;
    const m = line.match(/^(#{1,6})\s+(.+)$/);
    if (!m) continue;
    const depth = m[1].length;
    if (depth > maxDepth) continue;
    const label = m[2].replace(/\s+#+\s*$/, '').trim();
    let slug = slugifyHeading(label);
    const seen = slugCounts.get(slug) || 0;
    slugCounts.set(slug, seen + 1);
    if (seen > 0) slug = `${slug}-${seen}`;
    const indent = '  '.repeat(Math.max(0, depth - 1));
    toc.push(`${indent}- [${label}](#${slug})`);
  }
  return toc.join('\n');
}

export function extractMarkdownLinks(md: string): {
  links: { label: string; url: string; type: 'link' | 'image' | 'autolink' }[];
} {
  const links: { label: string; url: string; type: 'link' | 'image' | 'autolink' }[] = [];
  const clean = md.replace(/```[\s\S]*?```/g, '');

  // Images
  for (const m of clean.matchAll(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
    links.push({ label: m[1] || '(image)', url: m[2], type: 'image' });
  }
  // Inline links (excluding images)
  for (const m of clean.matchAll(/(?<!!)\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
    links.push({ label: m[1], url: m[2], type: 'link' });
  }
  // Reference definitions [id]: url
  for (const m of clean.matchAll(/^\s*\[([^\]]+)\]:\s*(\S+)/gm)) {
    links.push({ label: m[1], url: m[2], type: 'link' });
  }
  // Bare autolinks
  for (const m of clean.matchAll(/<(https?:\/\/[^>]+)>/g)) {
    links.push({ label: m[1], url: m[1], type: 'autolink' });
  }
  return { links };
}

export function formatMarkdown(md: string): string {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const out: string[] = [];
  let inCode = false;

  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    if (/^```/.test(line.trim())) {
      inCode = !inCode;
      out.push(line.trim());
      continue;
    }
    if (inCode) {
      out.push(line);
      continue;
    }
    line = line.replace(/\s+$/, '');
    // Ensure blank line before headings
    if (/^#{1,6}\s/.test(line)) {
      if (out.length > 0 && out[out.length - 1] !== '') out.push('');
      const hm = line.match(/^(#{1,6})\s*(.+)$/);
      if (hm) line = `${hm[1]} ${hm[2].replace(/\s+#+\s*$/, '').trim()}`;
      out.push(line);
      continue;
    }
    // Normalize unordered bullets to '- '
    if (/^(\s*)[*+]\s+/.test(line)) {
      line = line.replace(/^(\s*)[*+]\s+/, '$1- ');
    }
    // Collapse consecutive blank lines
    if (line === '' && (out.length === 0 || out[out.length - 1] === '')) {
      continue;
    }
    out.push(line);
  }
  return out.join('\n').trim() + '\n';
}
