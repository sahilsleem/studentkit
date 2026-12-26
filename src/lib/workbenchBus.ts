export interface HandoffSuggestion {
  title: string;
  href: string;
  note: string;
}

export interface PipeTarget {
  title: string;
  href: string;
}

const DB_NAME = 'sk-workbench-db';
const STORE_NAME = 'handoff';
const HANDOFF_KEY = 'pending-files';
const PIPE_STORAGE_KEY = 'sk-pipe-payload';

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(STORE_NAME)) {
        req.result.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function stashFilesForTool(files: File[]): Promise<void> {
  const db = await openDb();
  const records = await Promise.all(
    files.map(async (f) => ({
      name: f.name,
      type: f.type,
      lastModified: f.lastModified,
      buffer: await f.arrayBuffer()
    }))
  );
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(records, HANDOFF_KEY);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function takeStashedFiles(): Promise<File[]> {
  try {
    const db = await openDb();
    const records = await new Promise<any[] | undefined>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const getReq = store.get(HANDOFF_KEY);
      getReq.onsuccess = () => {
        store.delete(HANDOFF_KEY);
        resolve(getReq.result);
      };
      getReq.onerror = () => reject(getReq.error);
    });
    if (!Array.isArray(records) || records.length === 0) return [];
    return records.map(
      (r) => new File([r.buffer], r.name, { type: r.type, lastModified: r.lastModified || Date.now() })
    );
  } catch {
    return [];
  }
}

export function stashTextForTool(text: string): void {
  try {
    sessionStorage.setItem(PIPE_STORAGE_KEY, text);
  } catch {}
}

export function takeStashedText(): string | null {
  try {
    const val = sessionStorage.getItem(PIPE_STORAGE_KEY);
    if (val !== null) sessionStorage.removeItem(PIPE_STORAGE_KEY);
    return val;
  } catch {
    return null;
  }
}

export function suggestDestinationsForFiles(files: File[]): { summary: string; actions: HandoffSuggestion[] } {
  if (!files.length) return { summary: '', actions: [] };

  const count = files.length;
  const first = files[0];
  const ext = (first.name.split('.').pop() || '').toLowerCase();
  const isPdf = files.every((f) => f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf'));
  const isImg = files.every((f) => f.type.startsWith('image/') || /\.(png|jpe?g|webp|gif|bmp|avif)$/i.test(f.name));
  const isCsv = ext === 'csv' || ext === 'tsv' || first.type.includes('csv');
  const isJson = ext === 'json' || first.type.includes('json');
  const isAudio = first.type.startsWith('audio/') || /\.(mp3|wav|ogg|m4a|flac)$/i.test(first.name);
  const isVideo = first.type.startsWith('video/') || /\.(mp4|webm|mov|mkv)$/i.test(first.name);

  const totalSize = files.reduce((a, b) => a + b.size, 0);
  const sizeStr = totalSize > 1024 * 1024 ? `${(totalSize / (1024 * 1024)).toFixed(2)} MB` : `${Math.max(1, Math.round(totalSize / 1024))} KB`;
  const summary = count === 1 ? `${first.name} (${sizeStr})` : `${count} files (${sizeStr})`;

  if (count > 1 && isImg) {
    return {
      summary,
      actions: [
        { title: 'Batch Resize, Compress & Convert (ZIP)', href: '/batch?mode=images', note: `Process all ${count} images together` },
        { title: 'Images to PDF', href: '/tools/images-to-pdf', note: 'Combine into one PDF document' }
      ]
    };
  }

  if (count > 1 && isPdf) {
    return {
      summary,
      actions: [
        { title: 'Batch PDF Queue (Split / Clean / ZIP)', href: '/batch?mode=pdf', note: `Process all ${count} PDFs together` },
        { title: 'Merge PDFs', href: '/tools/pdf-merge', note: 'Combine all PDFs into one file' }
      ]
    };
  }

  if (isPdf) {
    return {
      summary,
      actions: [
        { title: 'Compress PDF', href: '/tools/pdf-compress', note: 'Shrink file size locally' },
        { title: 'PDF Viewer & Annotator', href: '/tools/pdf-viewer', note: 'Read & inspect pages' },
        { title: 'Extract PDF Text', href: '/tools/pdf-to-text', note: 'Copy plain text from pages' },
        { title: 'Split or Reorder Pages', href: '/tools/pdf-split', note: 'Extract page ranges' }
      ]
    };
  }

  if (isImg) {
    return {
      summary,
      actions: [
        { title: 'Image Compressor & Optimizer', href: '/tools/image-compress', note: 'Shrink photo size fast' },
        { title: 'Image Dimensions & Ratio', href: '/tools/image-dimensions', note: 'Inspect px, DPI & aspect' },
        { title: 'Convert to WebP / PNG / JPG', href: '/tools/image-convert', note: 'Switch format cleanly' },
        { title: 'Batch Studio (Multi-Image)', href: '/batch?mode=images', note: 'Queue & export ZIP' }
      ]
    };
  }

  if (isCsv) {
    return {
      summary,
      actions: [
        { title: 'CSV Studio & Cleaner', href: '/tools/csv-cleaner', note: 'Dedupe, trim & clean cells' },
        { title: 'CSV to JSON Converter', href: '/tools/csv-to-json', note: 'Turn rows into JSON' },
        { title: 'SQL Insert Generator', href: '/tools/sql-insert-generator', note: 'Generate SQL statements' }
      ]
    };
  }

  if (isJson) {
    return {
      summary,
      actions: [
        { title: 'JSON Formatter & Validator', href: '/tools/json-formatter', note: 'Pretty-print & check syntax' },
        { title: 'JSON to CSV', href: '/tools/json-to-csv', note: 'Export JSON array to CSV' },
        { title: 'JSON to TypeScript', href: '/tools/json-to-typescript', note: 'Generate TS interfaces' }
      ]
    };
  }

  if (isAudio) {
    return {
      summary,
      actions: [
        { title: 'Audio Trimmer', href: '/tools/audio-trimmer', note: 'Trim audio start/end locally' },
        { title: 'Normalize Audio', href: '/tools/normalize-audio', note: 'Balance volume levels' }
      ]
    };
  }

  if (isVideo) {
    return {
      summary,
      actions: [
        { title: 'GIF Maker', href: '/tools/gif-maker', note: 'Turn clips into animated GIFs' },
        { title: 'Extract Audio', href: '/tools/extract-audio', note: 'Pull audio track from video' }
      ]
    };
  }

  return {
    summary,
    actions: [
      { title: 'File Hash (SHA-256)', href: '/tools/file-hash', note: 'Compute checksums locally' },
      { title: 'File Inspector', href: '/tools/file-inspector', note: 'Check MIME type & bytes' },
      { title: 'ZIP Archive Builder', href: '/tools/zip-create', note: 'Compress files into .zip' }
    ]
  };
}

export async function handoffFilesAndNavigate(files: File[], href: string): Promise<void> {
  await stashFilesForTool(files);
  window.location.href = href;
}

export function pipeTextAndNavigate(text: string, href: string): void {
  stashTextForTool(text);
  window.location.href = href;
}

function injectFilesIntoInput(input: HTMLInputElement, files: File[]): void {
  const dt = new DataTransfer();
  for (const f of files) {
    dt.items.add(f);
  }
  input.files = dt.files;
  input.dispatchEvent(new Event('change', { bubbles: true }));
}

export async function applyPendingHandoffToWorkspace(): Promise<boolean> {
  const workspace = document.querySelector<HTMLElement>('.tool-calculator-container');
  if (!workspace) return false;

  const files = await takeStashedFiles();
  const pipedText = takeStashedText();

  if (files.length === 0 && pipedText === null) return false;

  const tryInject = (attempt = 0) => {
    if (files.length > 0) {
      const fileInput = workspace.querySelector<HTMLInputElement>('input[type="file"]');
      if (fileInput) {
        injectFilesIntoInput(fileInput, files);
        window.skToast?.(`Loaded ${files.length === 1 ? files[0].name : `${files.length} files`}`, 'success', 2200);
        return;
      }
      // Fallback: if file is text-like and tool has textarea only
      const area = workspace.querySelector<HTMLTextAreaElement>('textarea:not([readonly])');
      if (area && files[0].size < 2 * 1024 * 1024 && /^(text\/|application\/(json|xml|csv))|\.(txt|json|csv|md|html|css|sql|xml|yaml|yml|svg)$/i.test(files[0].name)) {
        files[0].text().then((txt) => {
          area.value = txt;
          area.dispatchEvent(new Event('input', { bubbles: true }));
          area.dispatchEvent(new Event('change', { bubbles: true }));
          window.skToast?.(`Loaded ${files[0].name}`, 'success', 2200);
        });
        return;
      }
    }

    if (pipedText !== null) {
      const area = workspace.querySelector<HTMLTextAreaElement>('textarea:not([readonly])');
      if (area) {
        area.value = pipedText;
        area.dispatchEvent(new Event('input', { bubbles: true }));
        area.dispatchEvent(new Event('change', { bubbles: true }));
        window.skToast?.('Loaded piped output', 'success', 2000);
        return;
      }
      const textInput = workspace.querySelector<HTMLInputElement>('input[type="text"]:not([readonly])');
      if (textInput) {
        textInput.value = pipedText;
        textInput.dispatchEvent(new Event('input', { bubbles: true }));
        textInput.dispatchEvent(new Event('change', { bubbles: true }));
        window.skToast?.('Loaded piped output', 'success', 2000);
        return;
      }
    }

    if (attempt < 8) {
      window.setTimeout(() => tryInject(attempt + 1), 80);
    }
  };

  tryInject(0);
  return true;
}

export function extractPrimaryToolOutput(): string {
  const workspace = document.querySelector<HTMLElement>('.tool-calculator-container');
  if (!workspace) return '';

  // 1. Readonly output textarea (code, json, csv, text cleaners)
  const readonlyArea = workspace.querySelector<HTMLTextAreaElement>('textarea[readonly]');
  if (readonlyArea?.value?.trim()) return readonlyArea.value.trim();

  // 2. FormulaCalculator result
  const formulaVal = workspace.querySelector<HTMLElement>('.calc-result-value');
  if (formulaVal && !formulaVal.closest('.hidden') && formulaVal.textContent?.trim() && formulaVal.textContent.trim() !== '--') {
    const unit = workspace.querySelector<HTMLElement>('.calc-output-unit')?.textContent?.trim() || '';
    return `${formulaVal.textContent.trim()}${unit ? ' ' + unit : ''}`;
  }

  // 3. Explicit KPI outputs (GPA, Force, Math solvers, hashes, etc.)
  const kpi = workspace.querySelector<HTMLElement>('#gpa-result-val, [data-hg-out], .text-4xl.font-extrabold, .text-3xl.font-extrabold, pre, code');
  if (kpi?.textContent?.trim() && kpi.textContent.trim() !== '--') {
    return kpi.textContent.trim();
  }

  // 4. Primary non-empty textarea
  const anyArea = workspace.querySelector<HTMLTextAreaElement>('textarea');
  if (anyArea?.value?.trim()) return anyArea.value.trim();

  return '';
}

export async function extractPrimaryToolFiles(): Promise<File[]> {
  const workspace = document.querySelector<HTMLElement>('.tool-calculator-container');
  if (!workspace) return [];

  // 1. Check for uploaded files in file inputs
  const inputs = Array.from(workspace.querySelectorAll<HTMLInputElement>('input[type="file"]'));
  const uploaded: File[] = [];
  for (const input of inputs) {
    if (input.files?.length) {
      uploaded.push(...Array.from(input.files));
    }
  }
  if (uploaded.length > 0) return uploaded;

  // 2. Fall back to primary active canvas export (image editors, studios, redactors, PDF renders)
  const canvases = Array.from(workspace.querySelectorAll<HTMLCanvasElement>('canvas')).filter(
    (c) => c.width > 16 && c.height > 16 && !c.classList.contains('hidden')
  );
  const canvas = canvases[canvases.length - 1] || canvases[0];
  if (canvas) {
    const blob = await new Promise<Blob | null>((resolve) => {
      try {
        canvas.toBlob((b) => resolve(b), 'image/png');
      } catch {
        resolve(null);
      }
    });
    if (blob) {
      return [new File([blob], 'studentkit-output.png', { type: 'image/png', lastModified: Date.now() })];
    }
  }

  return [];
}

const CATEGORY_PIPE_TARGETS: Record<string, PipeTarget[]> = {
  Images: [
    { title: 'Image Compressor', href: '/tools/image-compress' },
    { title: 'Image Resizer', href: '/tools/image-resize' },
    { title: 'Image Format Converter', href: '/tools/image-convert' },
    { title: 'Photo Editor', href: '/tools/photo-editor' },
    { title: 'Images to PDF', href: '/tools/images-to-pdf' },
    { title: 'Text Watermark Stamper', href: '/tools/image-watermark' },
    { title: 'Blur & Redact Areas', href: '/tools/image-redact' },
    { title: 'Remove EXIF Metadata', href: '/tools/remove-metadata' }
  ],
  Social: [
    { title: 'Social Image Resizer', href: '/tools/social-image-resizer' },
    { title: 'Image Compressor', href: '/tools/image-compress' },
    { title: 'Images to PDF', href: '/tools/images-to-pdf' },
    { title: 'Text Watermark Stamper', href: '/tools/image-watermark' },
    { title: 'Social Character Counter', href: '/tools/social-character-counter' },
    { title: 'Line Break Formatter', href: '/tools/line-break-formatter' }
  ],
  PDF: [
    { title: 'Compress PDF', href: '/tools/pdf-compress' },
    { title: 'Merge Multiple PDFs', href: '/tools/pdf-merge' },
    { title: 'Split PDF Pages', href: '/tools/pdf-split' },
    { title: 'PDF to JPG', href: '/tools/pdf-to-jpg' },
    { title: 'PDF to PNG', href: '/tools/pdf-to-png' },
    { title: 'Extract PDF Text', href: '/tools/pdf-to-text' },
    { title: 'Watermark PDF', href: '/tools/pdf-watermark' },
    { title: 'Sign PDF', href: '/tools/pdf-sign' }
  ],
  Data: [
    { title: 'CSV Studio', href: '/tools/csv-studio' },
    { title: 'CSV Cleaner', href: '/tools/csv-cleaner' },
    { title: 'CSV Charts', href: '/tools/csv-chart' },
    { title: 'CSV to JSON', href: '/tools/csv-to-json' },
    { title: 'JSON Formatter', href: '/tools/json-formatter' },
    { title: 'CSV Analyzer', href: '/tools/csv-analyzer' }
  ],
  Developer: [
    { title: 'JSON Formatter', href: '/tools/json-formatter' },
    { title: 'Base64 Encoder', href: '/tools/base64' },
    { title: 'Base64 Decoder', href: '/tools/base64-decode' },
    { title: 'Code & Text Diff', href: '/tools/diff-checker' },
    { title: 'Regex Tester', href: '/tools/regex-tester' },
    { title: 'Hash Generator', href: '/tools/hash-generator' },
    { title: 'URL Encoder', href: '/tools/url-encoder' }
  ],
  Text: [
    { title: 'Word & Text Counter', href: '/tools/word-counter' },
    { title: 'Text Cleaner', href: '/tools/text-cleaner' },
    { title: 'Text Case Converter', href: '/tools/case-converter' },
    { title: 'Text Diff Checker', href: '/tools/text-diff' },
    { title: 'Find & Replace', href: '/tools/find-replace' },
    { title: 'Text to PDF', href: '/tools/text-to-pdf' },
    { title: 'Words to Pages', href: '/tools/words-to-pages-calculator' }
  ],
  Design: [
    { title: 'Color Palette Generator', href: '/tools/palette-generator' },
    { title: 'CSS Gradient Generator', href: '/tools/gradient-generator' },
    { title: 'SVG Optimizer', href: '/tools/svg-optimizer' },
    { title: 'Image Compressor', href: '/tools/image-compress' },
    { title: 'Screenshot Studio', href: '/tools/screenshot-studio' },
    { title: 'CSS Box Shadow', href: '/tools/css-shadow' }
  ],
  Media: [
    { title: 'Audio Trimmer', href: '/tools/audio-trimmer' },
    { title: 'Audio Volume Booster', href: '/tools/audio-volume' },
    { title: 'Normalize Audio', href: '/tools/normalize-audio' },
    { title: 'Audio Speed', href: '/tools/audio-speed' },
    { title: 'Audio Waveform Image', href: '/tools/audio-waveform' },
    { title: 'Audio to WAV', href: '/tools/audio-converter' }
  ],
  Files: [
    { title: 'ZIP Archive Creator', href: '/tools/zip-create' },
    { title: 'File Inspector', href: '/tools/file-inspector' },
    { title: 'File Type Detector', href: '/tools/file-type-detector' },
    { title: 'Encrypt File (AES-256)', href: '/tools/encrypt-file' },
    { title: 'Batch File Renamer', href: '/tools/batch-rename' },
    { title: 'Duplicate File Finder', href: '/tools/duplicate-files' }
  ],
  Security: [
    { title: 'EXIF & GPS Remover', href: '/tools/exif-remover' },
    { title: 'EXIF Metadata Viewer', href: '/tools/exif-viewer' },
    { title: 'Hash & HMAC Generator', href: '/tools/hash-generator' },
    { title: 'Encrypt File (AES-256)', href: '/tools/encrypt-file' },
    { title: 'JWT Decoder', href: '/tools/jwt-decoder' }
  ],
  'Academic & Grades': [
    { title: 'GPA Calculator', href: '/tools/gpa-calculator' },
    { title: 'CGPA to Percentage', href: '/tools/cgpa-percentage-calculator' },
    { title: 'Final Grade Calculator', href: '/tools/final-grade-calculator' },
    { title: 'Weighted Grade Calculator', href: '/tools/weighted-grade-calculator' },
    { title: 'Words to Pages', href: '/tools/words-to-pages-calculator' },
    { title: 'Text to PDF', href: '/tools/text-to-pdf' }
  ],
  Utilities: [
    { title: 'Percentage Calculator', href: '/tools/percentage-calculator' },
    { title: 'Compound Interest', href: '/tools/compound-interest-calculator' },
    { title: 'Simple Interest', href: '/tools/simple-interest-calculator' },
    { title: 'Margin & Markup', href: '/tools/margin-markup-calculator' },
    { title: 'Word & Text Counter', href: '/tools/word-counter' },
    { title: 'Text to PDF', href: '/tools/text-to-pdf' }
  ],
  Business: [
    { title: 'Invoice Generator', href: '/tools/invoice-generator' },
    { title: 'Receipt Generator', href: '/tools/receipt-generator' },
    { title: 'Quote Generator', href: '/tools/quote-generator' },
    { title: 'Margin & Markup', href: '/tools/margin-markup-calculator' },
    { title: 'Percentage Calculator', href: '/tools/percentage-calculator' },
    { title: 'Text to PDF', href: '/tools/text-to-pdf' }
  ]
};

const STEM_PIPE_TARGETS: PipeTarget[] = [
  { title: 'Descriptive Statistics', href: '/tools/statistics-calculator' },
  { title: 'Standard Deviation', href: '/tools/standard-deviation-calculator' },
  { title: 'Linear Regression', href: '/tools/linear-regression-calculator' },
  { title: 'Significant Figures', href: '/tools/significant-figures-calculator' },
  { title: 'Scientific Notation', href: '/tools/scientific-notation-calculator' },
  { title: 'Percentage Calculator', href: '/tools/percentage-calculator' },
  { title: 'Text to PDF', href: '/tools/text-to-pdf' }
];

const STEM_CATEGORIES = new Set([
  'Mathematics',
  'Geometry, Trigonometry & Matrices',
  'Calculus & Advanced Math',
  'Statistics & Probability',
  'Physics',
  'Chemistry',
  'Biology & Health Metrics'
]);

export function suggestPipeTargets(outputText: string, currentSlug: string, currentCategory = ''): PipeTarget[] {
  const trimmed = outputText.trim();
  const baseList: PipeTarget[] = CATEGORY_PIPE_TARGETS[currentCategory]
    ? [...CATEGORY_PIPE_TARGETS[currentCategory]]
    : STEM_CATEGORIES.has(currentCategory)
      ? [...STEM_PIPE_TARGETS]
      : [
          { title: 'Word & Text Counter', href: '/tools/word-counter' },
          { title: 'Text Cleaner', href: '/tools/text-cleaner' },
          { title: 'Base64 Encoder', href: '/tools/base64' },
          { title: 'Text to PDF', href: '/tools/text-to-pdf' },
          { title: 'Text Diff Checker', href: '/tools/text-diff' }
        ];

  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    baseList.unshift(
      { title: 'JSON Formatter', href: '/tools/json-formatter' },
      { title: 'CSV to JSON', href: '/tools/csv-to-json' }
    );
  } else if (trimmed.includes(',') && trimmed.includes('\n')) {
    baseList.unshift(
      { title: 'CSV Cleaner', href: '/tools/csv-cleaner' },
      { title: 'CSV to JSON', href: '/tools/csv-to-json' }
    );
  } else if (trimmed.includes('# ') || trimmed.includes('**')) {
    baseList.unshift({ title: 'Markdown Preview', href: '/tools/markdown-preview' });
  }

  const seen = new Set<string>();
  return baseList
    .filter((t) => {
      if (t.href.endsWith('/' + currentSlug) || seen.has(t.href)) return false;
      seen.add(t.href);
      return true;
    })
    .slice(0, 6);
}
