export interface SearchableTool {
  id: string;
  s: string;
  t: string;
  d: string;
  c: string;
  sc?: string;
  a?: string[];
  k?: string[];
}

export interface SearchHit<T extends SearchableTool = SearchableTool> {
  tool: T;
  score: number;
  matchedTerms: string[];
  reason: string;
}

interface PreparedTool<T extends SearchableTool> {
  raw: T;
  titleLower: string;
  descLower: string;
  catLower: string;
  titleTokens: string[];
  metaTokens: string[];
  descTokens: string[];
  catTokens: string[];
  allTokens: string[];
  titleSet: Set<string>;
  metaSet: Set<string>;
  descSet: Set<string>;
  catSet: Set<string>;
}

const STOP_WORDS = new Set([
  'i', 'im', 'ive', 'id', 'my', 'me', 'we', 'our', 'us', 'you', 'your',
  'a', 'an', 'the', 'this', 'that', 'these', 'those',
  'is', 'are', 'am', 'was', 'were', 'be', 'been', 'being',
  'have', 'has', 'had', 'do', 'does', 'did', 'done',
  'can', 'could', 'would', 'should', 'will', 'shall', 'may', 'might', 'must',
  'need', 'want', 'trying', 'try', 'like', 'help', 'please', 'pls',
  'to', 'for', 'of', 'on', 'in', 'at', 'by', 'with', 'from', 'into', 'onto', 'out', 'off', 'up', 'down', 'over', 'under', 'about',
  'and', 'or', 'but', 'so', 'if', 'then', 'than', 'because', 'while',
  'how', 'what', 'which', 'who', 'where', 'when', 'why',
  'find', 'show', 'give', 'get', 'tell', 'use', 'using', 'used',
  'tool', 'tools', 'app', 'site', 'website', 'online', 'calculator', 'calculators',
  'thing', 'something', 'anything', 'stuff', 'way', 'issue', 'problem', 'fix', 'solve',
  'very', 'really', 'just', 'only', 'also', 'too', 'much', 'many', 'cannot', 'cant', 'dont'
]);

const SPELLING_NORM: Record<string, string> = {
  colour: 'color',
  colours: 'color',
  optimise: 'optimize',
  optimiser: 'optimizer',
  analyse: 'analyze',
  analyser: 'analyzer',
  maths: 'math',
  centimetre: 'centimeter',
  kilometre: 'kilometer',
  metre: 'meter',
  litre: 'liter',
  cheque: 'check',
  grey: 'gray',
  summariser: 'summarizer',
  summarise: 'summarize',
  organisation: 'organization',
  mortage: 'mortgage',
  calc: 'calculate',
  caluclate: 'calculate',
  calulate: 'calculate',
  compres: 'compress',
  compresssion: 'compression',
  backround: 'background',
  backgroud: 'background',
  pasword: 'password',
  passwrod: 'password',
  avrg: 'average',
  avg: 'average',
  stdev: 'deviation',
  stddev: 'deviation',
  eqn: 'equation',
  eqns: 'equation',
  diff: 'diff',
  diffs: 'diff',
  pics: 'image',
  pic: 'image',
  imgs: 'image',
  img: 'image',
  docs: 'document',
  doc: 'document',
  ppt: 'pptx',
  powerpoint: 'pptx',
  slides: 'pptx',
  word: 'docx',
  excel: 'xlsx',
  spreadsheets: 'csv',
  spreadsheet: 'csv'
};

const SYNONYMS: Record<string, string[]> = {
  house: ['mortgage', 'home', 'property', 'housing', 'rent', 'loan', 'amortization'],
  home: ['house', 'mortgage', 'property', 'housing', 'rent', 'loan'],
  apartment: ['rent', 'housing', 'roommate', 'split', 'mortgage'],
  flat: ['rent', 'housing', 'roommate', 'split'],
  property: ['mortgage', 'house', 'home', 'escrow', 'tax', 'rent'],
  mortgage: ['house', 'home', 'loan', 'amortization', 'interest', 'property'],
  interest: ['mortgage', 'loan', 'emi', 'compound', 'simple', 'rate', 'amortization'],
  loan: ['emi', 'mortgage', 'debt', 'interest', 'payment', 'amortization', 'student'],
  emi: ['loan', 'mortgage', 'installment', 'payment', 'interest'],
  debt: ['loan', 'emi', 'mortgage', 'payoff', 'interest'],
  rent: ['housing', 'roommate', 'split', 'buy', 'apartment', 'mortgage'],
  roommate: ['rent', 'split', 'bill', 'expense', 'shared'],
  flatmate: ['rent', 'split', 'bill', 'expense', 'shared'],
  bill: ['split', 'tip', 'invoice', 'receipt', 'expense', 'tax'],
  dinner: ['bill', 'tip', 'split', 'restaurant', 'gratuity'],
  restaurant: ['tip', 'bill', 'split', 'gratuity'],
  tip: ['gratuity', 'bill', 'split', 'restaurant'],
  salary: ['wage', 'hourly', 'paycheck', 'income', 'annual'],
  wage: ['salary', 'hourly', 'income', 'pay'],
  retire: ['fire', 'savings', 'compound', 'investment', 'retirement'],
  retirement: ['fire', 'savings', 'compound', 'investment'],
  tax: ['gst', 'vat', 'sales', 'price', 'escrow'],
  discount: ['sale', 'coupon', 'off', 'percent', 'savings'],

  big: ['compress', 'shrink', 'reduce', 'size', 'resize'],
  large: ['compress', 'shrink', 'reduce', 'size', 'resize'],
  huge: ['compress', 'shrink', 'reduce', 'size', 'analyzer'],
  heavy: ['compress', 'shrink', 'reduce', 'size'],
  shrink: ['compress', 'reduce', 'size', 'resize', 'trim'],
  smaller: ['compress', 'reduce', 'resize', 'minify'],
  reduce: ['compress', 'shrink', 'size', 'resize'],
  size: ['compress', 'dimension', 'resize', 'bytes', 'kb', 'mb', 'analyzer'],
  compress: ['shrink', 'reduce', 'size', 'zip', 'minify', 'optimize'],
  combine: ['merge', 'join', 'interleave', 'zip', 'concat'],
  join: ['merge', 'combine', 'concat'],
  together: ['merge', 'combine', 'zip'],
  separate: ['split', 'extract', 'divide', 'slice'],
  cut: ['trim', 'split', 'crop', 'extract', 'clip'],
  remove: ['delete', 'strip', 'redact', 'clean', 'erase', 'unlock'],
  delete: ['remove', 'strip', 'clean', 'erase'],
  hide: ['redact', 'blur', 'pixelate', 'censor', 'protect'],
  censor: ['redact', 'blur', 'pixelate'],
  blur: ['pixelate', 'redact', 'soft', 'privacy'],
  lock: ['protect', 'password', 'encrypt', 'restrict'],
  unlock: ['decrypt', 'password', 'remove', 'open'],
  transparent: ['background', 'alpha', 'png', 'cutout'],
  background: ['transparent', 'backdrop', 'wallpaper', 'blur', 'remove'],
  passport: ['visa', 'photo', 'id', 'crop'],
  visa: ['passport', 'photo', 'id'],

  photo: ['image', 'picture', 'jpg', 'png', 'crop', 'edit'],
  picture: ['image', 'photo', 'jpg', 'png', 'crop'],
  image: ['photo', 'picture', 'png', 'jpg', 'webp', 'crop', 'resize', 'compress'],
  video: ['clip', 'mp4', 'webm', 'trim', 'compress', 'audio'],
  clip: ['video', 'trim', 'cut', 'audio'],
  audio: ['sound', 'wav', 'mp3', 'voice', 'trim', 'volume', 'waveform'],
  sound: ['audio', 'wav', 'volume', 'trim'],
  voice: ['speech', 'audio', 'microphone', 'dictate', 'transcribe'],
  speech: ['voice', 'audio', 'transcribe', 'text'],
  dictate: ['speech', 'voice', 'text'],
  louder: ['volume', 'boost', 'amplify', 'audio', 'gain'],
  quiet: ['volume', 'boost', 'louder', 'amplify', 'gain'],
  low: ['volume', 'boost', 'louder'],
  sideways: ['rotate', 'flip', 'orientation'],
  crooked: ['rotate', 'flip', 'orientation'],
  upside: ['rotate', 'flip', 'orientation'],
  volume: ['audio', 'louder', 'boost', 'mute', 'limiter'],

  grade: ['gpa', 'cgpa', 'marks', 'score', 'final', 'weighted', 'curve'],
  grades: ['gpa', 'cgpa', 'marks', 'score', 'weighted', 'final'],
  gpa: ['cgpa', 'grade', 'semester', 'cumulative', 'scale'],
  cgpa: ['gpa', 'percentage', 'grade', 'cumulative'],
  marks: ['grade', 'percentage', 'target', 'score', 'gpa'],
  score: ['grade', 'final', 'target', 'marks', 'z', 'sat'],
  exam: ['final', 'grade', 'countdown', 'study', 'marks', 'test'],
  final: ['grade', 'exam', 'score', 'target', 'course'],
  pass: ['final', 'target', 'grade', 'marks'],
  type: ['typing', 'wpm', 'keyboard', 'test'],
  fast: ['speed', 'wpm', 'typing', 'quick'],
  pull: ['extract', 'remove', 'strip'],
  rip: ['extract', 'audio', 'demux'],
  client: ['invoice', 'quote', 'receipt', 'bill', 'customer'],
  freelance: ['invoice', 'quote', 'bill', 'receipt', 'hourly'],
  attendance: ['bunk', 'skip', 'classes', 'absent', 'percent'],
  bunk: ['attendance', 'skip', 'miss', 'classes'],
  skip: ['attendance', 'bunk', 'classes'],
  study: ['planner', 'pomodoro', 'notes', 'cornell', 'timetable', 'countdown'],
  timetable: ['schedule', 'class', 'planner', 'calendar'],
  citation: ['bibliography', 'apa', 'mla', 'chicago', 'ieee', 'reference'],
  bibliography: ['citation', 'apa', 'mla', 'reference'],
  resume: ['cv', 'ats', 'job', 'career'],
  cv: ['resume', 'ats', 'academic'],

  essay: ['word', 'text', 'reading', 'pages', 'diff', 'duplicate', 'citation'],
  paper: ['word', 'pages', 'citation', 'latex', 'pdf', 'essay'],
  compare: ['diff', 'difference', 'versus', 'side', 'changes'],
  difference: ['diff', 'compare', 'date', 'percent', 'change'],
  different: ['diff', 'compare', 'changes'],
  count: ['counter', 'word', 'character', 'page', 'statistics'],
  pages: ['page', 'pdf', 'words', 'split', 'merge', 'extract'],
  typing: ['wpm', 'speed', 'keyboard', 'test', 'accuracy'],
  wpm: ['typing', 'speed', 'reading', 'test'],

  quadratic: ['parabola', 'roots', 'discriminant', 'polynomial', 'equation'],
  equation: ['solver', 'quadratic', 'simultaneous', 'linear', 'differential', 'chemical'],
  derivative: ['differentiate', 'calculus', 'slope', 'partial', 'tangent'],
  differentiate: ['derivative', 'calculus', 'partial'],
  integral: ['integrate', 'antiderivative', 'calculus', 'area'],
  integrate: ['integral', 'calculus', 'numerical'],
  average: ['mean', 'statistics', 'median', 'gpa', 'weighted'],
  deviation: ['variance', 'statistics', 'spread', 'normal', 'z'],
  variance: ['deviation', 'statistics', 'spread'],
  molarity: ['dilution', 'molar', 'solution', 'concentration', 'chemistry'],
  concentration: ['molarity', 'dilution', 'ph', 'solution'],
  molecule: ['molar', 'mass', 'moles', 'molecular', 'formula'],
  molecular: ['molar', 'mass', 'weight', 'formula'],
  gas: ['ideal', 'pressure', 'volume', 'kelvin', 'nrt'],
  triangle: ['pythagorean', 'hypotenuse', 'angle', 'area', 'trigonometric'],
  angle: ['trigonometric', 'triangle', 'radian', 'degree', 'circle'],
  speed: ['velocity', 'kinematics', 'wpm', 'typing', 'acceleration'],
  velocity: ['kinematics', 'projectile', 'speed', 'acceleration', 'momentum'],

  ip: ['subnet', 'cidr', 'ipv4', 'ipv6', 'network', 'mask'],
  network: ['subnet', 'cidr', 'ip', 'bandwidth'],
  password: ['passphrase', 'entropy', 'unlock', 'protect', 'generator', 'random'],
  qr: ['barcode', 'wifi', 'vcard', 'scan', 'code'],
  folder: ['zip', 'archive', 'file', 'batch', 'size'],
  zip: ['archive', 'extract', 'compress', 'create', 'batch'],
  convert: ['converter', 'transform', 'export', 'format'],
  chart: ['graph', 'plot', 'plotter', 'csv', 'visualize'],
  graph: ['chart', 'plotter', 'function', 'visualizer', 'network'],
  heart: ['bpm', 'training', 'pulse', 'calories'],
  weight: ['bmi', 'bmr', 'molar', 'mass', 'calorie'],
  diet: ['calorie', 'bmr', 'tdee', 'bmi']
};

interface IntentRule {
  test: RegExp;
  boostTerms: string[];
  boostSlugs?: string[];
  bonus: number;
}

const INTENT_RULES: IntentRule[] = [
  {
    test: /\b(house|home|housing|apartment|property|real estate)\b.*\b(interest|loan|payment|monthly|emi|payoff|mortgage|rate)\b|\b(interest|loan|payment|mortgage)\b.*\b(house|home|property)\b/i,
    boostTerms: ['mortgage', 'amortization', 'loan', 'property', 'interest'],
    boostSlugs: ['mortgage-calculator', 'loan-calculator', 'emi-calculator', 'rent-vs-buy'],
    bonus: 75
  },
  {
    test: /\b(rent\s*(vs|or|versus)\s*buy|buy\s*(a|my)?\s*(house|home)|buy\s*(or|vs)\s*rent)\b/i,
    boostTerms: ['rent', 'buy', 'housing', 'mortgage', 'equity'],
    boostSlugs: ['rent-vs-buy', 'mortgage-calculator'],
    bonus: 85
  },
  {
    test: /\b(split|share|divide)\b.*\b(rent|roommate|flatmate|apartment|utilities)\b|\b(roommate|flatmate)\b/i,
    boostTerms: ['rent', 'split', 'roommate', 'shared'],
    boostSlugs: ['rent-split-calculator'],
    bonus: 80
  },
  {
    test: /\b(split|divide)\b.*\b(bill|dinner|meal|lunch|restaurant|check|tab)\b|\b(tip|gratuity)\b/i,
    boostTerms: ['tip', 'bill', 'split', 'gratuity'],
    boostSlugs: ['tip-bill-split-calculator', 'split-bill'],
    bonus: 75
  },
  {
    test: /\b(student\s*loan|college\s*loan|education\s*loan)\b/i,
    boostTerms: ['student', 'loan', 'emi'],
    boostSlugs: ['student-loan-calculator', 'loan-calculator'],
    bonus: 80
  },
  {
    test: /\b(pdf)\b.*\b(huge|bloated|size\s*breakdown|images\s*(and|or)\s*fonts|why.*(big|large|huge))\b/i,
    boostTerms: ['pdf', 'size', 'analyzer', 'inspector', 'fonts'],
    boostSlugs: ['pdf-size-analyzer', 'pdf-inspector', 'pdf-fonts'],
    bonus: 95
  },
  {
    test: /\b(png|jpg|jpeg|webp|image|images|photo|photos)\b.*\b(to|into)\b.*\b(animated\s*)?gif\b/i,
    boostTerms: ['gif', 'maker', 'animated', 'images'],
    boostSlugs: ['gif-maker', 'gif-maker-media'],
    bonus: 80
  },
  {
    test: /\b(pdf)\b.*\b(too\s*(big|large|heavy)|shrink|smaller|reduce|compress|mb|kb|limit|email|upload)\b|\b(too\s*(big|large|heavy)|shrink|reduce|compress)\b.*\b(pdf)\b/i,
    boostTerms: ['pdf', 'compress', 'shrink', 'size'],
    boostSlugs: ['pdf-compress', 'pdf-size-analyzer'],
    bonus: 85
  },
  {
    test: /\b(image|photo|picture|pic|png|jpg|jpeg)\b.*\b(too\s*(big|large|heavy)|shrink|smaller|reduce|compress|mb|kb|limit|upload)\b|\b(too\s*(big|large|heavy)|shrink|reduce|compress)\b.*\b(image|photo|picture|pic)\b/i,
    boostTerms: ['image', 'compress', 'shrink', 'size'],
    boostSlugs: ['image-compress', 'batch-compress'],
    bonus: 85
  },
  {
    test: /\b(video|clip|mp4|recording)\b.*\b(too\s*(big|large|heavy)|shrink|smaller|reduce|compress|mb|size)\b|\b(compress|shrink)\b.*\b(video|clip)\b/i,
    boostTerms: ['video', 'compress', 'size'],
    boostSlugs: ['video-compress'],
    bonus: 85
  },
  {
    test: /\b(combine|join|merge|put\s*together)\b.*\b(pdf|pdfs|document|documents|files|pages)\b|\b(pdf|pdfs)\b.*\b(combine|join|merge|together)\b/i,
    boostTerms: ['pdf', 'merge', 'combine'],
    boostSlugs: ['pdf-merge', 'pdf-interleave'],
    bonus: 85
  },
  {
    test: /\b(separate|split|cut|extract|pull\s*out)\b.*\b(pdf|pages)\b/i,
    boostTerms: ['pdf', 'split', 'extract', 'pages'],
    boostSlugs: ['pdf-split', 'pdf-extract', 'pdf-delete-pages'],
    bonus: 75
  },
  {
    test: /\b(remove|delete|transparent|cut\s*out|clear)\b.*\b(background|bg|white)\b|\b(background)\b.*\b(transparent|remove)\b/i,
    boostTerms: ['background', 'transparent', 'remove'],
    boostSlugs: ['remove-background', 'remove-white-background'],
    bonus: 85
  },
  {
    test: /\b(what\s*(score|grade|marks)|score\s*(do\s*i)?\s*need|need\s*(on|in)\s*(the|my)?\s*final|pass\s*(the|my)?\s*(class|course|exam)|get\s*an\s*a)\b/i,
    boostTerms: ['final', 'grade', 'score', 'target', 'gpa'],
    boostSlugs: ['final-grade-calculator', 'target-marks-calculator', 'gpa-what-if'],
    bonus: 85
  },
  {
    test: /\b(miss|skip|bunk)\b.*\b(class|classes|lecture|lectures)\b|\b(attendance)\b/i,
    boostTerms: ['attendance', 'bunk', 'classes'],
    boostSlugs: ['attendance-calculator'],
    bonus: 85
  },
  {
    test: /\b(compare|diff|difference|differences|changed)\b.*\b(text|essay|essays|draft|drafts|file|code|json|pdf)\b/i,
    boostTerms: ['diff', 'compare', 'difference'],
    boostSlugs: ['text-diff', 'diff-checker', 'pdf-compare', 'json-diff', 'markdown-diff'],
    bonus: 75
  },
  {
    test: /\b(word|docx)\b.*\b(pdf)\b|\b(convert|turn)\b.*\b(word|docx)\b.*\b(pdf)\b/i,
    boostTerms: ['docx', 'word', 'pdf', 'converter'],
    boostSlugs: ['docx-to-pdf'],
    bonus: 90
  },
  {
    test: /\b(extract|rip|pull|get|save|separate)\b.*\b(audio|sound|soundtrack|music|track)\b.*\b(video|mp4|clip|movie)\b|\b(video|mp4|clip)\b.*\b(to\s*audio|to\s*wav|extract\s*audio)\b/i,
    boostTerms: ['extract', 'audio', 'video'],
    boostSlugs: ['extract-audio'],
    bonus: 95
  },
  {
    test: /\b(passport|visa|id)\b.*\b(photo|picture|pic|size)\b/i,
    boostTerms: ['passport', 'photo'],
    boostSlugs: ['passport-photo'],
    bonus: 90
  },
  {
    test: /\b(wifi|wi-fi)\b.*\b(qr|share|scan|password)\b/i,
    boostTerms: ['wifi', 'qr', 'code'],
    boostSlugs: ['wifi-qr', 'qr-generator'],
    bonus: 90
  },
  {
    test: /\b(blur|pixelate|hide|censor|redact)\b.*\b(face|plate|number|sensitive|area|photo|image|pdf)\b/i,
    boostTerms: ['redact', 'blur', 'pixelate'],
    boostSlugs: ['image-redact', 'image-pixelate', 'blur-image', 'pdf-redact'],
    bonus: 75
  },
  {
    test: /\b(unlock|remove\s*password|forgot\s*password|open\s*locked)\b.*\b(pdf)\b/i,
    boostTerms: ['pdf', 'unlock', 'password'],
    boostSlugs: ['pdf-unlock'],
    bonus: 85
  },
  {
    test: /\b(protect|lock|add\s*password|encrypt)\b.*\b(pdf)\b/i,
    boostTerms: ['pdf', 'protect', 'password', 'encrypt'],
    boostSlugs: ['pdf-protect', 'pdf-change-password'],
    bonus: 85
  },
  {
    test: /\b(balance)\b.*\b(chemical|reaction|equation)\b/i,
    boostTerms: ['chemical', 'reaction', 'balancer'],
    boostSlugs: ['chemical-equation-balancer'],
    bonus: 85
  },
  {
    test: /\b(typing\s*speed|how\s*fast\s*(do\s*i\s*|i\s*)?type|wpm|words\s*per\s*minute)\b/i,
    boostTerms: ['typing', 'wpm', 'speed', 'test'],
    boostSlugs: ['typing-test'],
    bonus: 95
  },
  {
    test: /\b(under|below|less\s*than|max|limit|to)\s*\d+\s*(kb|mb)\b/i,
    boostTerms: ['compress', 'size', 'shrink', 'reduce'],
    boostSlugs: ['pdf-compress', 'image-compress', 'video-compress'],
    bonus: 55
  },
  {
    test: /\b(16:9|9:16|4:3|1:1|aspect\s*ratio)\b/i,
    boostTerms: ['aspect', 'ratio', 'crop', 'resize'],
    boostSlugs: ['aspect-ratio', 'image-crop', 'image-resize'],
    bonus: 70
  },
  {
    test: /\b(photo|image|picture|pic)\b.*\b(sideways|crooked|upside\s*down|rotate|orientation|flip)\b|\b(sideways|crooked|upside\s*down)\b.*\b(photo|image|picture|pic)\b/i,
    boostTerms: ['image', 'rotate', 'flip'],
    boostSlugs: ['image-rotate', 'image-flip'],
    bonus: 90
  },
  {
    test: /\b(invoice|bill|quote|receipt)\b.*\b(freelance|client|customer|tax|pdf)\b/i,
    boostTerms: ['invoice', 'generator', 'bill', 'receipt'],
    boostSlugs: ['invoice-generator', 'quote-generator', 'receipt-generator'],
    bonus: 45
  }
];

export const escapeHtml = (str: string) =>
  str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const stemToken = (raw: string): string => {
  const mapped = SPELLING_NORM[raw] || raw;
  if (mapped.length <= 3) return mapped;
  if (mapped.endsWith('ies') && mapped.length > 4) return mapped.slice(0, -3) + 'y';
  if (mapped.endsWith('ing') && mapped.length > 5) return mapped.slice(0, -3);
  if (mapped.endsWith('ied') && mapped.length > 4) return mapped.slice(0, -3) + 'y';
  if (mapped.endsWith('ed') && mapped.length > 4 && !mapped.endsWith('eed')) return mapped.slice(0, -2);
  if (mapped.endsWith('es') && mapped.length > 4 && /(ches|shes|sses|xes|zes)$/.test(mapped)) {
    return mapped.slice(0, -2);
  }
  if (mapped.endsWith('s') && mapped.length > 3 && !/(ss|us|is)$/.test(mapped)) {
    return mapped.slice(0, -1);
  }
  return mapped;
};

export const tokenizeText = (text: string): string[] => {
  const rawTokens = text
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/%/g, ' percent ')
    .replace(/[^a-z0-9.+#]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  const out: string[] = [];
  for (const tok of rawTokens) {
    const clean = tok.replace(/^\.+|\.+$/g, '');
    if (!clean) continue;
    out.push(clean);
    const stemmed = stemToken(clean);
    if (stemmed !== clean) out.push(stemmed);
  }
  return out;
};

const editDistanceWithin = (a: string, b: string, maxDist: number): boolean => {
  const la = a.length;
  const lb = b.length;
  if (Math.abs(la - lb) > maxDist) return false;
  if (a === b) return true;
  if (Math.min(la, lb) < 4) return false;

  const dp = new Array<number>(lb + 1);
  for (let j = 0; j <= lb; j++) dp[j] = j;

  for (let i = 1; i <= la; i++) {
    let prev = dp[0];
    dp[0] = i;
    let rowMin = dp[0];
    for (let j = 1; j <= lb; j++) {
      const temp = dp[j];
      if (a[i - 1] === b[j - 1]) {
        dp[j] = prev;
      } else {
        dp[j] = 1 + Math.min(prev, dp[j], dp[j - 1]);
      }
      prev = temp;
      if (dp[j] < rowMin) rowMin = dp[j];
    }
    if (rowMin > maxDist) return false;
  }
  return dp[lb] <= maxDist;
};

export class LocalProblemSearch<T extends SearchableTool> {
  private prepared: PreparedTool<T>[];
  private idf = new Map<string, number>();

  constructor(tools: T[]) {
    this.prepared = tools.map((tool) => {
      const titleLower = tool.t.toLowerCase();
      const descLower = (tool.d || '').toLowerCase();
      const catLower = `${tool.c} ${tool.sc || ''}`.toLowerCase();
      const metaText = [tool.s.replace(/-/g, ' '), ...(tool.a || []), ...(tool.k || [])].join(' ');

      const titleTokens = tokenizeText(tool.t);
      const metaTokens = tokenizeText(metaText);
      const descTokens = tokenizeText(tool.d || '');
      const catTokens = tokenizeText(catLower);
      const allSet = new Set([...titleTokens, ...metaTokens, ...descTokens, ...catTokens]);

      return {
        raw: tool,
        titleLower,
        descLower,
        catLower,
        titleTokens,
        metaTokens,
        descTokens,
        catTokens,
        allTokens: Array.from(allSet),
        titleSet: new Set(titleTokens),
        metaSet: new Set(metaTokens),
        descSet: new Set(descTokens),
        catSet: new Set(catTokens)
      };
    });

    const docFreq = new Map<string, number>();
    const totalDocs = Math.max(1, this.prepared.length);
    for (const doc of this.prepared) {
      for (const tok of doc.allTokens) {
        docFreq.set(tok, (docFreq.get(tok) || 0) + 1);
      }
    }
    for (const [tok, df] of docFreq.entries()) {
      this.idf.set(tok, Math.log(1 + (totalDocs - df + 0.5) / (df + 0.5)));
    }
  }

  search(rawQuery: string, limit = 15): SearchHit<T>[] {
    const q = rawQuery.trim().toLowerCase();
    if (!q) return [];

    // 1. Parse raw tokens and remove conversational stop words
    const rawWords = q
      .replace(/&/g, ' and ')
      .replace(/%/g, ' percent ')
      .replace(/[^a-z0-9.+#]+/g, ' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    const meaningful = rawWords.filter((w) => !STOP_WORDS.has(w));
    const coreWords = meaningful.length > 0 ? meaningful : rawWords;

    // 2. Match phrase-level problem intents
    const intentBoostTerms = new Set<string>();
    const intentBoostSlugs = new Map<string, number>();
    let intentBoostTotal = 0;

    for (const rule of INTENT_RULES) {
      if (rule.test.test(q)) {
        for (const t of rule.boostTerms) {
          intentBoostTerms.add(t);
          intentBoostTerms.add(stemToken(t));
        }
        (rule.boostSlugs || []).forEach((slug, idx) => {
          const factor = idx === 0 ? 1 : idx === 1 ? 0.8 : idx === 2 ? 0.65 : 0.45;
          intentBoostSlugs.set(slug, Math.max(intentBoostSlugs.get(slug) || 0, rule.bonus * factor));
        });
        intentBoostTotal = Math.max(intentBoostTotal, rule.bonus * 0.45);
      }
    }

    // 3. Build per-concept token groups (direct token + stem + synonyms)
    interface ConceptGroup {
      label: string;
      direct: string[];
      expanded: string[];
    }

    const concepts: ConceptGroup[] = [];
    const seenConcept = new Set<string>();
    for (const w of coreWords) {
      const normalized = SPELLING_NORM[w] || w;
      const stemmed = stemToken(normalized);
      if (seenConcept.has(stemmed)) continue;
      seenConcept.add(stemmed);

      const direct = Array.from(new Set([w, normalized, stemmed]));
      const synList = SYNONYMS[normalized] || SYNONYMS[stemmed] || [];
      const expanded: string[] = [];
      for (const s of synList) {
        expanded.push(s);
        const st = stemToken(s);
        if (st !== s) expanded.push(st);
      }
      concepts.push({
        label: normalized,
        direct,
        expanded: Array.from(new Set(expanded))
      });
    }

    const results: SearchHit<T>[] = [];
    const totalConcepts = Math.max(1, concepts.length);

    for (const doc of this.prepared) {
      let score = 0;
      let matchedConcepts = 0;
      const matchedTerms: string[] = [];

      // Exact phrase bonuses
      if (doc.titleLower === q) score += 260;
      else if (doc.titleLower.startsWith(q)) score += 170;
      else if (doc.titleLower.includes(q)) score += 115;
      else if (doc.descLower.includes(q)) score += 65;

      // Concept-by-concept weighted scoring
      for (const concept of concepts) {
        let conceptBest = 0;

        for (const tok of concept.direct) {
          const idfWeight = Math.min(3.4, Math.max(0.75, (this.idf.get(tok) || 1.8) * 0.48));
          if (doc.titleSet.has(tok)) {
            conceptBest = Math.max(conceptBest, 46 * idfWeight);
          } else if (doc.metaSet.has(tok)) {
            conceptBest = Math.max(conceptBest, 30 * idfWeight);
          } else if (doc.descSet.has(tok)) {
            conceptBest = Math.max(conceptBest, 13 * idfWeight);
          } else if (doc.catSet.has(tok)) {
            conceptBest = Math.max(conceptBest, 10 * idfWeight);
          } else if (tok.length >= 3) {
            // Substring prefix match inside tokens (great for partial typing like "mortg")
            if (doc.titleTokens.some((dt) => dt.startsWith(tok))) {
              conceptBest = Math.max(conceptBest, 28 * idfWeight);
            } else if (doc.metaTokens.some((dt) => dt.startsWith(tok))) {
              conceptBest = Math.max(conceptBest, 20 * idfWeight);
            } else if (doc.descTokens.some((dt) => dt.startsWith(tok))) {
              conceptBest = Math.max(conceptBest, 9 * idfWeight);
            } else if (tok.length >= 4 && conceptBest === 0) {
              // Typo tolerance via edit distance <= 1 (or <= 2 for long terms)
              const maxDist = tok.length >= 7 ? 2 : 1;
              if (doc.titleTokens.some((dt) => editDistanceWithin(tok, dt, maxDist))) {
                conceptBest = Math.max(conceptBest, 18 * idfWeight);
              } else if (doc.metaTokens.some((dt) => editDistanceWithin(tok, dt, maxDist))) {
                conceptBest = Math.max(conceptBest, 12 * idfWeight);
              }
            }
          }
        }

        // Expanded synonym terms (when direct match didn't already saturate)
        if (conceptBest < 22) {
          for (const syn of concept.expanded) {
            const idfWeight = Math.min(2.6, Math.max(0.7, (this.idf.get(syn) || 1.6) * 0.4));
            if (doc.titleSet.has(syn)) {
              conceptBest = Math.max(conceptBest, 24 * idfWeight);
            } else if (doc.metaSet.has(syn)) {
              conceptBest = Math.max(conceptBest, 19 * idfWeight);
            } else if (doc.descSet.has(syn)) {
              conceptBest = Math.max(conceptBest, 13 * idfWeight);
            } else if (doc.catSet.has(syn)) {
              conceptBest = Math.max(conceptBest, 8 * idfWeight);
            }
          }
        }

        if (conceptBest > 0) {
          matchedConcepts++;
          matchedTerms.push(concept.label);
          score += conceptBest;
        }
      }

      // Multi-concept coverage bonus so matching multiple user intent terms strongly wins
      if (totalConcepts > 1 && matchedConcepts > 0) {
        const ratio = matchedConcepts / totalConcepts;
        score += ratio * ratio * 48;
      }

      // Intent rule boosts (slug-level + term-level)
      const slugBoost = intentBoostSlugs.get(doc.raw.s);
      if (slugBoost) {
        score += slugBoost;
      } else if (intentBoostTerms.size > 0) {
        let termHits = 0;
        for (const t of intentBoostTerms) {
          if (doc.titleSet.has(t) || doc.metaSet.has(t)) termHits++;
        }
        if (termHits > 0) {
          score += Math.min(intentBoostTotal, termHits * 11);
        }
      }

      // Minimum quality gate so noisy single-stop-word hits don't pollute multi-word queries
      const minThreshold = totalConcepts >= 2 ? 12 : 8;
      if (score >= minThreshold) {
        results.push({
          tool: doc.raw,
          score,
          matchedTerms,
          reason: doc.raw.d || doc.raw.c
        });
      }
    }

    results.sort((a, b) => b.score - a.score || a.tool.t.length - b.tool.t.length);
    return results.slice(0, limit);
  }
}
