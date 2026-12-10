export interface Category {
  id: string;
  name: string;
  description: string;
  icon?: string;
}

export interface Tool {
  id: string;
  title: string;
  description: string;
  slug: string;
  category: string;
  subcategory?: string;
  icon: string;
  keywords?: string[];
  popular?: boolean;
  featured?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  component?: string;
  formulaConfig?: {
    inputs: { id: string; label: string; placeholder?: string; type?: string }[];
    expression: string;
    outputLabel: string;
    outputUnit?: string;
  };
  medicalDisclaimer?: boolean;
  aliases?: string[];
  related?: string[];
}

export const getCategorySlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const categories: Category[] = [
  {
    "id": "images",
    "name": "Images",
    "description": "Edit, compress, resize, crop, convert, frame, and remove backgrounds from images in your browser.",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z\" /></svg>"
  },
  {
    "id": "pdf",
    "name": "PDF",
    "description": "Merge, split, compress, annotate, sign, redact, and convert PDFs and documents locally.",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z\" /></svg>"
  },
  {
    "id": "data",
    "name": "Data",
    "description": "Explore, clean, chart, validate, and transform CSV, JSON, YAML, and tabular datasets.",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 0 1-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-7.5A1.125 1.125 0 0 1 12 18.375m9.75-12.75c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125m19.5 0v1.5c0 .621-.504 1.125-1.125 1.125M2.25 5.625v1.5c0 .621.504 1.125 1.125 1.125m0 0h17.25m-17.25 0h7.5c.621 0 1.125.504 1.125 1.125M3.375 8.25c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m17.25-3.75h-7.5c-.621 0-1.125.504-1.125 1.125m8.625-1.125c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125\" /></svg>"
  },
  {
    "id": "developer",
    "name": "Developer",
    "description": "Formatters, regex, encoders, API tools, networking, binary/logic systems, and code utilities.",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5\" /></svg>"
  },
  {
    "id": "text",
    "name": "Text",
    "description": "Word counters, Markdown tools, text cleaners, case converters, diffs, and writing utilities.",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10\" /></svg>"
  },
  {
    "id": "design",
    "name": "Design",
    "description": "Color pickers, palettes, gradients, shadows, SVG optimizers, typography scales, and CSS generators.",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-2.245c0-.399-.078-.78-.22-1.128Zm0 0a15.998 15.998 0 0 0 3.388-1.62m-5.043-.025a15.994 15.994 0 0 1 1.622-3.395m3.42 3.42a15.995 15.995 0 0 0 4.764-4.648l3.876-5.814a1.151 1.151 0 0 0-1.597-1.597L14.146 6.32a15.996 15.996 0 0 0-4.649 4.763m3.42 3.42a6.776 6.776 0 0 0-3.42-3.42\" /></svg>"
  },
  {
    "id": "files",
    "name": "Files",
    "description": "Inspect file types, browse or build ZIP archives, batch rename, find duplicates, and encrypt files.",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z\" /></svg>"
  },
  {
    "id": "utilities",
    "name": "Utilities",
    "description": "Unit converters, everyday student finance, QR codes, timers, date tools, and quick calculators.",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.07a4.5 4.5 0 0 0 4.486-6.32l-3.27 3.27-2.54-2.54 3.27-3.27a4.5 4.5 0 0 0-6.32 4.486c.118.58.094 1.193-.07 1.743m0 0a5.002 5.002 0 0 1-.41 1.278l-2.496 3.03\" /></svg>"
  },
  {
    "id": "business",
    "name": "Business",
    "description": "Invoices, receipts, quotes, profit margin, markup, break-even, and marketing calculators.",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0\" /></svg>"
  },
  {
    "id": "social",
    "name": "Social",
    "description": "Social post & thumbnail makers, safe-area resizers, character limits, and thread splitters.",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.217 10.907a2.25 2.25 0 1 0 0 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186 9.566-5.314m-9.566 7.5 9.566 5.314m0 0a2.25 2.25 0 1 0 3.935 2.186 2.25 2.25 0 0 0-3.935-2.186Zm0-12.814a2.25 2.25 0 1 0 3.933-2.185 2.25 2.25 0 0 0-3.933 2.185Z\" /></svg>"
  },
  {
    "id": "security",
    "name": "Security",
    "description": "Password generators, EXIF stripping, text & file encryption, hashes, and key utilities.",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z\" /></svg>"
  },
  {
    "id": "media",
    "name": "Media",
    "description": "Audio & video trimming, cropping, speed/pitch editing, waveforms, and screen/voice recorders.",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z\" /></svg>"
  },
  {
    "id": "academic-grades",
    "name": "Academic & Grades",
    "description": "GPA, CGPA, target marks, attendance forecasting, and exam grade calculations.",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342\" /></svg>"
  },
  {
    "id": "mathematics",
    "name": "Mathematics",
    "description": "Quadratic equations, linear systems, polynomials, fractions, percentages, and number theory.",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.75 15.75V18a2.25 2.25 0 0 1-2.25 2.25h-6A2.25 2.25 0 0 1 5.25 18v-6A2.25 2.25 0 0 1 7.5 9.75h2.25m4.5 0a2.25 2.25 0 0 0-2.25-2.25h-6A2.25 2.25 0 0 0 3.75 9.75v6A2.25 2.25 0 0 0 6 18h2.25\" /></svg>"
  },
  {
    "id": "geometry-trigonometry-matrices",
    "name": "Geometry, Trigonometry & Matrices",
    "description": "Triangles, circles, polygon area, 3D volume, trigonometry, vectors, and matrix operations.",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M5.25 7.5A2.25 2.25 0 0 1 7.5 5.25h9a2.25 2.25 0 0 1 2.25 2.25v9a2.25 2.25 0 0 1-2.25 2.25h-9a2.25 2.25 0 0 1-2.25-2.25v-9Z\" /></svg>"
  },
  {
    "id": "calculus-advanced-math",
    "name": "Calculus & Advanced Math",
    "description": "Differentiation, integration, limits, power series, and differential equations.",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-3-3m10.5 3-3-3\" /></svg>"
  },
  {
    "id": "statistics-probability",
    "name": "Statistics & Probability",
    "description": "Descriptive statistics, normal curves, confidence intervals, regressions, and distributions.",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z\" /></svg>"
  },
  {
    "id": "physics",
    "name": "Physics",
    "description": "Kinematics, forces, energy, momentum, circuits, optics, wave mechanics, and fluids.",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z\" /></svg>"
  },
  {
    "id": "chemistry",
    "name": "Chemistry",
    "description": "Molar mass, stoichiometry, gas laws, pH, buffers, half-life, and electrochemistry.",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.942A4.5 4.5 0 0 1 15.918 17H8.082a4.5 4.5 0 0 1-2.312-.758L4.2 15.3\" /></svg>"
  },
  {
    "id": "biology-health",
    "name": "Biology & Health Metrics",
    "description": "Genetics crosses, DNA analysis, population genetics, BMI, BMR, and hydration metrics.",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z\" /></svg>"
  }
];

export const tools: Tool[] = [
  {
    "id": "gpa-calculator",
    "title": "GPA Calculator (4.0 Scale)",
    "description": "Calculate your college GPA on the standard 4.0 scale with custom course credit hours, letter grades, and academic standing.",
    "slug": "gpa-calculator",
    "category": "Academic & Grades",
    "subcategory": "GPA & CGPA",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342\" /></svg>",
    "keywords": [
      "gpa",
      "grade point average",
      "college gpa",
      "semester gpa",
      "cumulative gpa",
      "4.0 scale"
    ],
    "popular": true
  },
  {
    "id": "cgpa-percentage-calculator",
    "title": "CGPA to Percentage Calculator",
    "description": "Convert CGPA to percentage using CBSE (9.5), direct 10-point, Mumbai University, US 4.0, or custom university multipliers.",
    "slug": "cgpa-percentage-calculator",
    "category": "Academic & Grades",
    "subcategory": "GPA & CGPA",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342\" /></svg>",
    "keywords": [
      "cgpa to percentage",
      "percentage to cgpa",
      "cbse cgpa converter",
      "aicte multiplier",
      "10 point cgpa"
    ],
    "popular": true
  },
  {
    "id": "final-grade-calculator",
    "title": "Final Grade Calculator",
    "description": "Find the exact grade or score you need on your final exam to achieve your target overall course letter grade.",
    "slug": "final-grade-calculator",
    "category": "Academic & Grades",
    "subcategory": "Exam Planning",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342\" /></svg>",
    "keywords": [
      "final exam calculator",
      "what do i need on final",
      "target grade",
      "exam grade requirement"
    ],
    "popular": true
  },
  {
    "id": "weighted-grade-calculator",
    "title": "Weighted Grade Calculator",
    "description": "Calculate your overall weighted class average based on homework, quiz, lab, midterm, and final exam percentage weights.",
    "slug": "weighted-grade-calculator",
    "category": "Academic & Grades",
    "subcategory": "Grade Weighting",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342\" /></svg>",
    "keywords": [
      "weighted grade",
      "class average",
      "syllabus weighting",
      "percentage grade",
      "grade breakdown"
    ]
  },
  {
    "id": "attendance-calculator",
    "title": "Attendance Calculator & Bunk Planner",
    "description": "Calculate your current attendance percentage, check if you meet 75%/85% criteria, and plan safe lecture skips.",
    "slug": "attendance-calculator",
    "category": "Academic & Grades",
    "subcategory": "Attendance",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342\" /></svg>",
    "keywords": [
      "attendance tracker",
      "bunk planner",
      "75 attendance criteria",
      "classes to attend",
      "safe skips"
    ],
    "popular": true
  },
  {
    "id": "target-marks-calculator",
    "title": "Target Marks Calculator",
    "description": "Determine the exact marks needed in upcoming internal exams, assignments, and finals to reach your target semester score.",
    "slug": "target-marks-calculator",
    "category": "Academic & Grades",
    "subcategory": "Exam Planning",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342\" /></svg>",
    "keywords": [
      "required marks",
      "target score",
      "internal marks calculator",
      "exam target"
    ]
  },
  {
    "id": "grade-converter",
    "title": "Grade & Letter Scale Converter",
    "description": "Convert seamlessly between letter grades (A+, A, B), percentage intervals, and 4.0 grade point averages.",
    "slug": "grade-converter",
    "category": "Academic & Grades",
    "subcategory": "Grade Weighting",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342\" /></svg>",
    "keywords": [
      "letter grade converter",
      "gpa scale",
      "percentage to letter grade",
      "grade point chart"
    ]
  },
  {
    "id": "marks-percentage-calculator",
    "title": "Marks & Percentage Total Calculator",
    "description": "Calculate your total marks, overall percentage, class rank score, and highest/lowest subject performance.",
    "slug": "marks-percentage-calculator",
    "category": "Academic & Grades",
    "subcategory": "Grade Weighting",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342\" /></svg>",
    "keywords": [
      "marks calculator",
      "total marks to percentage",
      "subject marks average",
      "student score calculator"
    ]
  },
  {
    "id": "student-loan-calculator",
    "title": "Student Loan & EMI Calculator",
    "description": "Calculate monthly student loan installments (EMI), total interest charges, and accelerated payoff schedules.",
    "slug": "student-loan-calculator",
    "category": "Utilities",
    "subcategory": "Loans & Debt",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z\" /></svg>",
    "keywords": [
      "student loan emi",
      "loan repayment",
      "tuition loan interest",
      "monthly loan payment",
      "amortization schedule"
    ],
    "popular": true
  },
  {
    "id": "simple-interest-calculator",
    "title": "Simple Interest Calculator",
    "description": "Compute simple interest, principal, annual interest rate, and term duration with the classic I = Prt formula.",
    "slug": "simple-interest-calculator",
    "category": "Utilities",
    "subcategory": "Interest & Savings",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z\" /></svg>",
    "keywords": [
      "simple interest",
      "prt formula",
      "interest calculation",
      "principal interest rate"
    ]
  },
  {
    "id": "compound-interest-calculator",
    "title": "Compound Interest Calculator",
    "description": "Calculate compound growth on savings and student investments with annual, monthly, or daily compounding frequencies.",
    "slug": "compound-interest-calculator",
    "category": "Utilities",
    "subcategory": "Interest & Savings",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z\" /></svg>",
    "keywords": [
      "compound interest",
      "future value",
      "compounding growth",
      "savings growth",
      "annual yield"
    ],
    "popular": true
  },
  {
    "id": "discount-calculator",
    "title": "Discount & Sale Price Calculator",
    "description": "Calculate final sale prices, dollar savings, and stacked student percentage discounts on shopping and textbooks.",
    "slug": "discount-calculator",
    "category": "Utilities",
    "subcategory": "Shopping & Budget",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z\" /></svg>",
    "keywords": [
      "discount calculator",
      "sale price",
      "percent off",
      "student discount",
      "price reduction"
    ],
    "popular": true
  },
  {
    "id": "sales-tax-calculator",
    "title": "Sales Tax & GST Calculator",
    "description": "Calculate net price, gross total, and sales tax or GST amounts for any customizable tax percentage rate.",
    "slug": "sales-tax-calculator",
    "category": "Utilities",
    "subcategory": "Shopping & Budget",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z\" /></svg>",
    "keywords": [
      "sales tax",
      "gst calculator",
      "vat calculator",
      "tax amount",
      "gross price net price"
    ]
  },
  {
    "id": "tip-bill-split-calculator",
    "title": "Tip & Bill Split Calculator",
    "description": "Calculate standard restaurant tips and split the final bill evenly among friends or roommates with zero friction.",
    "slug": "tip-bill-split-calculator",
    "category": "Utilities",
    "subcategory": "Shopping & Budget",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z\" /></svg>",
    "keywords": [
      "tip calculator",
      "bill splitter",
      "split the bill",
      "group dining calculator",
      "restaurant tip"
    ]
  },
  {
    "id": "student-budget-calculator",
    "title": "College Student Budget & Savings Planner",
    "description": "Plan monthly student stipends, rent, groceries, study supplies, and estimate emergency savings funds.",
    "slug": "student-budget-calculator",
    "category": "Utilities",
    "subcategory": "Shopping & Budget",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z\" /></svg>",
    "keywords": [
      "student budget",
      "college spending",
      "monthly expense planner",
      "dorm budget",
      "savings tracker"
    ]
  },
  {
    "id": "inflation-calculator",
    "title": "Inflation & Purchasing Power Calculator",
    "description": "Estimate the future buying power of money and equivalent costs over time based on custom inflation rates.",
    "slug": "inflation-calculator",
    "category": "Utilities",
    "subcategory": "Interest & Savings",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z\" /></svg>",
    "keywords": [
      "inflation calculator",
      "purchasing power",
      "future cost of money",
      "cpi inflation",
      "real value"
    ]
  },
  {
    "id": "margin-markup-calculator",
    "title": "Margin & Markup Calculator",
    "description": "Calculate gross profit margins, markup percentages, cost of goods, and selling prices for student projects.",
    "slug": "margin-markup-calculator",
    "category": "Business",
    "subcategory": "Shopping & Budget",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z\" /></svg>",
    "keywords": [
      "profit margin",
      "markup calculator",
      "cost of goods",
      "gross margin",
      "selling price"
    ]
  },
  {
    "id": "hourly-to-salary-calculator",
    "title": "Hourly Wage to Salary Calculator",
    "description": "Convert part-time student hourly wages into equivalent weekly, monthly, and annual gross earnings.",
    "slug": "hourly-to-salary-calculator",
    "category": "Utilities",
    "subcategory": "Income & Work",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z\" /></svg>",
    "keywords": [
      "hourly to salary",
      "wage converter",
      "student job pay",
      "weekly wage to annual salary"
    ]
  },
  {
    "id": "rent-split-calculator",
    "title": "Rent Split & Roommate Expense Calculator",
    "description": "Fairly split apartment rent, utility bills, and shared household subscriptions based on room dimensions or equal shares.",
    "slug": "rent-split-calculator",
    "category": "Utilities",
    "subcategory": "Shopping & Budget",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z\" /></svg>",
    "keywords": [
      "rent split",
      "roommate calculator",
      "split utilities",
      "apartment expense share",
      "shared rent"
    ]
  },
  {
    "id": "quadratic-formula-calculator",
    "title": "Quadratic Formula & Equation Solver",
    "description": "Solve quadratic equations (ax² + bx + c = 0) to find real or complex roots, discriminant, and parabola vertex.",
    "slug": "quadratic-formula-calculator",
    "category": "Mathematics",
    "subcategory": "Algebra",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.75 15.75V18a2.25 2.25 0 0 1-2.25 2.25h-6A2.25 2.25 0 0 1 5.25 18v-6A2.25 2.25 0 0 1 7.5 9.75h2.25m4.5 0a2.25 2.25 0 0 0-2.25-2.25h-6A2.25 2.25 0 0 0 3.75 9.75v6A2.25 2.25 0 0 0 6 18h2.25\" /></svg>",
    "keywords": [
      "quadratic formula",
      "solve quadratic equation",
      "discriminant",
      "parabola vertex",
      "roots of polynomial"
    ],
    "popular": true
  },
  {
    "id": "simultaneous-equations-solver",
    "title": "Simultaneous Equations Solver (2 Variables)",
    "description": "Solve 2-variable systems of linear equations using Cramer's rule determinants for unique, infinite, or inconsistent solutions.",
    "slug": "simultaneous-equations-solver",
    "category": "Mathematics",
    "subcategory": "Algebra",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.75 15.75V18a2.25 2.25 0 0 1-2.25 2.25h-6A2.25 2.25 0 0 1 5.25 18v-6A2.25 2.25 0 0 1 7.5 9.75h2.25m4.5 0a2.25 2.25 0 0 0-2.25-2.25h-6A2.25 2.25 0 0 0 3.75 9.75v6A2.25 2.25 0 0 0 6 18h2.25\" /></svg>",
    "keywords": [
      "simultaneous equations",
      "system of linear equations",
      "2x2 solver",
      "3x3 solver",
      "cramers rule"
    ]
  },
  {
    "id": "polynomial-calculator",
    "title": "Polynomial Calculator & Root Finder",
    "description": "Evaluate polynomial functions, calculate degrees, leading coefficients, and solve quadratic and cubic roots.",
    "slug": "polynomial-calculator",
    "category": "Mathematics",
    "subcategory": "Algebra",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.75 15.75V18a2.25 2.25 0 0 1-2.25 2.25h-6A2.25 2.25 0 0 1 5.25 18v-6A2.25 2.25 0 0 1 7.5 9.75h2.25m4.5 0a2.25 2.25 0 0 0-2.25-2.25h-6A2.25 2.25 0 0 0 3.75 9.75v6A2.25 2.25 0 0 0 6 18h2.25\" /></svg>",
    "keywords": [
      "polynomial solver",
      "polynomial roots",
      "synthetic division",
      "degree of polynomial",
      "cubic solver"
    ]
  },
  {
    "id": "fraction-calculator",
    "title": "Fraction Calculator & Simplifier",
    "description": "Add, subtract, multiply, divide, and reduce proper, improper, and mixed fractions with step-by-step simplification.",
    "slug": "fraction-calculator",
    "category": "Mathematics",
    "subcategory": "Arithmetic",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.75 15.75V18a2.25 2.25 0 0 1-2.25 2.25h-6A2.25 2.25 0 0 1 5.25 18v-6A2.25 2.25 0 0 1 7.5 9.75h2.25m4.5 0a2.25 2.25 0 0 0-2.25-2.25h-6A2.25 2.25 0 0 0 3.75 9.75v6A2.25 2.25 0 0 0 6 18h2.25\" /></svg>",
    "keywords": [
      "fraction calculator",
      "simplify fractions",
      "mixed numbers",
      "add fractions",
      "fraction arithmetic"
    ],
    "popular": true
  },

  {
    "id": "percentage-calculator",
    "title": "Percentage Calculator",
    "description": "Solve all standard percentage problems: what is X% of Y, X is what % of Y, and percentage shares.",
    "slug": "percentage-calculator",
    "category": "Mathematics",
    "subcategory": "Arithmetic",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.75 15.75V18a2.25 2.25 0 0 1-2.25 2.25h-6A2.25 2.25 0 0 1 5.25 18v-6A2.25 2.25 0 0 1 7.5 9.75h2.25m4.5 0a2.25 2.25 0 0 0-2.25-2.25h-6A2.25 2.25 0 0 0 3.75 9.75v6A2.25 2.25 0 0 0 6 18h2.25\" /></svg>",
    "keywords": [
      "percentage calculator",
      "percent of number",
      "calculate percentage",
      "percentage formula"
    ],
    "popular": true
  },
  {
    "id": "percentage-change-calculator",
    "title": "Percentage Change Calculator",
    "description": "Calculate percentage increase, percentage decrease, and relative percentage difference between initial and final values.",
    "slug": "percentage-change-calculator",
    "category": "Mathematics",
    "subcategory": "Arithmetic",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.75 15.75V18a2.25 2.25 0 0 1-2.25 2.25h-6A2.25 2.25 0 0 1 5.25 18v-6A2.25 2.25 0 0 1 7.5 9.75h2.25m4.5 0a2.25 2.25 0 0 0-2.25-2.25h-6A2.25 2.25 0 0 0 3.75 9.75v6A2.25 2.25 0 0 0 6 18h2.25\" /></svg>",
    "keywords": [
      "percentage change",
      "percent increase",
      "percent decrease",
      "relative change",
      "percentage difference"
    ],
    "popular": true
  },
  {
    "id": "prime-factorization-calculator",
    "title": "Prime Factorization Calculator",
    "description": "Decompose any positive integer into prime factor trees, find exponential forms, and check primality.",
    "slug": "prime-factorization-calculator",
    "category": "Mathematics",
    "subcategory": "Number Theory",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.75 15.75V18a2.25 2.25 0 0 1-2.25 2.25h-6A2.25 2.25 0 0 1 5.25 18v-6A2.25 2.25 0 0 1 7.5 9.75h2.25m4.5 0a2.25 2.25 0 0 0-2.25-2.25h-6A2.25 2.25 0 0 0 3.75 9.75v6A2.25 2.25 0 0 0 6 18h2.25\" /></svg>",
    "keywords": [
      "prime factorization",
      "prime numbers",
      "factor tree",
      "prime factors",
      "composite number"
    ]
  },
  {
    "id": "lcm-gcd-calculator",
    "title": "LCM and GCD / GCF Calculator",
    "description": "Calculate the Least Common Multiple (LCM) and Greatest Common Divisor (GCD/GCF) for multiple integers.",
    "slug": "lcm-gcd-calculator",
    "category": "Mathematics",
    "subcategory": "Number Theory",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.75 15.75V18a2.25 2.25 0 0 1-2.25 2.25h-6A2.25 2.25 0 0 1 5.25 18v-6A2.25 2.25 0 0 1 7.5 9.75h2.25m4.5 0a2.25 2.25 0 0 0-2.25-2.25h-6A2.25 2.25 0 0 0 3.75 9.75v6A2.25 2.25 0 0 0 6 18h2.25\" /></svg>",
    "keywords": [
      "lcm calculator",
      "gcd calculator",
      "greatest common factor",
      "least common multiple",
      "gcf"
    ]
  },
  {
    "id": "significant-figures-calculator",
    "title": "Significant Figures Calculator",
    "description": "Count significant digits, convert to proper scientific rounding, and perform sig-fig arithmetic.",
    "slug": "significant-figures-calculator",
    "category": "Mathematics",
    "subcategory": "Arithmetic",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.75 15.75V18a2.25 2.25 0 0 1-2.25 2.25h-6A2.25 2.25 0 0 1 5.25 18v-6A2.25 2.25 0 0 1 7.5 9.75h2.25m4.5 0a2.25 2.25 0 0 0-2.25-2.25h-6A2.25 2.25 0 0 0 3.75 9.75v6A2.25 2.25 0 0 0 6 18h2.25\" /></svg>",
    "keywords": [
      "significant figures",
      "sig fig calculator",
      "sig fig counter",
      "sig fig rounding",
      "scientific precision"
    ],
    "popular": true
  },
  {
    "id": "scientific-notation-calculator",
    "title": "Scientific Notation Calculator",
    "description": "Convert numbers into standard scientific notation (a × 10^b) and perform multiplication and division.",
    "slug": "scientific-notation-calculator",
    "category": "Mathematics",
    "subcategory": "Arithmetic",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.75 15.75V18a2.25 2.25 0 0 1-2.25 2.25h-6A2.25 2.25 0 0 1 5.25 18v-6A2.25 2.25 0 0 1 7.5 9.75h2.25m4.5 0a2.25 2.25 0 0 0-2.25-2.25h-6A2.25 2.25 0 0 0 3.75 9.75v6A2.25 2.25 0 0 0 6 18h2.25\" /></svg>",
    "keywords": [
      "scientific notation",
      "standard form",
      "exponential notation",
      "powers of 10",
      "e notation"
    ]
  },
  {
    "id": "exponent-calculator",
    "title": "Exponent & Power Calculator",
    "description": "Calculate integer, fractional, negative, and decimal exponents (x^y) with radical equivalents.",
    "slug": "exponent-calculator",
    "category": "Mathematics",
    "subcategory": "Arithmetic",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.75 15.75V18a2.25 2.25 0 0 1-2.25 2.25h-6A2.25 2.25 0 0 1 5.25 18v-6A2.25 2.25 0 0 1 7.5 9.75h2.25m4.5 0a2.25 2.25 0 0 0-2.25-2.25h-6A2.25 2.25 0 0 0 3.75 9.75v6A2.25 2.25 0 0 0 6 18h2.25\" /></svg>",
    "keywords": [
      "exponent calculator",
      "power calculator",
      "fractional powers",
      "negative exponents",
      "exponential solver"
    ]
  },
  {
    "id": "logarithm-calculator",
    "title": "Logarithm Calculator (log & ln)",
    "description": "Compute common log (base 10), natural log (ln, base e), and arbitrary custom base logarithms (log_b x).",
    "slug": "logarithm-calculator",
    "category": "Mathematics",
    "subcategory": "Algebra",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.75 15.75V18a2.25 2.25 0 0 1-2.25 2.25h-6A2.25 2.25 0 0 1 5.25 18v-6A2.25 2.25 0 0 1 7.5 9.75h2.25m4.5 0a2.25 2.25 0 0 0-2.25-2.25h-6A2.25 2.25 0 0 0 3.75 9.75v6A2.25 2.25 0 0 0 6 18h2.25\" /></svg>",
    "keywords": [
      "logarithm calculator",
      "natural log ln",
      "log base 10",
      "log base 2",
      "change of base"
    ]
  },
  {
    "id": "sequence-series-calculator",
    "title": "Sequence & Series Calculator",
    "description": "Find the n-th term, common difference/ratio, and sum of arithmetic and geometric sequences.",
    "slug": "sequence-series-calculator",
    "category": "Mathematics",
    "subcategory": "Algebra",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.75 15.75V18a2.25 2.25 0 0 1-2.25 2.25h-6A2.25 2.25 0 0 1 5.25 18v-6A2.25 2.25 0 0 1 7.5 9.75h2.25m4.5 0a2.25 2.25 0 0 0-2.25-2.25h-6A2.25 2.25 0 0 0 3.75 9.75v6A2.25 2.25 0 0 0 6 18h2.25\" /></svg>",
    "keywords": [
      "arithmetic sequence",
      "geometric sequence",
      "sum of series",
      "nth term",
      "series formula"
    ]
  },
  {
    "id": "set-calculator",
    "title": "Set Theory & Venn Operations Calculator",
    "description": "Perform set union (A ∪ B), intersection (A ∩ B), relative difference (A \\ B), and symmetric difference.",
    "slug": "set-calculator",
    "category": "Mathematics",
    "subcategory": "Discrete Math",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.75 15.75V18a2.25 2.25 0 0 1-2.25 2.25h-6A2.25 2.25 0 0 1 5.25 18v-6A2.25 2.25 0 0 1 7.5 9.75h2.25m4.5 0a2.25 2.25 0 0 0-2.25-2.25h-6A2.25 2.25 0 0 0 3.75 9.75v6A2.25 2.25 0 0 0 6 18h2.25\" /></svg>",
    "keywords": [
      "set theory",
      "union and intersection",
      "venn diagram operations",
      "set difference",
      "complement of set"
    ]
  },
  {
    "id": "permutations-combinations-calculator",
    "title": "Permutations & Combinations Calculator",
    "description": "Calculate permutations (nPr) and combinations (nCr) with step-by-step factorial breakdowns.",
    "slug": "permutations-combinations-calculator",
    "category": "Mathematics",
    "subcategory": "Discrete Math",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.75 15.75V18a2.25 2.25 0 0 1-2.25 2.25h-6A2.25 2.25 0 0 1 5.25 18v-6A2.25 2.25 0 0 1 7.5 9.75h2.25m4.5 0a2.25 2.25 0 0 0-2.25-2.25h-6A2.25 2.25 0 0 0 3.75 9.75v6A2.25 2.25 0 0 0 6 18h2.25\" /></svg>",
    "keywords": [
      "npr calculator",
      "ncr calculator",
      "permutations and combinations",
      "combinatorics",
      "factorials"
    ],
    "popular": true
  },
  {
    "id": "triangle-calculator",
    "title": "Right Triangle & Pythagorean Solver",
    "description": "Solve right triangle sides, hypotenuse, and acute angles using the Pythagorean theorem and trigonometry.",
    "slug": "triangle-calculator",
    "category": "Geometry, Trigonometry & Matrices",
    "subcategory": "Geometry",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9 4.5v15m6-15v15m-10.875 0h15.75c.621 0 1.125-.504 1.125-1.125V5.625c0-.621-.504-1.125-1.125-1.125H4.125C3.504 4.5 3 5.004 3 5.625v12.75c0 .621.504 1.125 1.125 1.125Z\" /></svg>",
    "keywords": [
      "right triangle solver",
      "pythagorean theorem",
      "hypotenuse calculator",
      "sohcahtoa",
      "right angle trigonometry"
    ],
    "popular": true
  },
  {
    "id": "triangle-area-calculator",
    "title": "Triangle Area & Geometry Calculator",
    "description": "Calculate general triangle area and perimeter using Heron's formula (SSS), SAS, base & height, and AAS.",
    "slug": "triangle-area-calculator",
    "category": "Geometry, Trigonometry & Matrices",
    "subcategory": "Geometry",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9 4.5v15m6-15v15m-10.875 0h15.75c.621 0 1.125-.504 1.125-1.125V5.625c0-.621-.504-1.125-1.125-1.125H4.125C3.504 4.5 3 5.004 3 5.625v12.75c0 .621.504 1.125 1.125 1.125Z\" /></svg>",
    "keywords": [
      "triangle area",
      "herons formula",
      "sas triangle",
      "area of triangle",
      "perimeter of triangle"
    ]
  },
  {
    "id": "circle-calculator",
    "title": "Circle & Sector Calculator",
    "description": "Calculate circle radius, diameter, circumference, area, arc length, and sector area given any dimension.",
    "slug": "circle-calculator",
    "category": "Geometry, Trigonometry & Matrices",
    "subcategory": "Geometry",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9 4.5v15m6-15v15m-10.875 0h15.75c.621 0 1.125-.504 1.125-1.125V5.625c0-.621-.504-1.125-1.125-1.125H4.125C3.504 4.5 3 5.004 3 5.625v12.75c0 .621.504 1.125 1.125 1.125Z\" /></svg>",
    "keywords": [
      "circle area",
      "circumference calculator",
      "arc length",
      "sector area",
      "radius diameter"
    ]
  },
  {
    "id": "area-calculator",
    "title": "2D Polygon Area Calculator",
    "description": "Calculate area and perimeter for rectangles, parallelograms, trapezoids, rhombuses, and regular polygons.",
    "slug": "area-calculator",
    "category": "Geometry, Trigonometry & Matrices",
    "subcategory": "Geometry",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9 4.5v15m6-15v15m-10.875 0h15.75c.621 0 1.125-.504 1.125-1.125V5.625c0-.621-.504-1.125-1.125-1.125H4.125C3.504 4.5 3 5.004 3 5.625v12.75c0 .621.504 1.125 1.125 1.125Z\" /></svg>",
    "keywords": [
      "area of polygon",
      "rectangle area",
      "trapezoid area",
      "parallelogram area",
      "perimeter calculator"
    ]
  },
  {
    "id": "volume-surface-area-calculator",
    "title": "3D Volume & Surface Area Calculator",
    "description": "Calculate volume and surface area for spheres, cylinders, cones, pyramids, and rectangular prisms.",
    "slug": "volume-surface-area-calculator",
    "category": "Geometry, Trigonometry & Matrices",
    "subcategory": "Geometry",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9 4.5v15m6-15v15m-10.875 0h15.75c.621 0 1.125-.504 1.125-1.125V5.625c0-.621-.504-1.125-1.125-1.125H4.125C3.504 4.5 3 5.004 3 5.625v12.75c0 .621.504 1.125 1.125 1.125Z\" /></svg>",
    "keywords": [
      "volume calculator",
      "surface area",
      "sphere volume",
      "cylinder volume",
      "cone volume"
    ]
  },
  {
    "id": "trigonometric-calculator",
    "title": "Trigonometric & Inverse Functions Calculator",
    "description": "Evaluate sin, cos, tan, csc, sec, cot, and inverse functions (arcsin, arccos, arctan) in degrees and radians.",
    "slug": "trigonometric-calculator",
    "category": "Geometry, Trigonometry & Matrices",
    "subcategory": "Trigonometry",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9 4.5v15m6-15v15m-10.875 0h15.75c.621 0 1.125-.504 1.125-1.125V5.625c0-.621-.504-1.125-1.125-1.125H4.125C3.504 4.5 3 5.004 3 5.625v12.75c0 .621.504 1.125 1.125 1.125Z\" /></svg>",
    "keywords": [
      "trig calculator",
      "sin cos tan",
      "inverse trig",
      "arcsin arccos arctan",
      "radians to degrees"
    ],
    "popular": true
  },
  {
    "id": "unit-circle-calculator",
    "title": "Unit Circle Interactive Calculator",
    "description": "Look up exact radical coordinates (x, y), radian angles, and degree positions on the mathematical unit circle.",
    "slug": "unit-circle-calculator",
    "category": "Geometry, Trigonometry & Matrices",
    "subcategory": "Trigonometry",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9 4.5v15m6-15v15m-10.875 0h15.75c.621 0 1.125-.504 1.125-1.125V5.625c0-.621-.504-1.125-1.125-1.125H4.125C3.504 4.5 3 5.004 3 5.625v12.75c0 .621.504 1.125 1.125 1.125Z\" /></svg>",
    "keywords": [
      "unit circle",
      "unit circle angles",
      "exact trig values",
      "pi radians",
      "sin cos coordinates"
    ]
  },
  {
    "id": "vector-calculator",
    "title": "Vector Operations Calculator (2D & 3D)",
    "description": "Calculate vector magnitude, unit vectors, dot products, cross products, and angle between 2D and 3D vectors.",
    "slug": "vector-calculator",
    "category": "Geometry, Trigonometry & Matrices",
    "subcategory": "Vectors & Matrices",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9 4.5v15m6-15v15m-10.875 0h15.75c.621 0 1.125-.504 1.125-1.125V5.625c0-.621-.504-1.125-1.125-1.125H4.125C3.504 4.5 3 5.004 3 5.625v12.75c0 .621.504 1.125 1.125 1.125Z\" /></svg>",
    "keywords": [
      "vector magnitude",
      "dot product",
      "cross product",
      "unit vector",
      "3d vector calculator"
    ]
  },
  {
    "id": "matrix-calculator",
    "title": "Matrix Arithmetic Calculator",
    "description": "Perform matrix addition, subtraction, scalar multiplication, and matrix product multiplication up to 3x3.",
    "slug": "matrix-calculator",
    "category": "Geometry, Trigonometry & Matrices",
    "subcategory": "Vectors & Matrices",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9 4.5v15m6-15v15m-10.875 0h15.75c.621 0 1.125-.504 1.125-1.125V5.625c0-.621-.504-1.125-1.125-1.125H4.125C3.504 4.5 3 5.004 3 5.625v12.75c0 .621.504 1.125 1.125 1.125Z\" /></svg>",
    "keywords": [
      "matrix multiplication",
      "matrix addition",
      "matrix math",
      "matrix dot product",
      "linear algebra"
    ]
  },
  {
    "id": "matrix-inverse-calculator",
    "title": "Matrix Determinant & Inverse Calculator",
    "description": "Calculate determinants, matrix adjugates, and inverse matrices for 2x2 and 3x3 matrices with step checks.",
    "slug": "matrix-inverse-calculator",
    "category": "Geometry, Trigonometry & Matrices",
    "subcategory": "Vectors & Matrices",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9 4.5v15m6-15v15m-10.875 0h15.75c.621 0 1.125-.504 1.125-1.125V5.625c0-.621-.504-1.125-1.125-1.125H4.125C3.504 4.5 3 5.004 3 5.625v12.75c0 .621.504 1.125 1.125 1.125Z\" /></svg>",
    "keywords": [
      "matrix determinant",
      "matrix inverse",
      "invertible matrix",
      "det a",
      "adjugate matrix"
    ]
  },
  {
    "id": "rref-calculator",
    "title": "RREF & Matrix Rank Calculator",
    "description": "Transform matrices to Reduced Row Echelon Form (RREF) using Gaussian elimination and determine matrix rank.",
    "slug": "rref-calculator",
    "category": "Geometry, Trigonometry & Matrices",
    "subcategory": "Vectors & Matrices",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9 4.5v15m6-15v15m-10.875 0h15.75c.621 0 1.125-.504 1.125-1.125V5.625c0-.621-.504-1.125-1.125-1.125H4.125C3.504 4.5 3 5.004 3 5.625v12.75c0 .621.504 1.125 1.125 1.125Z\" /></svg>",
    "keywords": [
      "rref calculator",
      "reduced row echelon form",
      "gaussian elimination",
      "matrix rank",
      "row reduction"
    ]
  },
  {
    "id": "derivative-calculator",
    "title": "Derivative Calculator (1st & 2nd Order)",
    "description": "Calculate the first and second derivatives of polynomial and elementary functions with respect to x.",
    "slug": "derivative-calculator",
    "category": "Calculus & Advanced Math",
    "subcategory": "Differential Calculus",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6\" /></svg>",
    "keywords": [
      "derivative calculator",
      "differentiation",
      "chain rule",
      "product rule",
      "second derivative",
      "calculus solver"
    ],
    "popular": true
  },
  {
    "id": "integral-calculator",
    "title": "Integral Calculator (Definite & Indefinite)",
    "description": "Calculate definite and indefinite integrals for polynomial functions with antiderivative expressions and boundary evaluation.",
    "slug": "integral-calculator",
    "category": "Calculus & Advanced Math",
    "subcategory": "Integral Calculus",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6\" /></svg>",
    "keywords": [
      "integral calculator",
      "integration",
      "antiderivative",
      "definite integral",
      "calculus integral"
    ],
    "popular": true
  },
  {
    "id": "limit-calculator",
    "title": "Limit Calculator (One-Sided & Infinite)",
    "description": "Evaluate two-sided and one-sided limits as x approaches finite points (x → a) or infinity (x → ±∞).",
    "slug": "limit-calculator",
    "category": "Calculus & Advanced Math",
    "subcategory": "Differential Calculus",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6\" /></svg>",
    "keywords": [
      "limit calculator",
      "one sided limits",
      "limits at infinity",
      "lhopital rule",
      "calculus limits"
    ]
  },
  {
    "id": "taylor-series-calculator",
    "title": "Taylor & Maclaurin Series Calculator",
    "description": "Generate polynomial Taylor and Maclaurin power series expansions around center point x = a up to specified order.",
    "slug": "taylor-series-calculator",
    "category": "Calculus & Advanced Math",
    "subcategory": "Series & Sequences",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6\" /></svg>",
    "keywords": [
      "taylor series",
      "maclaurin series",
      "power series expansion",
      "polynomial approximation",
      "series order"
    ]
  },
  {
    "id": "partial-derivative-calculator",
    "title": "Partial Derivative Calculator (Multivariable)",
    "description": "Compute first-order and second-order partial derivatives (∂f/∂x, ∂f/∂y) and multivariable gradient vectors.",
    "slug": "partial-derivative-calculator",
    "category": "Calculus & Advanced Math",
    "subcategory": "Differential Calculus",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6\" /></svg>",
    "keywords": [
      "partial derivative",
      "multivariable calculus",
      "gradient vector",
      "second partial derivative",
      "del operator"
    ]
  },
  {
    "id": "differential-equations-calculator",
    "title": "Differential Equations First-Order Solver",
    "description": "Solve separable and first-order linear ordinary differential equations (y' + P(x)y = Q(x)) with initial values.",
    "slug": "differential-equations-calculator",
    "category": "Calculus & Advanced Math",
    "subcategory": "Differential Equations",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6\" /></svg>",
    "keywords": [
      "differential equation solver",
      "first order ode",
      "separable differential equations",
      "integrating factor"
    ]
  },
  {
    "id": "numerical-integration-calculator",
    "title": "Numerical Integration Calculator",
    "description": "Approximate definite integrals using Simpson's 1/3 Rule, the Trapezoidal Rule, and Riemann midpoint sums.",
    "slug": "numerical-integration-calculator",
    "category": "Calculus & Advanced Math",
    "subcategory": "Integral Calculus",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6\" /></svg>",
    "keywords": [
      "numerical integration",
      "simpsons rule",
      "trapezoidal rule",
      "riemann sum",
      "definite integral approximation"
    ]
  },
  {
    "id": "statistics-calculator",
    "title": "Descriptive Statistics Calculator",
    "description": "Calculate mean, median, mode, minimum, maximum, range, interquartile range (IQR), and variance for datasets.",
    "slug": "statistics-calculator",
    "category": "Statistics & Probability",
    "subcategory": "Descriptive Statistics",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z\" /></svg>",
    "keywords": [
      "statistics calculator",
      "mean median mode",
      "summary statistics",
      "interquartile range",
      "dataset analysis"
    ],
    "popular": true
  },
  {
    "id": "standard-deviation-calculator",
    "title": "Standard Deviation & Variance Calculator",
    "description": "Calculate sample standard deviation (s), population standard deviation (σ), and sample/population variance.",
    "slug": "standard-deviation-calculator",
    "category": "Statistics & Probability",
    "subcategory": "Descriptive Statistics",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z\" /></svg>",
    "keywords": [
      "standard deviation",
      "variance calculator",
      "sample standard deviation",
      "population variance",
      "spread of data"
    ],
    "popular": true
  },
  {
    "id": "z-score-calculator",
    "title": "Z-Score & Normal Distribution Calculator",
    "description": "Calculate standard normal z-scores, p-values, percentiles, and cumulative probabilities under N(0,1).",
    "slug": "z-score-calculator",
    "category": "Statistics & Probability",
    "subcategory": "Inferential Statistics",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z\" /></svg>",
    "keywords": [
      "z score calculator",
      "normal distribution",
      "standard normal curve",
      "p value",
      "bell curve"
    ],
    "popular": true
  },
  {
    "id": "confidence-interval-calculator",
    "title": "Confidence Interval Calculator",
    "description": "Compute 90%, 95%, and 99% confidence intervals for population means and survey sample proportions.",
    "slug": "confidence-interval-calculator",
    "category": "Statistics & Probability",
    "subcategory": "Inferential Statistics",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z\" /></svg>",
    "keywords": [
      "confidence interval",
      "margin of error",
      "95 confidence interval",
      "sample mean interval",
      "estimation"
    ]
  },
  {
    "id": "linear-regression-calculator",
    "title": "Linear Regression & Correlation Calculator",
    "description": "Calculate the line of best fit (y = mx + b), Pearson correlation coefficient (r), and coefficient of determination (R²).",
    "slug": "linear-regression-calculator",
    "category": "Statistics & Probability",
    "subcategory": "Regression Analysis",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z\" /></svg>",
    "keywords": [
      "linear regression",
      "correlation coefficient",
      "line of best fit",
      "r squared",
      "scatter plot regression"
    ]
  },
  {
    "id": "probability-calculator",
    "title": "Probability Calculator (Single & Compound)",
    "description": "Calculate single event probabilities, mutually exclusive events, independent events, and conditional probabilities.",
    "slug": "probability-calculator",
    "category": "Statistics & Probability",
    "subcategory": "Probability",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z\" /></svg>",
    "keywords": [
      "probability calculator",
      "odds calculator",
      "independent events",
      "compound probability",
      "conditional probability"
    ]
  },
  {
    "id": "binomial-distribution-calculator",
    "title": "Binomial Distribution Calculator",
    "description": "Calculate exact P(X = k), cumulative P(X ≤ k), expected mean, and variance for n binomial trials with success rate p.",
    "slug": "binomial-distribution-calculator",
    "category": "Statistics & Probability",
    "subcategory": "Probability Distributions",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z\" /></svg>",
    "keywords": [
      "binomial distribution",
      "binomial probability",
      "bernoulli trials",
      "cumulative binomial",
      "success probability"
    ]
  },
  {
    "id": "poisson-distribution-calculator",
    "title": "Poisson Distribution Calculator",
    "description": "Calculate exact and cumulative Poisson distribution probabilities for independent events occurring at rate λ.",
    "slug": "poisson-distribution-calculator",
    "category": "Statistics & Probability",
    "subcategory": "Probability Distributions",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z\" /></svg>",
    "keywords": [
      "poisson distribution",
      "poisson probability",
      "lambda rate",
      "event frequency probability"
    ]
  },
  {
    "id": "chi-square-calculator",
    "title": "Chi-Square Test Calculator",
    "description": "Compute Chi-Square goodness-of-fit and 2x2 contingency table independence test statistics (χ²).",
    "slug": "chi-square-calculator",
    "category": "Statistics & Probability",
    "subcategory": "Inferential Statistics",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z\" /></svg>",
    "keywords": [
      "chi square test",
      "contingency table",
      "goodness of fit",
      "chi square p value",
      "degrees of freedom"
    ]
  },
  {
    "id": "percentile-calculator",
    "title": "Percentile & Quartile Calculator",
    "description": "Calculate the k-th percentile value, deciles, and 5-number summary (Min, Q1, Median, Q3, Max) for datasets.",
    "slug": "percentile-calculator",
    "category": "Statistics & Probability",
    "subcategory": "Descriptive Statistics",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z\" /></svg>",
    "keywords": [
      "percentile calculator",
      "quartiles",
      "5 number summary",
      "interquartile range",
      "dataset rank"
    ]
  },
  {
    "id": "sample-size-calculator",
    "title": "Sample Size & Margin of Error Calculator",
    "description": "Calculate required survey sample sizes based on desired confidence level (95%, 99%) and acceptable margin of error.",
    "slug": "sample-size-calculator",
    "category": "Statistics & Probability",
    "subcategory": "Inferential Statistics",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z\" /></svg>",
    "keywords": [
      "sample size calculator",
      "margin of error",
      "survey sample",
      "confidence level",
      "population sample"
    ]
  },
  {
    "id": "kinematics-calculator",
    "title": "Kinematics & Motion Calculator (1D)",
    "description": "Solve constant acceleration 1D motion problems using kinematic equations for velocity, acceleration, time, and displacement.",
    "slug": "kinematics-calculator",
    "category": "Physics",
    "subcategory": "Mechanics",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z\" /></svg>",
    "keywords": [
      "kinematics calculator",
      "motion calculator",
      "acceleration velocity displacement",
      "physics motion",
      "suvat equations"
    ],
    "popular": true
  },
  {
    "id": "projectile-motion-calculator",
    "title": "Projectile Motion Calculator",
    "description": "Calculate horizontal range, maximum height, and total flight time for projectile trajectories with launch angle and initial height.",
    "slug": "projectile-motion-calculator",
    "category": "Physics",
    "subcategory": "Mechanics",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z\" /></svg>",
    "keywords": [
      "projectile motion",
      "trajectory calculator",
      "launch velocity",
      "maximum height",
      "horizontal range"
    ],
    "popular": true
  },
  {
    "id": "force-calculator",
    "title": "Newton's Second Law & Force Calculator",
    "description": "Calculate net force, object mass, and linear acceleration using Newton's Second Law (F = ma).",
    "slug": "force-calculator",
    "category": "Physics",
    "subcategory": "Mechanics",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z\" /></svg>",
    "keywords": [
      "force calculator",
      "newtons second law",
      "f ma formula",
      "mass acceleration",
      "net force"
    ]
  },
  {
    "id": "friction-calculator",
    "title": "Friction & Incline Plane Calculator",
    "description": "Calculate static and kinetic friction force (f = μN) and parallel/perpendicular force components on inclined ramps.",
    "slug": "friction-calculator",
    "category": "Physics",
    "subcategory": "Mechanics",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z\" /></svg>",
    "keywords": [
      "friction calculator",
      "coefficient of friction",
      "inclined plane",
      "normal force",
      "ramp physics"
    ]
  },
  {
    "id": "work-energy-calculator",
    "title": "Work, Kinetic & Potential Energy Calculator",
    "description": "Calculate mechanical work (W = Fd cos θ), kinetic energy (1/2 mv²), and gravitational potential energy (mgh).",
    "slug": "work-energy-calculator",
    "category": "Physics",
    "subcategory": "Mechanics",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z\" /></svg>",
    "keywords": [
      "work energy calculator",
      "kinetic energy",
      "potential energy",
      "mechanical work",
      "conservation of energy"
    ],
    "popular": true
  },
  {
    "id": "momentum-collision-calculator",
    "title": "Momentum & Collision Calculator",
    "description": "Solve conservation of linear momentum (p = mv), impulse (J = FΔt), and elastic/inelastic 1D collisions.",
    "slug": "momentum-collision-calculator",
    "category": "Physics",
    "subcategory": "Mechanics",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z\" /></svg>",
    "keywords": [
      "momentum calculator",
      "elastic collision",
      "inelastic collision",
      "impulse formula",
      "conservation of momentum"
    ]
  },
  {
    "id": "free-fall-calculator",
    "title": "Free Fall Calculator",
    "description": "Calculate impact velocity, fall duration, and distance fallen under Earth's standard gravity (g = 9.8 m/s²).",
    "slug": "free-fall-calculator",
    "category": "Physics",
    "subcategory": "Mechanics",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z\" /></svg>",
    "keywords": [
      "free fall calculator",
      "gravity drop",
      "impact velocity",
      "falling body",
      "terminal velocity"
    ]
  },
  {
    "id": "gravitational-force-calculator",
    "title": "Gravitational Force & Orbit Calculator",
    "description": "Compute universal gravitational attraction (F = G m1m2/r²) and circular orbital speeds around celestial bodies.",
    "slug": "gravitational-force-calculator",
    "category": "Physics",
    "subcategory": "Mechanics",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z\" /></svg>",
    "keywords": [
      "gravitational force",
      "newtons gravity",
      "orbital speed",
      "gravity formula",
      "planetary orbit"
    ]
  },
  {
    "id": "circular-motion-calculator",
    "title": "Centripetal Force & Circular Motion Calculator",
    "description": "Compute centripetal acceleration (a = v²/r), centripetal force (F = m v²/r), and rotational angular velocity.",
    "slug": "circular-motion-calculator",
    "category": "Physics",
    "subcategory": "Mechanics",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z\" /></svg>",
    "keywords": [
      "centripetal force",
      "centripetal acceleration",
      "circular motion",
      "angular velocity",
      "tangential speed"
    ]
  },

  {
    "id": "harmonic-motion-calculator",
    "title": "Simple Harmonic Motion & Pendulum Calculator",
    "description": "Calculate oscillation period, frequency, and spring constants for simple pendulums and mass-spring oscillators.",
    "slug": "harmonic-motion-calculator",
    "category": "Physics",
    "subcategory": "Waves & Oscillations",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z\" /></svg>",
    "keywords": [
      "simple harmonic motion",
      "pendulum period",
      "spring oscillator",
      "frequency calculation",
      "shm formula"
    ]
  },
  {
    "id": "ohms-law-calculator",
    "title": "Ohm's Law Calculator",
    "description": "Calculate electrical resistance (R = V/I) and electric power (P = VI) from voltage and current inputs.",
    "slug": "ohms-law-calculator",
    "category": "Physics",
    "subcategory": "Electromagnetism",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z\" /></svg>",
    "keywords": [
      "ohms law",
      "voltage current resistance",
      "electric power",
      "watts amps volts",
      "circuit calculations"
    ],
    "popular": true
  },
  {
    "id": "circuit-calculator",
    "title": "Resistor & Capacitor Circuit Calculator",
    "description": "Calculate equivalent resistance and capacitance for Series and Parallel electronic circuits.",
    "slug": "circuit-calculator",
    "category": "Physics",
    "subcategory": "Electromagnetism",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z\" /></svg>",
    "keywords": [
      "series parallel circuit",
      "equivalent resistance",
      "equivalent capacitance",
      "circuit calculator",
      "resistors in series"
    ],
    "popular": true
  },
  {
    "id": "coulombs-law-calculator",
    "title": "Coulomb's Law Electrostatic Force Calculator",
    "description": "Calculate electrostatic attraction and repulsion forces between two point electric charges (F = k |q1q2|/r²).",
    "slug": "coulombs-law-calculator",
    "category": "Physics",
    "subcategory": "Electromagnetism",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z\" /></svg>",
    "keywords": [
      "coulombs law",
      "electrostatic force",
      "point charge force",
      "electric constant",
      "charge attraction"
    ]
  },
  {
    "id": "lens-mirror-calculator",
    "title": "Lens & Mirror Equation Calculator",
    "description": "Solve focal length, object distance, image distance, and magnification (1/f = 1/do + 1/di) for optics.",
    "slug": "lens-mirror-calculator",
    "category": "Physics",
    "subcategory": "Optics",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z\" /></svg>",
    "keywords": [
      "lens equation",
      "thin lens formula",
      "mirror equation",
      "focal length",
      "magnification optics"
    ]
  },
  {
    "id": "wave-speed-calculator",
    "title": "Wave Speed, Frequency & Wavelength Calculator",
    "description": "Solve the universal wave equation (v = fλ), wave period (T = 1/f), and photon energy calculations.",
    "slug": "wave-speed-calculator",
    "category": "Physics",
    "subcategory": "Waves & Oscillations",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z\" /></svg>",
    "keywords": [
      "wave speed",
      "wavelength frequency",
      "v f lambda",
      "wave period",
      "speed of wave"
    ]
  },
  {
    "id": "density-calculator",
    "title": "Density, Mass & Volume Calculator",
    "description": "Calculate physical density (ρ = m/V), total mass, and volume with metric and imperial unit conversions.",
    "slug": "density-calculator",
    "category": "Physics",
    "subcategory": "Thermodynamics & Fluids",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z\" /></svg>",
    "keywords": [
      "density calculator",
      "mass volume density",
      "specific gravity",
      "rho m v",
      "density formula"
    ],
    "popular": true
  },
  {
    "id": "pressure-buoyancy-calculator",
    "title": "Pressure & Buoyancy (Archimedes) Calculator",
    "description": "Calculate hydrostatic fluid pressure (P = ρgh) and Archimedes upward buoyant force (Fb = ρVg).",
    "slug": "pressure-buoyancy-calculator",
    "category": "Physics",
    "subcategory": "Thermodynamics & Fluids",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z\" /></svg>",
    "keywords": [
      "hydrostatic pressure",
      "buoyant force",
      "archimedes principle",
      "fluid pressure",
      "buoyancy calculator"
    ]
  },
  {
    "id": "molar-mass-calculator",
    "title": "Molar Mass & Molecular Weight Calculator",
    "description": "Parse chemical formulas (e.g. H2SO4, Ca(NO3)2) to compute exact molecular weights and elemental breakdowns.",
    "slug": "molar-mass-calculator",
    "category": "Chemistry",
    "subcategory": "Stoichiometry",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.942A4.5 4.5 0 0 1 15.918 17H8.082a4.5 4.5 0 0 1-2.312-.758L4.2 15.3\" /></svg>",
    "keywords": [
      "molar mass",
      "molecular weight",
      "formula mass",
      "grams per mole",
      "chemical formula parser"
    ],
    "popular": true
  },
  {
    "id": "moles-converter",
    "title": "Moles, Grams & Molecule Particles Converter",
    "description": "Convert between mass (grams), substance amount (moles), and molecule count using Avogadro's constant.",
    "slug": "moles-converter",
    "category": "Chemistry",
    "subcategory": "Stoichiometry",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.942A4.5 4.5 0 0 1 15.918 17H8.082a4.5 4.5 0 0 1-2.312-.758L4.2 15.3\" /></svg>",
    "keywords": [
      "moles to grams",
      "grams to moles",
      "avogadros number",
      "mole conversion",
      "particles to moles"
    ],
    "popular": true
  },
  {
    "id": "molarity-calculator",
    "title": "Solution Molarity & Dilution Calculator",
    "description": "Calculate solution molarity (M = mol/L) and solution dilution formula (M1V1 = M2V2) for laboratory chemistry.",
    "slug": "molarity-calculator",
    "category": "Chemistry",
    "subcategory": "Solutions",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.942A4.5 4.5 0 0 1 15.918 17H8.082a4.5 4.5 0 0 1-2.312-.758L4.2 15.3\" /></svg>",
    "keywords": [
      "molarity calculator",
      "solution dilution",
      "m1v1 m2v2",
      "moles per liter",
      "concentration calculator"
    ],
    "popular": true
  },
  {
    "id": "ideal-gas-law",
    "title": "Ideal Gas Law Calculator (PV = nRT)",
    "description": "Calculate the amount of gas in moles (n = PV/RT) from pressure, volume, and temperature using the ideal gas equation.",
    "slug": "ideal-gas-law",
    "category": "Chemistry",
    "subcategory": "Gas Laws",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.942A4.5 4.5 0 0 1 15.918 17H8.082a4.5 4.5 0 0 1-2.312-.758L4.2 15.3\" /></svg>",
    "keywords": [
      "ideal gas law",
      "pv nrt calculator",
      "gas equation",
      "combined gas law",
      "boyles law charles law"
    ],
    "popular": true
  },
  {
    "id": "chemical-equation-balancer",
    "title": "Chemical Reaction Balancer",
    "description": "Balance chemical reaction equations automatically using linear matrix nullspace stoichiometry algorithms.",
    "slug": "chemical-equation-balancer",
    "category": "Chemistry",
    "subcategory": "Reactions",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.942A4.5 4.5 0 0 1 15.918 17H8.082a4.5 4.5 0 0 1-2.312-.758L4.2 15.3\" /></svg>",
    "keywords": [
      "balance chemical equation",
      "chemical equation balancer",
      "stoichiometric coefficients",
      "reaction balancer"
    ],
    "popular": true
  },
  {
    "id": "stoichiometry-calculator",
    "title": "Stoichiometry & Theoretical Yield Calculator",
    "description": "Identify the limiting reactant, calculate theoretical product yield in grams, and determine percentage yield.",
    "slug": "stoichiometry-calculator",
    "category": "Chemistry",
    "subcategory": "Stoichiometry",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.942A4.5 4.5 0 0 1 15.918 17H8.082a4.5 4.5 0 0 1-2.312-.758L4.2 15.3\" /></svg>",
    "keywords": [
      "stoichiometry calculator",
      "limiting reactant",
      "theoretical yield",
      "percent yield",
      "reaction stoichiometry"
    ],
    "popular": true
  },
  {
    "id": "ph-calculator",
    "title": "pH & pOH Calculator",
    "description": "Calculate pH, pOH, and hydroxide ion concentration [OH-] from hydrogen ion concentration [H+] with acidity classification.",
    "slug": "ph-calculator",
    "category": "Chemistry",
    "subcategory": "Acids & Bases",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.942A4.5 4.5 0 0 1 15.918 17H8.082a4.5 4.5 0 0 1-2.312-.758L4.2 15.3\" /></svg>",
    "keywords": [
      "ph calculator",
      "poh calculator",
      "hydrogen ion concentration",
      "acid base ph",
      "h+ to ph"
    ],
    "popular": true
  },
  {
    "id": "buffer-ph-calculator",
    "title": "Buffer pH (Henderson-Hasselbalch) Calculator",
    "description": "Calculate buffer solution pH from pKa and weak acid / conjugate base molar concentrations.",
    "slug": "buffer-ph-calculator",
    "category": "Chemistry",
    "subcategory": "Acids & Bases",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.942A4.5 4.5 0 0 1 15.918 17H8.082a4.5 4.5 0 0 1-2.312-.758L4.2 15.3\" /></svg>",
    "keywords": [
      "henderson hasselbalch",
      "buffer ph",
      "pka to ph",
      "acid buffer calculator",
      "conjugate base ratio"
    ]
  },
  {
    "id": "percent-composition-calculator",
    "title": "Percent Composition by Mass Calculator",
    "description": "Calculate elemental percentage composition by mass for chemical formulas and compound mixtures.",
    "slug": "percent-composition-calculator",
    "category": "Chemistry",
    "subcategory": "Stoichiometry",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.942A4.5 4.5 0 0 1 15.918 17H8.082a4.5 4.5 0 0 1-2.312-.758L4.2 15.3\" /></svg>",
    "keywords": [
      "percent composition",
      "mass percent",
      "elemental analysis",
      "percentage by weight",
      "composition by mass"
    ]
  },
  {
    "id": "half-life-calculator",
    "title": "Radioactive Decay & Half-Life Calculator",
    "description": "Calculate exponential radioactive decay (N(t) = N0 (1/2)^(t/t_half)), remaining mass, and elapsed half-lives.",
    "slug": "half-life-calculator",
    "category": "Chemistry",
    "subcategory": "Nuclear Chemistry",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.942A4.5 4.5 0 0 1 15.918 17H8.082a4.5 4.5 0 0 1-2.312-.758L4.2 15.3\" /></svg>",
    "keywords": [
      "half life calculator",
      "radioactive decay",
      "decay constant",
      "carbon dating",
      "exponential decay"
    ]
  },
  {
    "id": "calorimetry-calculator",
    "title": "Calorimetry & Specific Heat Calculator",
    "description": "Calculate heat energy transfer (q = mcΔT), specific heat capacity, and thermal equilibrium temperatures.",
    "slug": "calorimetry-calculator",
    "category": "Chemistry",
    "subcategory": "Thermodynamics",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.942A4.5 4.5 0 0 1 15.918 17H8.082a4.5 4.5 0 0 1-2.312-.758L4.2 15.3\" /></svg>",
    "keywords": [
      "calorimetry calculator",
      "q mc delta t",
      "specific heat capacity",
      "heat transfer",
      "thermal energy"
    ]
  },
  {
    "id": "chemical-kinetics-calculator",
    "title": "Chemical Kinetics & Rate Law Calculator",
    "description": "Calculate reaction rates, rate constants (k), and concentration decay for zero, first, and second-order reactions.",
    "slug": "chemical-kinetics-calculator",
    "category": "Chemistry",
    "subcategory": "Kinetics",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.942A4.5 4.5 0 0 1 15.918 17H8.082a4.5 4.5 0 0 1-2.312-.758L4.2 15.3\" /></svg>",
    "keywords": [
      "chemical kinetics",
      "rate law calculator",
      "first order reaction",
      "reaction rate constant",
      "integrated rate law"
    ]
  },
  {
    "id": "cell-potential-calculator",
    "title": "Electrochemical Cell Potential (Nernst) Calculator",
    "description": "Compute standard cell potential (E°cell) from reduction potentials and non-standard voltage via the Nernst equation.",
    "slug": "cell-potential-calculator",
    "category": "Chemistry",
    "subcategory": "Electrochemistry",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.942A4.5 4.5 0 0 1 15.918 17H8.082a4.5 4.5 0 0 1-2.312-.758L4.2 15.3\" /></svg>",
    "keywords": [
      "cell potential",
      "nernst equation",
      "galvanic cell voltage",
      "reduction potential",
      "electrochemical cell"
    ]
  },
  {
    "id": "empirical-formula-calculator",
    "title": "Empirical & Molecular Formula Calculator",
    "description": "Determine the simplest whole-number empirical formula and molecular formula from elemental percentage compositions.",
    "slug": "empirical-formula-calculator",
    "category": "Chemistry",
    "subcategory": "Stoichiometry",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.942A4.5 4.5 0 0 1 15.918 17H8.082a4.5 4.5 0 0 1-2.312-.758L4.2 15.3\" /></svg>",
    "keywords": [
      "empirical formula",
      "molecular formula",
      "simplest formula",
      "element percentages",
      "empirical formula solver"
    ]
  },
  {
    "id": "punnett-square",
    "title": "Punnett Square & Genetics Calculator",
    "description": "Generate monohybrid (2x2) and dihybrid (4x4) genetic crosses, genotype ratios, and phenotype percentage outcomes.",
    "slug": "punnett-square",
    "category": "Biology & Health Metrics",
    "subcategory": "Genetics",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z\" /></svg>",
    "keywords": [
      "punnett square",
      "genetics calculator",
      "monohybrid cross",
      "dihybrid cross",
      "allele cross",
      "phenotype ratio"
    ],
    "popular": true
  },
  {
    "id": "dna-sequence-analyzer",
    "title": "DNA Sequence Analyzer",
    "description": "Analyze DNA nucleotide sequences to generate reverse complements, GC content %, melting temp (Tm), and RNA translation.",
    "slug": "dna-sequence-analyzer",
    "category": "Biology & Health Metrics",
    "subcategory": "Molecular Biology",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z\" /></svg>",
    "keywords": [
      "dna analyzer",
      "reverse complement",
      "gc content",
      "dna translation",
      "melting temperature"
    ]
  },
  {
    "id": "hardy-weinberg-calculator",
    "title": "Hardy-Weinberg Equilibrium Calculator",
    "description": "Calculate population allele frequencies (p, q) and genotype frequencies (p², 2pq, q²) using Hardy-Weinberg equations.",
    "slug": "hardy-weinberg-calculator",
    "category": "Biology & Health Metrics",
    "subcategory": "Genetics",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z\" /></svg>",
    "keywords": [
      "hardy weinberg",
      "allele frequency",
      "population genetics",
      "p2 2pq q2",
      "genotype frequency"
    ]
  },
  {
    "id": "bmi-calculator",
    "title": "BMI Calculator",
    "description": "Calculate Body Mass Index (BMI) and determine healthy weight ranges using standard metric units.",
    "slug": "bmi-calculator",
    "category": "Biology & Health Metrics",
    "subcategory": "Health Metrics",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z\" /></svg>",
    "keywords": [
      "bmi calculator",
      "body mass index",
      "healthy weight",
      "body surface area",
      "bsa formula"
    ],
    "popular": true
  },
  {
    "id": "bmr-calculator",
    "title": "BMR & Daily Calorie Calculator (TDEE)",
    "description": "Calculate Basal Metabolic Rate (Mifflin-St Jeor) and Total Daily Energy Expenditure based on activity levels.",
    "slug": "bmr-calculator",
    "category": "Biology & Health Metrics",
    "subcategory": "Health Metrics",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z\" /></svg>",
    "keywords": [
      "bmr calculator",
      "tdee calculator",
      "basal metabolic rate",
      "daily calorie needs",
      "maintenance calories"
    ]
  },
  {
    "id": "target-heart-rate-calculator",
    "title": "Target Heart Rate & Training Zones Calculator",
    "description": "Calculate aerobic, anaerobic, and max heart rate training zones using the Karvonen resting heart rate formula.",
    "slug": "target-heart-rate-calculator",
    "category": "Biology & Health Metrics",
    "subcategory": "Health Metrics",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z\" /></svg>",
    "keywords": [
      "target heart rate",
      "heart rate zones",
      "karvonen formula",
      "cardio zone",
      "max heart rate"
    ]
  },
  {
    "id": "water-intake-calculator",
    "title": "Daily Water Intake Calculator",
    "description": "Estimate optimal daily hydration targets in liters and ounces based on body weight, climate, and exercise.",
    "slug": "water-intake-calculator",
    "category": "Biology & Health Metrics",
    "subcategory": "Health Metrics",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z\" /></svg>",
    "keywords": [
      "water intake calculator",
      "daily hydration",
      "water consumption",
      "liters of water per day"
    ]
  },
  {
    "id": "base-converter",
    "title": "Base Converter (Binary/Dec/Hex/Oct)",
    "description": "Convert numbers between Binary (Base 2), Octal (Base 8), Decimal (Base 10), Hexadecimal (Base 16), and custom bases.",
    "slug": "base-converter",
    "category": "Developer",
    "subcategory": "Number Systems",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5\" /></svg>",
    "keywords": [
      "base converter",
      "binary to hex",
      "hex to decimal",
      "decimal to binary",
      "octal converter",
      "radix converter"
    ],
    "popular": true
  },
  {
    "id": "subnet-calculator",
    "title": "IPv4 Subnet & CIDR Calculator",
    "description": "Calculate network address, broadcast address, usable IP range, subnet mask, and total hosts for any IPv4 CIDR block.",
    "slug": "subnet-calculator",
    "category": "Developer",
    "subcategory": "Networking",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5\" /></svg>",
    "keywords": [
      "subnet calculator",
      "ipv4 cidr",
      "ip range calculator",
      "subnet mask",
      "network address",
      "broadcast ip"
    ],
    "popular": true
  },
  {
    "id": "bitwise-calculator",
    "title": "Bitwise Operations & Shift Calculator",
    "description": "Perform bitwise AND, OR, XOR, NOT, NAND, NOR, and left/right bit shifts with live 32-bit binary register display.",
    "slug": "bitwise-calculator",
    "category": "Developer",
    "subcategory": "Digital Logic",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5\" /></svg>",
    "keywords": [
      "bitwise calculator",
      "bitwise and or xor",
      "bit shift",
      "binary bitwise",
      "bitwise not"
    ]
  },
  {
    "id": "truth-table-generator",
    "title": "Truth Table Generator",
    "description": "Generate truth tables for basic boolean logic gates including AND, OR, XOR, NAND, and NOR.",
    "slug": "truth-table-generator",
    "category": "Developer",
    "subcategory": "Digital Logic",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5\" /></svg>",
    "keywords": [
      "truth table generator",
      "boolean logic",
      "propositional logic",
      "logic gate truth table",
      "boolean algebra"
    ],
    "popular": true
  },
  {
    "id": "bandwidth-calculator",
    "title": "Data Storage & Bandwidth Calculator",
    "description": "Calculate file download and upload transfer durations across varying internet connection bandwidths and data sizes.",
    "slug": "bandwidth-calculator",
    "category": "Developer",
    "subcategory": "Networking",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5\" /></svg>",
    "keywords": [
      "bandwidth calculator",
      "download time calculator",
      "upload speed",
      "file transfer duration",
      "data transfer rate"
    ]
  },
  {
    "id": "ascii-converter",
    "title": "ASCII, Text & Hexadecimal Converter",
    "description": "Convert text characters to ASCII decimal codes, binary 8-bit bytes, and hexadecimal strings with ASCII table lookup.",
    "slug": "ascii-converter",
    "category": "Developer",
    "subcategory": "Number Systems",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5\" /></svg>",
    "keywords": [
      "ascii converter",
      "text to binary",
      "text to hex",
      "ascii code lookup",
      "hex to text"
    ]
  },
  {
    "id": "binary-arithmetic-calculator",
    "title": "Binary Arithmetic Calculator",
    "description": "Perform binary addition, binary subtraction, multiplication, and division with bit-by-bit carry and borrow displays.",
    "slug": "binary-arithmetic-calculator",
    "category": "Developer",
    "subcategory": "Number Systems",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5\" /></svg>",
    "keywords": [
      "binary calculator",
      "binary addition",
      "binary subtraction",
      "binary multiplication",
      "binary division"
    ]
  },
  {
    "id": "twos-complement-calculator",
    "title": "Two's Complement & Signed Converter",
    "description": "Convert signed and unsigned integers to 8-bit, 16-bit, and 32-bit Two's Complement binary representations.",
    "slug": "twos-complement-calculator",
    "category": "Developer",
    "subcategory": "Number Systems",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5\" /></svg>",
    "keywords": [
      "twos complement",
      "signed binary",
      "ones complement",
      "binary negative numbers",
      "8 bit twos complement"
    ]
  },
  {
    "id": "word-counter",
    "title": "Word, Character & Sentence Counter",
    "description": "Analyze text in real time to count words, characters (with/without spaces), sentences, paragraphs, and reading level.",
    "slug": "word-counter",
    "category": "Text",
    "subcategory": "Writing Utilities",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10\" /></svg>",
    "keywords": [
      "word counter",
      "character count",
      "sentence count",
      "paragraph counter",
      "essay word counter"
    ],
    "popular": true
  },
  {
    "id": "reading-time-calculator",
    "title": "Reading & Speaking Time Calculator",
    "description": "Estimate silent reading time and spoken presentation duration for essays, speeches, and lecture presentations.",
    "slug": "reading-time-calculator",
    "category": "Text",
    "subcategory": "Writing Utilities",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10\" /></svg>",
    "keywords": [
      "reading time calculator",
      "speaking time",
      "speech duration",
      "words per minute",
      "presentation time"
    ]
  },
  {
    "id": "words-to-pages-calculator",
    "title": "Words to Pages Converter",
    "description": "Convert word counts to estimated academic paper page counts for single, 1.5, and double line spacing in standard fonts.",
    "slug": "words-to-pages-calculator",
    "category": "Text",
    "subcategory": "Writing Utilities",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10\" /></svg>",
    "keywords": [
      "words to pages",
      "pages calculator",
      "essay page count",
      "double spaced pages",
      "word count to pages"
    ]
  },
  {
    "id": "case-converter",
    "title": "Text Case Converter",
    "description": "Convert text instantly between UPPERCASE, lowercase, Title Case, Sentence case, camelCase, snake_case, and kebab-case.",
    "slug": "case-converter",
    "category": "Text",
    "subcategory": "Writing Utilities",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10\" /></svg>",
    "keywords": [
      "case converter",
      "uppercase to lowercase",
      "title case converter",
      "camelcase converter",
      "text capitalization"
    ]
  },
  {
    "id": "pomodoro-timer",
    "title": "Pomodoro Study Timer & Tracker",
    "description": "Minimalist 25/5 study interval timer with customizable work/break periods and audio bell chime notifications.",
    "slug": "pomodoro-timer",
    "category": "Utilities",
    "subcategory": "Productivity",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10\" /></svg>",
    "keywords": [
      "pomodoro timer",
      "study timer",
      "focus timer",
      "productivity interval",
      "25 minute timer"
    ],
    "popular": true
  },
  {
    "id": "date-difference-calculator",
    "title": "Exam Countdown & Date Difference Calculator",
    "description": "Calculate exact days, weeks, and hours between dates, count business days, or set an exam study countdown.",
    "slug": "date-difference-calculator",
    "category": "Utilities",
    "subcategory": "Productivity",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10\" /></svg>",
    "keywords": [
      "date difference",
      "days between dates",
      "exam countdown",
      "days until exam",
      "calendar difference"
    ]
  },
  {
    "id": "random-number-generator",
    "title": "Random Number & Team Generator",
    "description": "Generate cryptographically random numbers within a range, roll custom dice, and shuffle students into random project teams.",
    "slug": "random-number-generator",
    "category": "Utilities",
    "subcategory": "Productivity",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10\" /></svg>",
    "keywords": [
      "random number generator",
      "random team picker",
      "dice roller",
      "random student group",
      "rng picker"
    ]
  },
  {
    "id": "length-converter",
    "title": "Length & Distance Converter",
    "description": "Convert between meters, centimeters, millimeters, kilometers, inches, feet, yards, and miles with high precision.",
    "slug": "length-converter",
    "category": "Utilities",
    "subcategory": "Measurement",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5\" /></svg>",
    "keywords": [
      "length converter",
      "meters to feet",
      "inches to cm",
      "kilometers to miles",
      "distance unit conversion"
    ]
  },
  {
    "id": "weight-converter",
    "title": "Weight & Mass Converter",
    "description": "Convert between kilograms, grams, milligrams, pounds (lb), ounces (oz), and metric tons.",
    "slug": "weight-converter",
    "category": "Utilities",
    "subcategory": "Measurement",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5\" /></svg>",
    "keywords": [
      "weight converter",
      "kg to lbs",
      "grams to ounces",
      "pounds to kilograms",
      "mass converter"
    ]
  },
  {
    "id": "temperature-converter",
    "title": "Temperature Converter",
    "description": "Convert instantly between Celsius (°C), Fahrenheit (°F), and Kelvin (K) with dynamic formula explanations.",
    "slug": "temperature-converter",
    "category": "Utilities",
    "subcategory": "Measurement",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5\" /></svg>",
    "keywords": [
      "temperature converter",
      "celsius to fahrenheit",
      "fahrenheit to celsius",
      "kelvin converter",
      "temperature scale"
    ]
  },
  {
    "id": "time-converter",
    "title": "Time & Duration Converter",
    "description": "Convert between milliseconds, seconds, minutes, hours, days, weeks, months, and years.",
    "slug": "time-converter",
    "category": "Utilities",
    "subcategory": "Measurement",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5\" /></svg>",
    "keywords": [
      "time converter",
      "seconds to minutes",
      "hours to days",
      "time unit conversion",
      "milliseconds to seconds"
    ]
  },
  {
    "id": "speed-converter",
    "title": "Speed & Velocity Converter",
    "description": "Convert between kilometers per hour (km/h), miles per hour (mph), meters per second (m/s), knots, and ft/s.",
    "slug": "speed-converter",
    "category": "Utilities",
    "subcategory": "Measurement",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5\" /></svg>",
    "keywords": [
      "speed converter",
      "kmh to mph",
      "mps to kmh",
      "knots converter",
      "velocity conversion"
    ]
  },
  {
    "id": "area-converter",
    "title": "Area Measurement Converter",
    "description": "Convert between square meters, square feet, square kilometers, square miles, acres, and hectares.",
    "slug": "area-converter",
    "category": "Utilities",
    "subcategory": "Measurement",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5\" /></svg>",
    "keywords": [
      "area converter",
      "sq meters to sq feet",
      "acres to hectares",
      "square feet to acres",
      "land area conversion"
    ]
  },
  {
    "id": "volume-converter",
    "title": "Volume & Fluid Capacity Converter",
    "description": "Convert between liters, milliliters, cubic meters, US gallons, UK gallons, quarts, pints, and fluid ounces.",
    "slug": "volume-converter",
    "category": "Utilities",
    "subcategory": "Measurement",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5\" /></svg>",
    "keywords": [
      "volume converter",
      "liters to gallons",
      "ml to fl oz",
      "cubic meters to liters",
      "fluid capacity conversion"
    ]
  },
  {
    "id": "text-analyzer",
    "title": "Text Analyzer",
    "description": "Inspect word count, character density, unique vocabulary, reading/speaking time, and top keywords in one view.",
    "slug": "text-analyzer",
    "category": "Text",
    "subcategory": "Analysis & Counting",
    "component": "text-stats-engine",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12\" /></svg>",
    "keywords": ["text analyzer", "word frequency", "keyword density", "reading stats", "essay analyzer"]
  },
  {
    "id": "character-counter",
    "title": "Character Counter",
    "description": "Count characters with and without spaces alongside live limits for SMS, X, Meta descriptions, Instagram, and LinkedIn.",
    "slug": "character-counter",
    "category": "Text",
    "subcategory": "Analysis & Counting",
    "component": "text-stats-engine",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12\" /></svg>",
    "keywords": ["character counter", "letter count", "twitter character limit", "meta description length"]
  },
  {
    "id": "sentence-counter",
    "title": "Sentence Counter",
    "description": "Count total sentences, average words per sentence, and view a numbered per-sentence length breakdown.",
    "slug": "sentence-counter",
    "category": "Text",
    "subcategory": "Analysis & Counting",
    "component": "text-stats-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12\" /></svg>",
    "keywords": ["sentence counter", "sentence length", "words per sentence", "readability check"]
  },
  {
    "id": "paragraph-counter",
    "title": "Paragraph Counter",
    "description": "Count paragraphs and examine word and sentence distribution across every section of your document.",
    "slug": "paragraph-counter",
    "category": "Text",
    "subcategory": "Analysis & Counting",
    "component": "text-stats-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12\" /></svg>",
    "keywords": ["paragraph counter", "count paragraphs", "words per paragraph", "essay structure"]
  },
  {
    "id": "line-counter",
    "title": "Line Counter",
    "description": "Count total, non-empty, and blank lines and inspect per-line character lengths cleanly.",
    "slug": "line-counter",
    "category": "Text",
    "subcategory": "Analysis & Counting",
    "component": "text-stats-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12\" /></svg>",
    "keywords": ["line counter", "count lines", "empty line count", "longest line"]
  },
  {
    "id": "duplicate-word-finder",
    "title": "Duplicate Word Finder",
    "description": "Detect accidental consecutive word repeats like 'the the' and surface overused words ranked by frequency.",
    "slug": "duplicate-word-finder",
    "category": "Text",
    "subcategory": "Analysis & Counting",
    "component": "text-stats-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z\" /></svg>",
    "keywords": ["duplicate word finder", "repeated words", "word repetition checker", "proofreading"]
  },
  {
    "id": "repeated-phrase-finder",
    "title": "Repeated Phrase Finder",
    "description": "Find recurring 2-to-5-word phrases and n-grams across essays, articles, and transcripts.",
    "slug": "repeated-phrase-finder",
    "category": "Text",
    "subcategory": "Analysis & Counting",
    "component": "text-stats-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z\" /></svg>",
    "keywords": ["repeated phrase finder", "ngram counter", "phrase frequency", "duplicate phrase"]
  },
  {
    "id": "remove-duplicate-lines",
    "title": "Remove Duplicate Lines",
    "description": "Deduplicate lists and log files instantly with options for case sensitivity, trimming, and blank lines.",
    "slug": "remove-duplicate-lines",
    "category": "Text",
    "subcategory": "Cleaning & Formatting",
    "component": "text-transform-engine",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6.75h16.5M3.75 12h16.5M12 17.25h8.25\" /></svg>",
    "keywords": ["remove duplicate lines", "dedupe list", "unique lines", "text deduplicator"]
  },
  {
    "id": "sort-lines",
    "title": "Sort Lines",
    "description": "Sort lines alphabetically (A-Z or Z-A), numerically, or by line length with optional deduplication.",
    "slug": "sort-lines",
    "category": "Text",
    "subcategory": "Cleaning & Formatting",
    "component": "text-transform-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3 7.5 7.5 3m0 0L12 7.5M7.5 3v13.5m13.5 0L16.5 21m0 0L12 16.5m4.5 4.5V7.5\" /></svg>",
    "keywords": ["sort lines", "alphabetize list", "numeric sort", "sort text"]
  },
  {
    "id": "reverse-lines",
    "title": "Reverse Lines",
    "description": "Flip the line order of lists, logs, and datasets from bottom to top in a single click.",
    "slug": "reverse-lines",
    "category": "Text",
    "subcategory": "Cleaning & Formatting",
    "component": "text-transform-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3 7.5 7.5 3m0 0L12 7.5M7.5 3v13.5m13.5 0L16.5 21m0 0L12 16.5m4.5 4.5V7.5\" /></svg>",
    "keywords": ["reverse lines", "flip list", "invert line order"]
  },
  {
    "id": "remove-empty-lines",
    "title": "Remove Empty Lines",
    "description": "Strip blank and whitespace-only lines from pasted documents, transcripts, and code snippets.",
    "slug": "remove-empty-lines",
    "category": "Text",
    "subcategory": "Cleaning & Formatting",
    "component": "text-transform-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12\" /></svg>",
    "keywords": ["remove empty lines", "strip blank lines", "delete blank lines"]
  },
  {
    "id": "shuffle-lines",
    "title": "Shuffle Lines",
    "description": "Randomize the order of lines for flashcards, study quizzes, giveaways, and sample lists.",
    "slug": "shuffle-lines",
    "category": "Text",
    "subcategory": "Cleaning & Formatting",
    "component": "text-transform-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182\" /></svg>",
    "keywords": ["shuffle lines", "randomize list", "line randomizer"]
  },
  {
    "id": "trim-whitespace",
    "title": "Trim Whitespace",
    "description": "Remove leading, trailing, or both outer spaces and tabs from every line of your text.",
    "slug": "trim-whitespace",
    "category": "Text",
    "subcategory": "Cleaning & Formatting",
    "component": "text-transform-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12\" /></svg>",
    "keywords": ["trim whitespace", "trim spaces", "strip indentation"]
  },
  {
    "id": "remove-extra-spaces",
    "title": "Remove Extra Spaces",
    "description": "Collapse repeated spaces and tabs into single clean spaces while optionally keeping line breaks.",
    "slug": "remove-extra-spaces",
    "category": "Text",
    "subcategory": "Cleaning & Formatting",
    "component": "text-transform-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12\" /></svg>",
    "keywords": ["remove extra spaces", "collapse whitespace", "clean spacing"]
  },
  {
    "id": "text-cleaner",
    "title": "Text Cleaner",
    "description": "Run multiple text cleanup rules together: trim lines, collapse spaces, drop blanks, strip HTML, and normalize quotes.",
    "slug": "text-cleaner",
    "category": "Text",
    "subcategory": "Cleaning & Formatting",
    "component": "text-cleaner-engine",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z\" /></svg>",
    "keywords": ["text cleaner", "clean pasted text", "format notes", "remove formatting"]
  },
  {
    "id": "find-replace",
    "title": "Find & Replace",
    "description": "Search and replace text in bulk with support for regular expressions, case sensitivity, and whole-word matching.",
    "slug": "find-replace",
    "category": "Text",
    "subcategory": "Cleaning & Formatting",
    "component": "text-cleaner-engine",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z\" /></svg>",
    "keywords": ["find and replace", "regex replace", "bulk text replace"]
  },
  {
    "id": "text-diff",
    "title": "Text Diff Checker",
    "description": "Compare two versions of text side by side or inline with line-by-line additions and removals highlighted.",
    "slug": "text-diff",
    "category": "Text",
    "subcategory": "Diff & Security",
    "component": "text-diff-engine",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5\" /></svg>",
    "keywords": ["text diff", "compare text", "diff checker", "find text differences"]
  },
  {
    "id": "lorem-ipsum",
    "title": "Lorem Ipsum Generator",
    "description": "Generate customizable placeholder paragraphs, sentences, words, or HTML-ready blocks for designs and mockups.",
    "slug": "lorem-ipsum",
    "category": "Text",
    "subcategory": "Cleaning & Formatting",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z\" /></svg>",
    "keywords": ["lorem ipsum generator", "placeholder text", "dummy text"]
  },
  {
    "id": "strip-html-tags",
    "title": "Strip HTML Tags",
    "description": "Remove HTML markup, scripts, and styles cleanly while preserving readable paragraph breaks and decoded entities.",
    "slug": "strip-html-tags",
    "category": "Text",
    "subcategory": "Cleaning & Formatting",
    "component": "text-transform-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5\" /></svg>",
    "keywords": ["strip html tags", "html to plain text", "remove html markup"]
  },
  {
    "id": "smart-quotes",
    "title": "Smart Quotes Converter",
    "description": "Convert between curly typographic quotation marks and plain straight quotes for code, CSVs, or publishing.",
    "slug": "smart-quotes",
    "category": "Text",
    "subcategory": "Cleaning & Formatting",
    "component": "text-transform-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Z\" /></svg>",
    "keywords": ["smart quotes converter", "straighten quotes", "curly quotes"]
  },
  {
    "id": "line-numbers",
    "title": "Add or Strip Line Numbers",
    "description": "Prefix lines with sequential numbers in several formats or strip existing numbering from copied snippets.",
    "slug": "line-numbers",
    "category": "Text",
    "subcategory": "Cleaning & Formatting",
    "component": "text-transform-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-.375 5.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z\" /></svg>",
    "keywords": ["add line numbers", "number lines", "remove line numbers"]
  },
  {
    "id": "extract-urls",
    "title": "Extract URLs",
    "description": "Pull every HTTP and HTTPS link out of messy text, notes, or HTML with optional domain-only and unique filtering.",
    "slug": "extract-urls",
    "category": "Text",
    "subcategory": "Extractors",
    "component": "text-transform-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244\" /></svg>",
    "keywords": ["extract urls", "url extractor", "find links in text"]
  },
  {
    "id": "extract-emails",
    "title": "Extract Emails",
    "description": "Extract valid email addresses from documents, logs, or lists with automatic deduplication and sorting.",
    "slug": "extract-emails",
    "category": "Text",
    "subcategory": "Extractors",
    "component": "text-transform-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75\" /></svg>",
    "keywords": ["extract emails", "email extractor", "parse email addresses"]
  },
  {
    "id": "extract-hashtags",
    "title": "Extract Hashtags",
    "description": "Collect all #hashtags from posts, captions, and drafts with options to deduplicate or strip the # symbol.",
    "slug": "extract-hashtags",
    "category": "Text",
    "subcategory": "Extractors",
    "component": "text-transform-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M5.25 8.25h15m-16.5 7.5h15m-1.8-13.5-3.9 19.5m-2.1-19.5-3.9 19.5\" /></svg>",
    "keywords": ["extract hashtags", "hashtag extractor", "social tags"]
  },
  {
    "id": "extract-mentions",
    "title": "Extract Mentions",
    "description": "Pull every @username handle out of transcripts, threads, or comment dumps with optional deduplication.",
    "slug": "extract-mentions",
    "category": "Text",
    "subcategory": "Extractors",
    "component": "text-transform-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Zm0 0c0 1.657 1.007 3 2.25 3S21 13.657 21 12a9 9 0 1 0-2.636 6.364M16.5 12V8.25\" /></svg>",
    "keywords": ["extract mentions", "username extractor", "at mentions"]
  },
  {
    "id": "extract-numbers",
    "title": "Extract Numbers",
    "description": "Extract integers and decimals from text blocks and immediately see their total sum and average.",
    "slug": "extract-numbers",
    "category": "Text",
    "subcategory": "Extractors",
    "component": "text-transform-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M5.25 8.25h15m-16.5 7.5h15m-1.8-13.5-3.9 19.5m-2.1-19.5-3.9 19.5\" /></svg>",
    "keywords": ["extract numbers", "number extractor", "sum numbers in text"]
  },
  {
    "id": "extract-phone-numbers",
    "title": "Extract Phone Numbers",
    "description": "Find local and international telephone numbers inside documents, emails, and contact sheets.",
    "slug": "extract-phone-numbers",
    "category": "Text",
    "subcategory": "Extractors",
    "component": "text-transform-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z\" /></svg>",
    "keywords": ["extract phone numbers", "phone extractor", "find telephone numbers"]
  },
  {
    "id": "markdown-editor",
    "title": "Markdown Editor",
    "description": "Write and format Markdown with quick toolbar shortcuts, live side-by-side HTML preview, and .md/.html export.",
    "slug": "markdown-editor",
    "category": "Text",
    "subcategory": "Markdown",
    "component": "markdown-workspace",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Z\" /></svg>",
    "keywords": ["markdown editor", "live markdown", "readme editor", "gfm preview"]
  },
  {
    "id": "markdown-preview",
    "title": "Markdown Preview",
    "description": "Render GitHub-style Markdown headings, tables, checklists, code blocks, and links cleanly in real time.",
    "slug": "markdown-preview",
    "category": "Text",
    "subcategory": "Markdown",
    "component": "markdown-workspace",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z\" /><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z\" /></svg>",
    "keywords": ["markdown preview", "markdown viewer", "render markdown"]
  },
  {
    "id": "markdown-to-html",
    "title": "Markdown to HTML",
    "description": "Convert Markdown notes and README files into clean, sanitized HTML markup with an instant visual preview tab.",
    "slug": "markdown-to-html",
    "category": "Text",
    "subcategory": "Markdown",
    "component": "text-transform-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5\" /></svg>",
    "keywords": ["markdown to html", "md to html", "convert markdown"]
  },
  {
    "id": "html-to-markdown",
    "title": "HTML to Markdown",
    "description": "Convert HTML snippets, headings, lists, links, and code blocks into clean Markdown syntax.",
    "slug": "html-to-markdown",
    "category": "Text",
    "subcategory": "Markdown",
    "component": "text-transform-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5\" /></svg>",
    "keywords": ["html to markdown", "html to md", "convert html"]
  },
  {
    "id": "markdown-toc",
    "title": "Markdown Table of Contents",
    "description": "Auto-generate an indented GitHub-compatible Markdown table of contents from any document's headings.",
    "slug": "markdown-toc",
    "category": "Text",
    "subcategory": "Markdown",
    "component": "text-transform-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-.375 5.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z\" /></svg>",
    "keywords": ["markdown toc", "table of contents generator", "readme toc"]
  },
  {
    "id": "markdown-link-extractor",
    "title": "Markdown Link Extractor",
    "description": "Extract every [label](url) hyperlink from Markdown documents as a Markdown list, raw URLs, or CSV.",
    "slug": "markdown-link-extractor",
    "category": "Text",
    "subcategory": "Markdown",
    "component": "text-transform-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244\" /></svg>",
    "keywords": ["markdown link extractor", "extract md links", "audit markdown urls"]
  },
  {
    "id": "markdown-formatter",
    "title": "Markdown Formatter",
    "description": "Standardize heading spacing, list bullets, blockquotes, and excess blank lines in Markdown files.",
    "slug": "markdown-formatter",
    "category": "Text",
    "subcategory": "Markdown",
    "component": "text-transform-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12\" /></svg>",
    "keywords": ["markdown formatter", "prettify markdown", "clean markdown"]
  },
  {
    "id": "markdown-diff",
    "title": "Markdown Diff",
    "description": "Compare two Markdown revisions line by line with clear visual highlighting for additions and removals.",
    "slug": "markdown-diff",
    "category": "Text",
    "subcategory": "Markdown",
    "component": "text-diff-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5\" /></svg>",
    "keywords": ["markdown diff", "compare markdown", "md diff"]
  },
  {
    "id": "text-redactor",
    "title": "Text Redactor",
    "description": "Mask emails, phone numbers, IP addresses, API keys, card numbers, or custom words with configurable redaction tokens.",
    "slug": "text-redactor",
    "category": "Text",
    "subcategory": "Diff & Security",
    "component": "text-security-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88\" /></svg>",
    "keywords": ["text redactor", "redact pii", "mask sensitive data", "anonymize text"]
  },
  {
    "id": "encrypt-text",
    "title": "Encrypt Text",
    "description": "Lock private notes with a passphrase locally using browser-native AES-GCM 256 encryption and PBKDF2 key derivation.",
    "slug": "encrypt-text",
    "category": "Text",
    "subcategory": "Diff & Security",
    "component": "text-security-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z\" /></svg>",
    "keywords": ["encrypt text", "aes encryption", "lock text with password"]
  },
  {
    "id": "decrypt-text",
    "title": "Decrypt Text",
    "description": "Decrypt AES-GCM ciphertexts locked with Encrypt Text directly inside your browser with your passphrase.",
    "slug": "decrypt-text",
    "category": "Text",
    "subcategory": "Diff & Security",
    "component": "text-security-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M13.5 10.5V6.75a4.5 4.5 0 1 1 9 0v3.75M3.75 21.75h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H3.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z\" /></svg>",
    "keywords": ["decrypt text", "aes decryption", "unlock encrypted text"]
  },
  {
    "id": "fancy-text-generator",
    "title": "Fancy Text Generator",
    "description": "Preview your text across 17 copy-paste Unicode font styles including Bold, Cursive, Small Caps, Bubble, and Gothic.",
    "slug": "fancy-text-generator",
    "category": "Text",
    "subcategory": "Fancy & Unicode Text",
    "component": "text-transform-engine",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z\" /></svg>",
    "keywords": ["fancy text generator", "unicode fonts", "instagram bio fonts"]
  },
  {
    "id": "bold-text-generator",
    "title": "Bold Text Generator",
    "description": "Convert plain letters and digits into Unicode Bold Serif, Bold Sans, and Bold Italic characters ready to paste.",
    "slug": "bold-text-generator",
    "category": "Text",
    "subcategory": "Fancy & Unicode Text",
    "component": "text-transform-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z\" /></svg>",
    "keywords": ["bold text generator", "unicode bold", "copy paste bold"]
  },
  {
    "id": "italic-text-generator",
    "title": "Italic Text Generator",
    "description": "Transform standard text into slanted Unicode Italic and Bold Italic text for bios, posts, and messages.",
    "slug": "italic-text-generator",
    "category": "Text",
    "subcategory": "Fancy & Unicode Text",
    "component": "text-transform-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z\" /></svg>",
    "keywords": ["italic text generator", "unicode italic", "slanted text"]
  },
  {
    "id": "cursive-text-generator",
    "title": "Cursive Text Generator",
    "description": "Generate flowing Unicode Script and Bold Cursive lettering compatible with profiles and plain-text fields.",
    "slug": "cursive-text-generator",
    "category": "Text",
    "subcategory": "Fancy & Unicode Text",
    "component": "text-transform-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Z\" /></svg>",
    "keywords": ["cursive text generator", "script font", "handwriting unicode"]
  },
  {
    "id": "strikethrough-text",
    "title": "Strikethrough Text Generator",
    "description": "Add Unicode strikethrough or underline combining overlays to text for chats, social posts, and notes.",
    "slug": "strikethrough-text",
    "category": "Text",
    "subcategory": "Fancy & Unicode Text",
    "component": "text-transform-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 12h16.5m-12-6.75h8.25m-6 13.5h6\" /></svg>",
    "keywords": ["strikethrough text", "cross out text", "unicode underline"]
  },
  {
    "id": "upside-down-text",
    "title": "Upside Down Text Generator",
    "description": "Flip text upside down and reverse character order using inverted Unicode glyphs.",
    "slug": "upside-down-text",
    "category": "Text",
    "subcategory": "Fancy & Unicode Text",
    "component": "text-transform-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182\" /></svg>",
    "keywords": ["upside down text", "flip text", "inverted text"]
  },
  {
    "id": "small-caps-text",
    "title": "Small Caps Text Generator",
    "description": "Convert standard text into crisp Unicode ꜱᴍᴀʟʟ ᴄᴀᴘꜱ lettering for headings, titles, and captions.",
    "slug": "small-caps-text",
    "category": "Text",
    "subcategory": "Fancy & Unicode Text",
    "component": "text-transform-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z\" /></svg>",
    "keywords": ["small caps generator", "tiny caps", "unicode small caps"]
  },
  {
    "id": "bubble-text",
    "title": "Bubble Text Generator",
    "description": "Turn letters and digits into Circled Ⓑⓤⓑⓑⓛⓔ, Dark Bubble 🅑🅤🅑🅑🅛🅔, or Squared 🅂🅀🅄🄰🅁🄴 Unicode characters.",
    "slug": "bubble-text",
    "category": "Text",
    "subcategory": "Fancy & Unicode Text",
    "component": "text-transform-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z\" /></svg>",
    "keywords": ["bubble text", "circled text", "square font generator"]
  },
  {
    "id": "fancy-to-plain-text",
    "title": "Fancy Text to Plain Text",
    "description": "Normalize mathematical bold, cursive, gothic, circled, and combined Unicode fonts back into readable ASCII text.",
    "slug": "fancy-to-plain-text",
    "category": "Text",
    "subcategory": "Fancy & Unicode Text",
    "component": "text-transform-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12\" /></svg>",
    "keywords": ["fancy to plain text", "strip unicode formatting", "unicode normalizer"]
  },
  {
    "id": "csv-studio",
    "title": "CSV Studio",
    "description": "Explore, profile, clean, chart, and export CSV datasets in one unified spreadsheet workspace.",
    "slug": "csv-studio",
    "category": "Data",
    "subcategory": "CSV & Tabular",
    "component": "csv-studio-engine",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 0 1-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-7.5A1.125 1.125 0 0 1 12 18.375m9.75-12.75c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125m19.5 0v1.5c0 .621-.504 1.125-1.125 1.125M2.25 5.625v1.5c0 .621.504 1.125 1.125 1.125m0 0h17.25\" /></svg>",
    "keywords": ["csv studio", "csv explorer", "csv viewer", "spreadsheet online"]
  },
  {
    "id": "csv-analyzer",
    "title": "CSV Analyzer",
    "description": "Inspect inferred column types, unique cardinality, missing values, min/max, mean/median, and IQR outliers.",
    "slug": "csv-analyzer",
    "category": "Data",
    "subcategory": "CSV & Tabular",
    "component": "csv-studio-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z\" /></svg>",
    "keywords": ["csv analyzer", "data profiler", "column statistics", "csv summary"]
  },
  {
    "id": "csv-cleaner",
    "title": "CSV Cleaner",
    "description": "Trim cell whitespace, deduplicate rows, remove empty records, and normalize text casing in CSV datasets.",
    "slug": "csv-cleaner",
    "category": "Data",
    "subcategory": "CSV & Tabular",
    "component": "csv-studio-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z\" /></svg>",
    "keywords": ["csv cleaner", "clean csv data", "normalize csv"]
  },
  {
    "id": "csv-chart",
    "title": "CSV Charts",
    "description": "Generate bar charts, line charts, pie charts, histograms, and scatter plots directly from CSV columns and download PNGs.",
    "slug": "csv-chart",
    "category": "Data",
    "subcategory": "CSV & Tabular",
    "component": "csv-studio-engine",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5V6Z\" /><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M13.5 10.5H21A7.5 7.5 0 0 0 13.5 3v7.5Z\" /></svg>",
    "keywords": ["csv chart", "plot csv", "csv graph maker", "histogram csv"]
  },
  {
    "id": "csv-duplicates",
    "title": "Duplicate Row Finder",
    "description": "Detect and remove exact or column-keyed duplicate rows from CSV datasets cleanly.",
    "slug": "csv-duplicates",
    "category": "Data",
    "subcategory": "CSV & Tabular",
    "component": "csv-studio-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75\" /></svg>",
    "keywords": ["csv duplicate rows", "deduplicate csv", "remove duplicate rows"]
  },
  {
    "id": "csv-missing",
    "title": "Missing Value Analyzer",
    "description": "Audit blank cells across every CSV column and either drop incomplete rows or fill default values.",
    "slug": "csv-missing",
    "category": "Data",
    "subcategory": "CSV & Tabular",
    "component": "csv-studio-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z\" /></svg>",
    "keywords": ["missing values csv", "null analyzer", "empty cells csv"]
  },
  {
    "id": "csv-split-column",
    "title": "CSV Column Splitter",
    "description": "Split a composite CSV column into multiple columns by any separator or space.",
    "slug": "csv-split-column",
    "category": "Data",
    "subcategory": "CSV & Tabular",
    "component": "csv-studio-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5\" /></svg>",
    "keywords": ["split csv column", "column splitter", "split name column"]
  },
  {
    "id": "csv-merge-columns",
    "title": "CSV Column Merger",
    "description": "Combine two or more CSV columns into a unified column using any custom separator.",
    "slug": "csv-merge-columns",
    "category": "Data",
    "subcategory": "CSV & Tabular",
    "component": "csv-studio-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5\" /></svg>",
    "keywords": ["merge csv columns", "combine columns", "concat csv"]
  },
  {
    "id": "csv-sort-filter",
    "title": "Sort & Filter CSV Data",
    "description": "Sort CSV rows alphabetically or numerically and filter values with =, >, <, or text search.",
    "slug": "csv-sort-filter",
    "category": "Data",
    "subcategory": "CSV & Tabular",
    "component": "csv-studio-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3 7.5 7.5 3m0 0L12 7.5M7.5 3v13.5m13.5 0L16.5 21m0 0L12 16.5m4.5 4.5V7.5\" /></svg>",
    "keywords": ["sort csv", "filter csv", "query csv online"]
  },
  {
    "id": "csv-to-json",
    "title": "CSV to JSON Converter",
    "description": "Convert CSV rows into JSON arrays of objects, 2D arrays, or keyed dictionaries with automatic number/boolean parsing.",
    "slug": "csv-to-json",
    "category": "Data",
    "subcategory": "CSV & Tabular",
    "component": "csv-studio-engine",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5\" /></svg>",
    "keywords": ["csv to json", "convert csv json", "tabular to json"]
  },
  {
    "id": "tsv-to-csv",
    "title": "TSV to CSV Converter",
    "description": "Convert tab-separated (TSV) exports into RFC 4180 comma-separated CSV files with proper quoting.",
    "slug": "tsv-to-csv",
    "category": "Data",
    "subcategory": "CSV & Tabular",
    "component": "csv-studio-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5\" /></svg>",
    "keywords": ["tsv to csv", "tab to comma", "convert tsv"]
  },
  {
    "id": "csv-to-tsv",
    "title": "CSV to TSV Converter",
    "description": "Convert comma-separated CSV files into clean tab-separated (TSV) format for spreadsheets or scripts.",
    "slug": "csv-to-tsv",
    "category": "Data",
    "subcategory": "CSV & Tabular",
    "component": "csv-studio-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5\" /></svg>",
    "keywords": ["csv to tsv", "comma to tab", "tsv export"]
  },
  {
    "id": "csv-delimiter-converter",
    "title": "CSV Delimiter Converter",
    "description": "Switch seamlessly between comma, semicolon, tab, and pipe delimiters with automatic RFC quoting.",
    "slug": "csv-delimiter-converter",
    "category": "Data",
    "subcategory": "CSV & Tabular",
    "component": "csv-studio-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5\" /></svg>",
    "keywords": ["csv delimiter converter", "semicolon to comma csv", "pipe delimiter"]
  },
  {
    "id": "csv-validator",
    "title": "CSV Validator",
    "description": "Detect ragged rows, unclosed quotes, and duplicate column headers in CSV files before importing.",
    "slug": "csv-validator",
    "category": "Data",
    "subcategory": "CSV & Tabular",
    "component": "csv-studio-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z\" /></svg>",
    "keywords": ["csv validator", "check csv syntax", "ragged csv rows"]
  },
  {
    "id": "csv-formatter",
    "title": "CSV Formatter",
    "description": "Standardize CSV quoting, trim edge whitespace, and normalize line endings cleanly.",
    "slug": "csv-formatter",
    "category": "Data",
    "subcategory": "CSV & Tabular",
    "component": "csv-studio-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12\" /></svg>",
    "keywords": ["csv formatter", "normalize csv", "quote csv cells"]
  },
  {
    "id": "json-studio",
    "title": "JSON Studio",
    "description": "Format, explore in a tree viewer, query with JSONPath, infer schemas, and convert to TypeScript or YAML.",
    "slug": "json-studio",
    "category": "Data",
    "subcategory": "JSON & YAML",
    "component": "json-studio-engine",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5\" /></svg>",
    "keywords": ["json studio", "json workbench", "json tools"]
  },
  {
    "id": "json-formatter",
    "title": "JSON Formatter & Beautifier",
    "description": "Pretty-print or minify JSON with customizable 2-space, 4-space, or tab indentation.",
    "slug": "json-formatter",
    "category": "Data",
    "subcategory": "JSON & YAML",
    "component": "json-studio-engine",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5\" /></svg>",
    "keywords": ["json formatter", "pretty print json", "beautify json"]
  },
  {
    "id": "json-validator",
    "title": "JSON Validator",
    "description": "Validate JSON syntax and pinpoint exact line, column, and snippet context for parse errors.",
    "slug": "json-validator",
    "category": "Data",
    "subcategory": "JSON & YAML",
    "component": "json-studio-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z\" /></svg>",
    "keywords": ["json validator", "json lint", "check json syntax"]
  },
  {
    "id": "json-viewer",
    "title": "JSON Tree Viewer",
    "description": "Browse nested objects and arrays in a collapsible, readable interactive JSON tree.",
    "slug": "json-viewer",
    "category": "Data",
    "subcategory": "JSON & YAML",
    "component": "json-studio-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-.375 5.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z\" /></svg>",
    "keywords": ["json viewer", "json tree", "explore json"]
  },
  {
    "id": "json-schema",
    "title": "JSON Schema Generator",
    "description": "Infer a JSON Schema Draft 2020-12 definition directly from sample JSON payloads.",
    "slug": "json-schema",
    "category": "Data",
    "subcategory": "JSON & YAML",
    "component": "json-studio-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5\" /></svg>",
    "keywords": ["json schema generator", "infer json schema", "draft 2020-12"]
  },
  {
    "id": "json-diff",
    "title": "JSON Diff Checker",
    "description": "Compare two JSON documents structurally with key order ignored and every path change listed.",
    "slug": "json-diff",
    "category": "Data",
    "subcategory": "JSON & YAML",
    "component": "json-studio-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5\" /></svg>",
    "keywords": ["json diff", "compare json", "json semantic diff"]
  },
  {
    "id": "json-to-csv",
    "title": "JSON to CSV Converter",
    "description": "Flatten arrays of JSON objects (including nested keys) into downloadable CSV or TSV spreadsheets.",
    "slug": "json-to-csv",
    "category": "Data",
    "subcategory": "JSON & YAML",
    "component": "json-studio-engine",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5\" /></svg>",
    "keywords": ["json to csv", "flatten json to csv", "export json spreadsheet"]
  },
  {
    "id": "yaml-json",
    "title": "YAML to JSON & JSON to YAML",
    "description": "Convert configuration files cleanly between YAML and JSON in both directions inside your browser.",
    "slug": "yaml-json",
    "category": "Data",
    "subcategory": "JSON & YAML",
    "component": "json-studio-engine",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5\" /></svg>",
    "keywords": ["yaml to json", "json to yaml", "yaml converter"]
  },
  {
    "id": "json-minifier",
    "title": "JSON Minifier",
    "description": "Strip formatting whitespace from JSON payloads and measure exact byte and percentage savings.",
    "slug": "json-minifier",
    "category": "Data",
    "subcategory": "JSON & YAML",
    "component": "json-studio-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5\" /></svg>",
    "keywords": ["json minifier", "compress json", "minify json"]
  },
  {
    "id": "json-sort-keys",
    "title": "JSON Sort Keys",
    "description": "Sort every JSON object key alphabetically (A-Z or Z-A) across all nested depths.",
    "slug": "json-sort-keys",
    "category": "Data",
    "subcategory": "JSON & YAML",
    "component": "json-studio-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3 7.5 7.5 3m0 0L12 7.5M7.5 3v13.5m13.5 0L16.5 21m0 0L12 16.5m4.5 4.5V7.5\" /></svg>",
    "keywords": ["json sort keys", "canonical json", "alphabetize json keys"]
  },
  {
    "id": "json-flatten",
    "title": "JSON Flatten",
    "description": "Flatten deeply nested JSON objects and arrays into single-level dot-notation key paths.",
    "slug": "json-flatten",
    "category": "Data",
    "subcategory": "JSON & YAML",
    "component": "json-studio-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12\" /></svg>",
    "keywords": ["flatten json", "dot notation json", "json flattener"]
  },
  {
    "id": "json-unflatten",
    "title": "JSON Unflatten",
    "description": "Expand dot-notation key/value JSON records back into nested objects and arrays.",
    "slug": "json-unflatten",
    "category": "Data",
    "subcategory": "JSON & YAML",
    "component": "json-studio-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12\" /></svg>",
    "keywords": ["unflatten json", "nest json keys", "expand dot paths"]
  },
  {
    "id": "json-escape",
    "title": "JSON String Escape",
    "description": "Escape newlines, tabs, backslashes, and quotes cleanly into a valid JSON string literal.",
    "slug": "json-escape",
    "category": "Data",
    "subcategory": "JSON & YAML",
    "component": "json-studio-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5\" /></svg>",
    "keywords": ["json escape", "escape json string", "stringify text"]
  },
  {
    "id": "json-unescape",
    "title": "JSON String Unescape",
    "description": "Decode escaped JSON string literals back into readable multi-line plain text.",
    "slug": "json-unescape",
    "category": "Data",
    "subcategory": "JSON & YAML",
    "component": "json-studio-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5\" /></svg>",
    "keywords": ["json unescape", "unescape json string", "decode json text"]
  },
  {
    "id": "json-path",
    "title": "JSONPath Tester",
    "description": "Query JSON documents interactively using JSONPath wildcards, recursive descent, slices, and filter predicates.",
    "slug": "json-path",
    "category": "Data",
    "subcategory": "JSON & YAML",
    "component": "json-studio-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z\" /></svg>",
    "keywords": ["jsonpath tester", "query json", "json filter"]
  },
  {
    "id": "json-to-typescript",
    "title": "JSON to TypeScript",
    "description": "Generate clean TypeScript interfaces and optional properties directly from sample JSON data.",
    "slug": "json-to-typescript",
    "category": "Data",
    "subcategory": "JSON & YAML",
    "component": "json-studio-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5\" /></svg>",
    "keywords": ["json to typescript", "generate ts interfaces", "json types"]
  },
  {
    "id": "csv-to-sql",
    "title": "CSV to SQL INSERT",
    "description": "Convert CSV datasets into CREATE TABLE and batched INSERT INTO statements for PostgreSQL, MySQL, and SQLite.",
    "slug": "csv-to-sql",
    "category": "Data",
    "subcategory": "SQL & Mock Data",
    "component": "data-sql-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375\" /></svg>",
    "keywords": ["csv to sql", "sql insert generator", "csv create table"]
  },
  {
    "id": "json-to-sql",
    "title": "JSON to SQL INSERT",
    "description": "Turn JSON arrays of objects into PostgreSQL, MySQL, or SQLite CREATE TABLE and INSERT INTO queries.",
    "slug": "json-to-sql",
    "category": "Data",
    "subcategory": "SQL & Mock Data",
    "component": "data-sql-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375\" /></svg>",
    "keywords": ["json to sql", "json insert statements", "sql seed data"]
  },
  {
    "id": "mock-data-generator",
    "title": "Mock Data Generator",
    "description": "Generate realistic synthetic records using custom column schemas and export as JSON, CSV, SQL, or TypeScript.",
    "slug": "mock-data-generator",
    "category": "Data",
    "subcategory": "SQL & Mock Data",
    "component": "mock-data-engine",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375\" /></svg>",
    "keywords": ["mock data generator", "fake json data", "test dataset generator"]
  },
  {
    "id": "mock-csv",
    "title": "Mock CSV Generator",
    "description": "Design custom schemas and generate realistic sample CSV datasets up to 500 rows for testing and class labs.",
    "slug": "mock-csv",
    "category": "Data",
    "subcategory": "SQL & Mock Data",
    "component": "mock-data-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375\" /></svg>",
    "keywords": ["mock csv generator", "sample csv dataset", "synthetic csv"]
  },
  {
    "id": "palette-generator",
    "title": "Color Palette & Contrast Generator",
    "description": "Generate 50-950 tint/shade scales, harmonies, WCAG contrast scores, and CSS or Tailwind palette tokens.",
    "slug": "palette-generator",
    "category": "Design",
    "subcategory": "Color & Gradients",
    "component": "design-color-studio",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M4.098 19.902a3.75 3.75 0 0 0 5.304 0l6.401-6.402M6.75 21A3.75 3.75 0 0 1 3 17.25V4.125C3 3.504 3.504 3 4.125 3h5.25c.621 0 1.125.504 1.125 1.125v4.072M6.75 21a3.75 3.75 0 0 0 3.75-3.75V8.197M6.75 21h13.125c.621 0 1.125-.504 1.125-1.125v-5.25c0-.621-.504-1.125-1.125-1.125h-4.072M10.5 8.197l2.88-2.88c.438-.439 1.15-.439 1.59 0l3.712 3.713c.44.44.44 1.152 0 1.59l-2.879 2.88\" /></svg>",
    "keywords": ["color palette generator", "shades scale", "wcag contrast", "color harmonies"]
  },
  {
    "id": "gradient-generator",
    "title": "CSS Gradient Generator",
    "description": "Design smooth linear, radial, and conic CSS gradients with multi-stop controls and one-click code export.",
    "slug": "gradient-generator",
    "category": "Design",
    "subcategory": "Color & Gradients",
    "component": "design-color-studio",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-2.245c0-.399-.078-.78-.22-1.128Zm0 0a15.998 15.998 0 0 0 3.388-1.62m-5.043-.025a15.994 15.994 0 0 1 1.622-3.395m3.42 3.42a15.995 15.995 0 0 0 4.764-4.648l3.876-5.814a1.151 1.151 0 0 0-1.597-1.597L14.146 6.32a15.996 15.996 0 0 0-4.649 4.763m3.42 3.42a6.776 6.776 0 0 0-3.42-3.42\" /></svg>",
    "keywords": ["css gradient generator", "linear gradient", "radial gradient", "conic gradient"]
  },
  {
    "id": "css-shadow",
    "title": "CSS Box Shadow Generator",
    "description": "Craft smooth layered CSS box-shadows with live visual controls for offset, blur, spread, opacity, and inset mode.",
    "slug": "css-shadow",
    "category": "Design",
    "subcategory": "CSS UI Generators",
    "component": "design-css-studio",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M6.429 9.75 2.25 12l4.179 2.25m0-4.5 5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-4.179 2.25m0 0L21.75 12l-4.179 2.25m0 0 4.179 2.25L12 21.75 2.25 16.5l4.179-2.25m11.142 0-5.571 3-5.571-3\" /></svg>",
    "keywords": ["css shadow generator", "box shadow css", "layered elevation shadows"]
  },
  {
    "id": "border-radius",
    "title": "Border Radius Visualizer",
    "description": "Tune independent per-corner CSS border-radius values with instant live visual preview.",
    "slug": "border-radius",
    "category": "Design",
    "subcategory": "CSS UI Generators",
    "component": "design-css-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M5.25 7.5A2.25 2.25 0 0 1 7.5 5.25h9a2.25 2.25 0 0 1 2.25 2.25v9a2.25 2.25 0 0 1-2.25 2.25h-9a2.25 2.25 0 0 1-2.25-2.25v-9Z\" /></svg>",
    "keywords": ["border radius generator", "css corner radius", "rounded corners"]
  },
  {
    "id": "text-shadow-generator",
    "title": "Text Shadow Generator",
    "description": "Build multi-layered, 3D extruded, and soft CSS text-shadow effects with real-time typography preview.",
    "slug": "text-shadow-generator",
    "category": "Design",
    "subcategory": "CSS UI Generators",
    "component": "design-css-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Z\" /></svg>",
    "keywords": ["text shadow generator", "3d text shadow css", "headline shadow"]
  },
  {
    "id": "glassmorphism-generator",
    "title": "Glassmorphism Generator",
    "description": "Design frosted-glass UI cards using backdrop-filter blur, translucent fill tint, and crisp borders.",
    "slug": "glassmorphism-generator",
    "category": "Design",
    "subcategory": "CSS UI Generators",
    "component": "design-css-studio",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M6.429 9.75 2.25 12l4.179 2.25m0-4.5 5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-4.179 2.25\" /></svg>",
    "keywords": ["glassmorphism generator", "frosted glass css", "backdrop filter blur"]
  },
  {
    "id": "neumorphism-generator",
    "title": "Neumorphism Soft UI Generator",
    "description": "Generate flat, concave, convex, and pressed Soft UI surfaces with automatically balanced dual shadows.",
    "slug": "neumorphism-generator",
    "category": "Design",
    "subcategory": "CSS UI Generators",
    "component": "design-css-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M5.25 7.5A2.25 2.25 0 0 1 7.5 5.25h9a2.25 2.25 0 0 1 2.25 2.25v9a2.25 2.25 0 0 1-2.25 2.25h-9a2.25 2.25 0 0 1-2.25-2.25v-9Z\" /></svg>",
    "keywords": ["neumorphism generator", "soft ui css", "embossed css card"]
  },
  {
    "id": "neo-brutalism-generator",
    "title": "Neo-Brutalism CSS Generator",
    "description": "Build bold high-contrast cards with thick ink borders and crisp zero-blur hard offset shadows.",
    "slug": "neo-brutalism-generator",
    "category": "Design",
    "subcategory": "CSS UI Generators",
    "component": "design-css-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M5.25 7.5A2.25 2.25 0 0 1 7.5 5.25h9a2.25 2.25 0 0 1 2.25 2.25v9a2.25 2.25 0 0 1-2.25 2.25h-9a2.25 2.25 0 0 1-2.25-2.25v-9Z\" /></svg>",
    "keywords": ["neo brutalism css", "hard shadow card", "brutalist ui"]
  },
  {
    "id": "css-button-generator",
    "title": "CSS Button Generator",
    "description": "Create solid, outline, soft-tinted, and neo-brutal CSS buttons with interactive live styling.",
    "slug": "css-button-generator",
    "category": "Design",
    "subcategory": "CSS UI Generators",
    "component": "design-css-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.042 21.672 13.684 16.6m0 0-2.51 2.225.569-9.47 5.227 7.917-3.286-.672ZM12 2.25V4.5m5.834.166-1.591 1.591M20.25 10.5H18M7.757 14.743l-1.59 1.59M6 10.5H3.75m4.007-4.243-1.59-1.59\" /></svg>",
    "keywords": ["css button generator", "button styles css", "ui button builder"]
  },
  {
    "id": "css-blob-generator",
    "title": "CSS Blob Shape Generator",
    "description": "Generate organic smooth CSS blob shapes using 8-value border-radius curves with a one-click randomizer.",
    "slug": "css-blob-generator",
    "category": "Design",
    "subcategory": "CSS UI Generators",
    "component": "design-css-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z\" /></svg>",
    "keywords": ["css blob generator", "organic shape css", "8 value border radius"]
  },
  {
    "id": "css-noise-generator",
    "title": "CSS Noise & Grain Generator",
    "description": "Create lightweight tileable SVG grain textures encoded directly as an inline CSS background-image URI.",
    "slug": "css-noise-generator",
    "category": "Design",
    "subcategory": "CSS UI Generators",
    "component": "design-css-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z\" /></svg>",
    "keywords": ["css noise texture", "svg grain background", "film grain css"]
  },
  {
    "id": "type-scale",
    "title": "Modular Type Scale Calculator",
    "description": "Build harmonic CSS typography scales from Major Second to Golden Ratio with live specimen previews.",
    "slug": "type-scale",
    "category": "Design",
    "subcategory": "Typography & Layout",
    "component": "design-type-layout",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12\" /></svg>",
    "keywords": ["type scale", "typography hierarchy", "modular font scale"]
  },
  {
    "id": "font-pairing",
    "title": "Font Pairing Playground",
    "description": "Preview curated heading and body typeface pairings with editable live sample text and ready CSS.",
    "slug": "font-pairing",
    "category": "Design",
    "subcategory": "Typography & Layout",
    "component": "design-type-layout",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25\" /></svg>",
    "keywords": ["font pairing", "heading body fonts", "typography preview"]
  },
  {
    "id": "font-inspector",
    "title": "Local Font File Preview",
    "description": "Load local .ttf, .otf, .woff, or .woff2 font files safely in the browser to inspect type specimens across sizes.",
    "slug": "font-inspector",
    "category": "Design",
    "subcategory": "Typography & Layout",
    "component": "design-type-layout",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z\" /></svg>",
    "keywords": ["font viewer", "woff2 preview", "ttf inspector"]
  },
  {
    "id": "spacing-calculator",
    "title": "Spacing & PX to REM Calculator",
    "description": "Convert between pixels and rem units and generate a complete CSS spacing token scale.",
    "slug": "spacing-calculator",
    "category": "Design",
    "subcategory": "Typography & Layout",
    "component": "design-type-layout",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5\" /></svg>",
    "keywords": ["px to rem", "spacing scale css", "css design tokens"]
  },
  {
    "id": "responsive-font-calculator",
    "title": "Responsive Font clamp() Calculator",
    "description": "Calculate fluid CSS clamp() font-size expressions that scale smoothly between mobile and desktop viewports.",
    "slug": "responsive-font-calculator",
    "category": "Design",
    "subcategory": "Typography & Layout",
    "component": "design-type-layout",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15\" /></svg>",
    "keywords": ["fluid typography", "css clamp calculator", "responsive font size"]
  },
  {
    "id": "aspect-ratio",
    "title": "Aspect Ratio Calculator",
    "description": "Compute simplified aspect ratios, lock dimensions when resizing, and copy CSS aspect-ratio snippets.",
    "slug": "aspect-ratio",
    "category": "Design",
    "subcategory": "Typography & Layout",
    "component": "design-type-layout",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15\" /></svg>",
    "keywords": ["aspect ratio calculator", "16:9 calculator", "resize proportions"]
  },
  {
    "id": "dpi-calculator",
    "title": "DPI & Print Size Calculator",
    "description": "Convert pixel dimensions into inches and centimeters across 72, 96, 150, 300, and 600 DPI print targets.",
    "slug": "dpi-calculator",
    "category": "Design",
    "subcategory": "Typography & Layout",
    "component": "design-type-layout",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0 1 10.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0 .229 2.523a1.125 1.125 0 0 1-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0 0 21 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 0 0-1.913-.247M6.34 18H5.25A2.25 2.25 0 0 1 3 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 0 1 1.913-.247\" /></svg>",
    "keywords": ["dpi calculator", "pixels to inches", "print size ppi"]
  },
  {
    "id": "svg-tools",
    "title": "SVG Viewer & Safe Preview",
    "description": "Preview SVG markup over checkerboard, light, or dark stages with automatic script sanitization.",
    "slug": "svg-tools",
    "category": "Design",
    "subcategory": "SVG Studio",
    "component": "design-svg-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z\" /></svg>",
    "keywords": ["svg viewer", "preview svg", "safe svg renderer"]
  },
  {
    "id": "svg-optimizer",
    "title": "SVG Optimizer & Minifier",
    "description": "Minify SVG files by stripping editor metadata, comments, excess decimals, and redundant whitespace.",
    "slug": "svg-optimizer",
    "category": "Design",
    "subcategory": "SVG Studio",
    "component": "design-svg-studio",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z\" /></svg>",
    "keywords": ["svg optimizer", "minify svg", "compress svg"]
  },
  {
    "id": "svg-inspector",
    "title": "SVG Inspector & Safety Audit",
    "description": "Inspect SVG viewBox, dimensions, DOM element breakdown, and detect unsafe script tags or event handlers.",
    "slug": "svg-inspector",
    "category": "Design",
    "subcategory": "SVG Studio",
    "component": "design-svg-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z\" /></svg>",
    "keywords": ["svg inspector", "svg viewbox check", "svg security audit"]
  },
  {
    "id": "social-image-maker",
    "title": "Social Image Maker",
    "description": "Create custom social media graphics for Instagram, X, LinkedIn, and YouTube with gradient backdrops and headline overlays.",
    "slug": "social-image-maker",
    "category": "Social",
    "subcategory": "Social Graphics",
    "component": "social-canvas-studio",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z\" /></svg>",
    "keywords": ["social image maker", "social banner generator", "social post graphics"]
  },
  {
    "id": "social-image-resizer",
    "title": "Social Image Resizer",
    "description": "Resize photos cleanly to Instagram, X, LinkedIn, or YouTube platform dimensions with Cover/Contain fit and safe guides.",
    "slug": "social-image-resizer",
    "category": "Social",
    "subcategory": "Social Graphics",
    "component": "social-canvas-studio",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15\" /></svg>",
    "keywords": ["social image resizer", "resize photo for instagram", "social dimensions"]
  },
  {
    "id": "instagram-post-image",
    "title": "Instagram Post Maker (1080×1080)",
    "description": "Design or resize crisp 1080×1080 square Instagram feed posts right in your browser.",
    "slug": "instagram-post-image",
    "category": "Social",
    "subcategory": "Platform Templates",
    "component": "social-canvas-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M5.25 7.5A2.25 2.25 0 0 1 7.5 5.25h9a2.25 2.25 0 0 1 2.25 2.25v9a2.25 2.25 0 0 1-2.25 2.25h-9a2.25 2.25 0 0 1-2.25-2.25v-9Z\" /></svg>",
    "keywords": ["instagram post 1080x1080", "square ig graphic"]
  },
  {
    "id": "instagram-story-image",
    "title": "Instagram Story & Reels Maker (1080×1920)",
    "description": "Create 9:16 vertical 1080×1920 Stories and Reels covers with built-in top and bottom UI safe-zone guides.",
    "slug": "instagram-story-image",
    "category": "Social",
    "subcategory": "Platform Templates",
    "component": "social-canvas-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3\" /></svg>",
    "keywords": ["instagram story size", "1080x1920 story maker", "reels cover"]
  },
  {
    "id": "x-post-image",
    "title": "X / Twitter Post Image (1600×900)",
    "description": "Build 16:9 1600×900 X / Twitter timeline graphics engineered to display without awkward auto-cropping.",
    "slug": "x-post-image",
    "category": "Social",
    "subcategory": "Platform Templates",
    "component": "social-canvas-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909\" /></svg>",
    "keywords": ["x post image", "twitter 1600x900", "social card image"]
  },
  {
    "id": "x-header-image",
    "title": "X / Twitter Header Maker (1500×500)",
    "description": "Design 1500×500 X profile headers with an accurate lower-left avatar cutout overlap preview guide.",
    "slug": "x-header-image",
    "category": "Social",
    "subcategory": "Platform Templates",
    "component": "social-canvas-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6A2.25 2.25 0 0 1 6 3.75h12A2.25 2.25 0 0 1 20.25 6v12A2.25 2.25 0 0 1 18 20.25H6A2.25 2.25 0 0 1 3.75 18V6Z\" /></svg>",
    "keywords": ["twitter header 1500x500", "x banner maker"]
  },
  {
    "id": "linkedin-post-image",
    "title": "LinkedIn Post Image (1200×627)",
    "description": "Create sharp 1200×627 LinkedIn feed images, link cards, and article header graphics.",
    "slug": "linkedin-post-image",
    "category": "Social",
    "subcategory": "Platform Templates",
    "component": "social-canvas-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159\" /></svg>",
    "keywords": ["linkedin post size", "1200x627 graphic"]
  },
  {
    "id": "linkedin-banner-image",
    "title": "LinkedIn Banner Maker (1584×396)",
    "description": "Craft 1584×396 LinkedIn profile background banners with a profile avatar overlap guide.",
    "slug": "linkedin-banner-image",
    "category": "Social",
    "subcategory": "Platform Templates",
    "component": "social-canvas-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6A2.25 2.25 0 0 1 6 3.75h12A2.25 2.25 0 0 1 20.25 6v12A2.25 2.25 0 0 1 18 20.25H6A2.25 2.25 0 0 1 3.75 18V6Z\" /></svg>",
    "keywords": ["linkedin banner 1584x396", "linkedin cover image"]
  },
  {
    "id": "youtube-thumbnail-image",
    "title": "YouTube Thumbnail Maker (1280×720)",
    "description": "Design 1280×720 HD YouTube video thumbnails with headline text and timestamp badge corner guide.",
    "slug": "youtube-thumbnail-image",
    "category": "Social",
    "subcategory": "Platform Templates",
    "component": "social-canvas-studio",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z\" /></svg>",
    "keywords": ["youtube thumbnail maker", "1280x720 thumbnail"]
  },
  {
    "id": "youtube-banner-image",
    "title": "YouTube Channel Banner (2560×1440)",
    "description": "Create 2560×1440 YouTube channel art with an exact 1546×423 cross-device safe zone overlay.",
    "slug": "youtube-banner-image",
    "category": "Social",
    "subcategory": "Platform Templates",
    "component": "social-canvas-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6A2.25 2.25 0 0 1 6 3.75h12A2.25 2.25 0 0 1 20.25 6v12A2.25 2.25 0 0 1 18 20.25H6A2.25 2.25 0 0 1 3.75 18V6Z\" /></svg>",
    "keywords": ["youtube channel art", "2560x1440 banner", "youtube safe area"]
  },
  {
    "id": "profile-picture-maker",
    "title": "Profile Picture & Avatar Maker",
    "description": "Turn any photo into a centered 800×800 square or circular profile avatar with custom backdrop tint.",
    "slug": "profile-picture-maker",
    "category": "Social",
    "subcategory": "Social Graphics",
    "component": "social-canvas-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z\" /></svg>",
    "keywords": ["profile picture maker", "round avatar", "dp maker"]
  },
  {
    "id": "social-character-counter",
    "title": "Social Media Character Counter",
    "description": "Track live character limits simultaneously across X, Instagram, LinkedIn, TikTok, YouTube, Threads, and SEO.",
    "slug": "social-character-counter",
    "category": "Social",
    "subcategory": "Writing & Threads",
    "component": "social-text-studio",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12\" /></svg>",
    "keywords": ["social character counter", "instagram caption limit", "linkedin post length"]
  },
  {
    "id": "caption-formatter",
    "title": "Social Caption Formatter",
    "description": "Clean up post spacing, group hashtags neatly at the bottom, and keep vertical line breaks intact.",
    "slug": "caption-formatter",
    "category": "Social",
    "subcategory": "Writing & Threads",
    "component": "social-text-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12\" /></svg>",
    "keywords": ["instagram caption formatter", "tidy social caption", "clean post spacing"]
  },
  {
    "id": "line-break-formatter",
    "title": "Instagram & LinkedIn Line Break Formatter",
    "description": "Preserve intentional blank paragraph breaks so social apps do not collapse multi-paragraph captions.",
    "slug": "line-break-formatter",
    "category": "Social",
    "subcategory": "Writing & Threads",
    "component": "social-text-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12\" /></svg>",
    "keywords": ["instagram line break", "linkedin spacing", "invisible line break"]
  },
  {
    "id": "hashtag-formatter",
    "title": "Hashtag Formatter",
    "description": "Convert comma-separated keywords and phrases into deduplicated #CamelCase or #lowercase hashtags.",
    "slug": "hashtag-formatter",
    "category": "Social",
    "subcategory": "Writing & Threads",
    "component": "social-text-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M5.25 8.25h15m-16.5 7.5h15m-1.8-13.5-3.9 19.5m-2.1-19.5-3.9 19.5\" /></svg>",
    "keywords": ["hashtag formatter", "camelcase hashtags", "social tags cleaner"]
  },
  {
    "id": "thread-splitter",
    "title": "Thread Splitter",
    "description": "Automatically split long text into numbered posts at word boundaries for X, Bluesky, Threads, or Mastodon.",
    "slug": "thread-splitter",
    "category": "Social",
    "subcategory": "Writing & Threads",
    "component": "social-text-studio",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z\" /></svg>",
    "keywords": ["thread splitter", "tweet thread maker", "bluesky thread splitter"]
  },
  {
    "id": "invoice-generator",
    "title": "Invoice Generator",
    "description": "Create clean itemized invoices with automatic tax, discount, multi-currency totals, and one-click PDF print.",
    "slug": "invoice-generator",
    "category": "Business",
    "subcategory": "Invoices & Documents",
    "component": "business-doc-studio",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z\" /></svg>",
    "keywords": ["invoice generator", "free pdf invoice", "billing template"]
  },
  {
    "id": "receipt-generator",
    "title": "Payment Receipt Generator",
    "description": "Issue clean payment receipts showing payment method, line items, and paid totals ready for PDF export.",
    "slug": "receipt-generator",
    "category": "Business",
    "subcategory": "Invoices & Documents",
    "component": "business-doc-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9 14.25l6-6m4.5-3.493V21.75l-3.75-1.5-3.75 1.5-3.75-1.5-3.75 1.5V4.757c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0c1.1.128 1.907 1.077 1.907 2.185Z\" /></svg>",
    "keywords": ["receipt generator", "payment receipt pdf", "sales receipt"]
  },
  {
    "id": "quote-generator",
    "title": "Quote & Estimate Generator",
    "description": "Build itemized price quotes and project estimates with expiration dates and instant PDF printing.",
    "slug": "quote-generator",
    "category": "Business",
    "subcategory": "Invoices & Documents",
    "component": "business-doc-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z\" /></svg>",
    "keywords": ["quote generator", "estimate maker", "client proposal pdf"]
  },
  {
    "id": "bill-generator",
    "title": "Simple Bill Generator",
    "description": "Create straightforward customer bills for tutoring, small sales, or freelance services in seconds.",
    "slug": "bill-generator",
    "category": "Business",
    "subcategory": "Invoices & Documents",
    "component": "business-doc-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9 14.25l6-6m4.5-3.493V21.75l-3.75-1.5-3.75 1.5-3.75-1.5-3.75 1.5V4.757c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0c1.1.128 1.907 1.077 1.907 2.185Z\" /></svg>",
    "keywords": ["bill generator", "simple customer bill", "printable bill"]
  },
  {
    "id": "expense-report",
    "title": "Expense Report Generator",
    "description": "Log itemized travel, lab, or office expenses and export a formatted reimbursement report PDF.",
    "slug": "expense-report",
    "category": "Business",
    "subcategory": "Invoices & Documents",
    "component": "business-doc-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12\" /></svg>",
    "keywords": ["expense report", "reimbursement form", "expense claim pdf"]
  },
  {
    "id": "packing-slip",
    "title": "Packing Slip Generator",
    "description": "Generate shipment packing slips listing SKUs, quantities, carrier tracking, and delivery addresses without prices.",
    "slug": "packing-slip",
    "category": "Business",
    "subcategory": "Invoices & Documents",
    "component": "business-doc-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9\" /></svg>",
    "keywords": ["packing slip generator", "shipment manifest", "order packing list"]
  },
  {
    "id": "invoice-hours",
    "title": "Timesheet to Invoice",
    "description": "Turn logged work hours and hourly billing rates into a detailed client timesheet invoice PDF.",
    "slug": "invoice-hours",
    "category": "Business",
    "subcategory": "Invoices & Documents",
    "component": "business-doc-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z\" /></svg>",
    "keywords": ["timesheet invoice", "hourly billing invoice", "contractor invoice"]
  },
  {
    "id": "purchase-order",
    "title": "Purchase Order Generator",
    "description": "Create formal purchase orders (POs) with vendor details, delivery deadlines, and itemized unit prices.",
    "slug": "purchase-order",
    "category": "Business",
    "subcategory": "Invoices & Documents",
    "component": "business-doc-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5\" /></svg>",
    "keywords": ["purchase order generator", "po template", "supplier order pdf"]
  },
  {
    "id": "proforma-invoice",
    "title": "Proforma Invoice Generator",
    "description": "Generate preliminary proforma invoices for client approvals, budgeting, or international shipment customs.",
    "slug": "proforma-invoice",
    "category": "Business",
    "subcategory": "Invoices & Documents",
    "component": "business-doc-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5\" /></svg>",
    "keywords": ["proforma invoice", "customs invoice", "preliminary invoice"]
  },
  {
    "id": "credit-note",
    "title": "Credit Note Generator",
    "description": "Issue printable credit notes referencing original invoice numbers for refunds, returns, or billing adjustments.",
    "slug": "credit-note",
    "category": "Business",
    "subcategory": "Invoices & Documents",
    "component": "business-doc-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5\" /></svg>",
    "keywords": ["credit note generator", "refund memo", "invoice credit adjustment"]
  },
  {
    "id": "break-even-calculator",
    "title": "Break-Even Calculator",
    "description": "Calculate break-even unit volume, break-even revenue, contribution margin %, and target profit volume.",
    "slug": "break-even-calculator",
    "category": "Business",
    "subcategory": "Finance & Pricing",
    "component": "business-calc-engine",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z\" /></svg>",
    "keywords": ["break even calculator", "contribution margin", "unit economics"]
  },
  {
    "id": "revenue-calculator",
    "title": "Revenue Growth Calculator",
    "description": "Project monthly recurring revenue (MRR), cumulative sales, and run rate factoring in growth and churn.",
    "slug": "revenue-calculator",
    "category": "Business",
    "subcategory": "Finance & Pricing",
    "component": "business-calc-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941\" /></svg>",
    "keywords": ["revenue projection", "mrr growth calculator", "arr forecast"]
  },
  {
    "id": "commission-calculator",
    "title": "Sales Commission Calculator",
    "description": "Calculate sales commission payout, base salary, bonuses, and effective commission rate.",
    "slug": "commission-calculator",
    "category": "Business",
    "subcategory": "Finance & Pricing",
    "component": "business-calc-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z\" /></svg>",
    "keywords": ["commission calculator", "sales payout", "bonus calculator"]
  },
  {
    "id": "roas-calculator",
    "title": "ROAS Calculator",
    "description": "Calculate Return on Ad Spend, net profit after gross margin, campaign ROI %, and break-even ROAS.",
    "slug": "roas-calculator",
    "category": "Business",
    "subcategory": "Marketing & Ad Metrics",
    "component": "business-calc-engine",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22\" /></svg>",
    "keywords": ["roas calculator", "return on ad spend", "break even roas"]
  },
  {
    "id": "conversion-rate",
    "title": "Conversion Rate Calculator",
    "description": "Compute conversion rate percentage, revenue per visitor, and visitors needed per conversion.",
    "slug": "conversion-rate",
    "category": "Business",
    "subcategory": "Marketing & Ad Metrics",
    "component": "business-calc-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75Z\" /></svg>",
    "keywords": ["conversion rate calculator", "cvr calculator", "ecommerce conversion"]
  },
  {
    "id": "ctr-calculator",
    "title": "CTR (Click-Through Rate) Calculator",
    "description": "Calculate click-through rate percentage and clicks per 1,000 impressions for search and display campaigns.",
    "slug": "ctr-calculator",
    "category": "Business",
    "subcategory": "Marketing & Ad Metrics",
    "component": "business-calc-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.042 21.672 13.684 16.6m0 0-2.51 2.225.569-9.47 5.227 7.917-3.286-.672Z\" /></svg>",
    "keywords": ["ctr calculator", "click through rate", "ad impressions clicks"]
  },
  {
    "id": "cpm-calculator",
    "title": "CPM Calculator",
    "description": "Calculate cost per thousand impressions (CPM) and impression efficiency per dollar spent.",
    "slug": "cpm-calculator",
    "category": "Business",
    "subcategory": "Marketing & Ad Metrics",
    "component": "business-calc-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0\" /></svg>",
    "keywords": ["cpm calculator", "cost per mille", "ad impression cost"]
  },
  {
    "id": "cpc-calculator",
    "title": "CPC & CPA Calculator",
    "description": "Compute Cost Per Click (CPC), projected conversions, and estimated Cost Per Acquisition (CPA).",
    "slug": "cpc-calculator",
    "category": "Business",
    "subcategory": "Marketing & Ad Metrics",
    "component": "business-calc-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.042 21.672 13.684 16.6m0 0-2.51 2.225.569-9.47 5.227 7.917-3.286-.672Z\" /></svg>",
    "keywords": ["cpc calculator", "cost per click", "cpa marketing"]
  },
  {
    "id": "roi-calculator",
    "title": "ROI & Annualized Return Calculator",
    "description": "Calculate total Return on Investment %, net gain/loss, multiple on capital, and annualized CAGR.",
    "slug": "roi-calculator",
    "category": "Business",
    "subcategory": "Finance & Pricing",
    "component": "business-calc-engine",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22\" /></svg>",
    "keywords": ["roi calculator", "annualized roi", "return on investment"]
  },
  {
    "id": "freelance-rate-calculator",
    "title": "Freelance Hourly & Day Rate Calculator",
    "description": "Compute your target freelance hourly and day rate factoring in overhead costs, taxes, and billable weeks.",
    "slug": "freelance-rate-calculator",
    "category": "Business",
    "subcategory": "Finance & Pricing",
    "component": "business-calc-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z\" /></svg>",
    "keywords": ["freelance rate calculator", "hourly rate consultant", "day rate"]
  },
  {
    "id": "password-generator",
    "title": "Password Generator",
    "description": "Generate cryptographically secure random passwords locally with Shannon entropy calculation and custom character pools.",
    "slug": "password-generator",
    "category": "Security",
    "subcategory": "Passwords & Keys",
    "component": "security-generators",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z\" /></svg>",
    "keywords": ["password generator", "strong random password", "csprng password"]
  },
  {
    "id": "passphrase-generator",
    "title": "Passphrase Generator",
    "description": "Generate memorable multi-word Diceware passphrases with custom separators, capitalization, and bit-entropy readouts.",
    "slug": "passphrase-generator",
    "category": "Security",
    "subcategory": "Passwords & Keys",
    "component": "security-generators",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z\" /></svg>",
    "keywords": ["passphrase generator", "diceware words", "memorable password"]
  },
  {
    "id": "exif-viewer",
    "title": "EXIF & Photo Metadata Viewer",
    "description": "Inspect hidden camera model, timestamps, and GPS location coordinates embedded inside JPEG, PNG, and WebP images.",
    "slug": "exif-viewer",
    "category": "Security",
    "subcategory": "Privacy & Inspection",
    "component": "security-inspectors",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z\" /></svg>",
    "keywords": ["exif viewer", "photo metadata checker", "gps exif lookup"]
  },
  {
    "id": "exif-remover",
    "title": "EXIF & GPS Metadata Remover",
    "description": "Losslessly strip GPS coordinates, camera serials, and EXIF/XMP segments from JPEG and PNG photos before sharing.",
    "slug": "exif-remover",
    "category": "Security",
    "subcategory": "Privacy & Inspection",
    "component": "security-inspectors",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z\" /></svg>",
    "keywords": ["exif remover", "strip gps from photo", "remove image metadata"]
  },
  {
    "id": "jwt-inspect",
    "title": "JWT Token Inspector & HMAC Verifier",
    "description": "Decode JWT headers and claims, inspect expiration timestamps, and verify HS256/HS384/HS512 signatures locally.",
    "slug": "jwt-inspect",
    "category": "Security",
    "subcategory": "Privacy & Inspection",
    "component": "security-inspectors",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z\" /></svg>",
    "keywords": ["jwt inspector", "decode jwt token", "verify jwt hmac"]
  },
  {
    "id": "random-hex",
    "title": "Random Hex Key Generator",
    "description": "Generate cryptographically random hexadecimal strings from 64-bit to 512-bit lengths with optional delimiters.",
    "slug": "random-hex",
    "category": "Security",
    "subcategory": "Passwords & Keys",
    "component": "security-generators",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5\" /></svg>",
    "keywords": ["random hex generator", "256 bit hex key", "api key hex"]
  },
  {
    "id": "random-base64",
    "title": "Random Base64 & Secret Key Generator",
    "description": "Generate secure random bytes formatted as Base64URL, standard Base64, or Hex for JWT secrets and API tokens.",
    "slug": "random-base64",
    "category": "Security",
    "subcategory": "Passwords & Keys",
    "component": "security-generators",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z\" /></svg>",
    "keywords": ["random base64 key", "secret key generator", "jwt secret generator"]
  },
  {
    "id": "pin-generator",
    "title": "Random PIN Generator",
    "description": "Create secure 4-to-12 digit PINs with options to prevent repeating digits or sequential number runs.",
    "slug": "pin-generator",
    "category": "Security",
    "subcategory": "Passwords & Keys",
    "component": "security-generators",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z\" /></svg>",
    "keywords": ["pin generator", "random 6 digit pin", "secure pin code"]
  },
  {
    "id": "file-inspector",
    "title": "File Inspector & Hex Viewer",
    "description": "Inspect true magic-byte file type, SHA-256 checksum, extension consistency, and 256-byte hex/ASCII headers locally.",
    "slug": "file-inspector",
    "category": "Files",
    "subcategory": "Inspection & Hashing",
    "component": "file-inspector-engine",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m5.231 13.481L15 17.25m-4.5-15H5.625c-.621 0-1.125.504-1.125 1.125v16.5c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z\" /></svg>",
    "keywords": ["file inspector", "hex dump viewer", "sha256 file hash"]
  },
  {
    "id": "zip-tool",
    "title": "ZIP Archive Extractor",
    "description": "Browse `.zip` archive entries, preview text files inside, and extract individual files locally without uploading.",
    "slug": "zip-tool",
    "category": "Files",
    "subcategory": "ZIP Archives",
    "component": "file-zip-studio",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z\" /></svg>",
    "keywords": ["zip extractor", "unzip online", "extract zip browser"]
  },
  {
    "id": "zip-create",
    "title": "ZIP Archive Creator",
    "description": "Bundle multiple files or entire folders cleanly into a compressed `.zip` archive inside your browser.",
    "slug": "zip-create",
    "category": "Files",
    "subcategory": "ZIP Archives",
    "component": "file-zip-studio",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0-3-3m3 3 3-3M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z\" /></svg>",
    "keywords": ["create zip online", "zip files browser", "compress folder to zip"]
  },
  {
    "id": "file-type-detector",
    "title": "File Type & Magic Byte Detector",
    "description": "Identify a file's authentic binary format by magic bytes and flag mismatched or spoofed filename extensions.",
    "slug": "file-type-detector",
    "category": "Files",
    "subcategory": "Inspection & Hashing",
    "component": "file-inspector-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z\" /></svg>",
    "keywords": ["file type detector", "magic bytes checker", "extension mismatch"]
  },
  {
    "id": "file-size-analyzer",
    "title": "File & Folder Size Analyzer",
    "description": "Rank dropped files or entire directories by byte size and percentage share to spot large assets quickly.",
    "slug": "file-size-analyzer",
    "category": "Files",
    "subcategory": "Inspection & Hashing",
    "component": "file-inspector-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75Z\" /></svg>",
    "keywords": ["file size analyzer", "folder disk usage", "largest files"]
  },
  {
    "id": "batch-rename",
    "title": "Batch File Renamer",
    "description": "Rename multiple files using prefixes, suffixes, text replacement, casing, and sequential numbering, then export as ZIP.",
    "slug": "batch-rename",
    "category": "Files",
    "subcategory": "ZIP Archives",
    "component": "file-zip-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Z\" /></svg>",
    "keywords": ["batch file rename", "bulk rename zip", "sequential rename"]
  },
  {
    "id": "duplicate-files",
    "title": "Duplicate File Finder",
    "description": "Group exact duplicate files by SHA-256 content hash across folders regardless of filename.",
    "slug": "duplicate-files",
    "category": "Files",
    "subcategory": "Inspection & Hashing",
    "component": "file-inspector-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75\" /></svg>",
    "keywords": ["duplicate file finder", "find identical files", "sha256 duplicates"]
  },
  {
    "id": "file-compare",
    "title": "Binary File Compare",
    "description": "Compare two files byte by byte, verify matching SHA-256 checksums, and pinpoint the first differing byte offset.",
    "slug": "file-compare",
    "category": "Files",
    "subcategory": "Inspection & Hashing",
    "component": "file-inspector-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5\" /></svg>",
    "keywords": ["binary file compare", "compare checksums", "diff binary files"]
  },
  {
    "id": "folder-inspector",
    "title": "Folder Content Overview",
    "description": "Count files and summarize storage bytes grouped by category across any dropped directory or batch of files.",
    "slug": "folder-inspector",
    "category": "Files",
    "subcategory": "Inspection & Hashing",
    "component": "file-inspector-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z\" /></svg>",
    "keywords": ["folder overview", "directory file breakdown", "count files by type"]
  },
  {
    "id": "zip-browser",
    "title": "ZIP Archive Browser",
    "description": "Search and filter inside `.zip` archives, inspect file paths and compression ratios, and preview text without full extraction.",
    "slug": "zip-browser",
    "category": "Files",
    "subcategory": "ZIP Archives",
    "component": "file-zip-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z\" /></svg>",
    "keywords": ["zip browser", "inspect zip contents", "search inside zip"]
  },
  {
    "id": "encrypt-file",
    "title": "Encrypt File (AES-256-GCM)",
    "description": "Lock any file and its original filename with a passphrase locally using PBKDF2-SHA256 + AES-256-GCM.",
    "slug": "encrypt-file",
    "category": "Files",
    "subcategory": "File Security",
    "component": "file-crypto-engine",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z\" /></svg>",
    "keywords": ["encrypt file browser", "aes 256 gcm file", "password protect file"]
  },
  {
    "id": "decrypt-file",
    "title": "Decrypt File (.enc)",
    "description": "Decrypt `.enc` archives locked with Encrypt File inside your browser and restore the exact original file.",
    "slug": "decrypt-file",
    "category": "Files",
    "subcategory": "File Security",
    "component": "file-crypto-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M13.5 10.5V6.75a4.5 4.5 0 1 1 9 0v3.75M3.75 21.75h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H3.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z\" /></svg>",
    "keywords": ["decrypt enc file", "unlock encrypted file", "aes file decryptor"]
  },
  {
    "id": "regex-tester",
    "title": "Regex Tester",
    "description": "Test regular expressions live with highlighted matches, capture groups, flags, and replacement previews.",
    "slug": "regex-tester",
    "category": "Developer",
    "subcategory": "Regex & Matching",
    "component": "dev-regex-studio",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5\" /></svg>",
    "keywords": ["regex tester", "regular expression playground", "match capture groups"]
  },
  {
    "id": "regex-library",
    "title": "Regex Patterns Library",
    "description": "Browse ready-to-use regex patterns for emails, URLs, ISO dates, IPv4, UUIDs, SemVer, and Markdown links.",
    "slug": "regex-library",
    "category": "Developer",
    "subcategory": "Regex & Matching",
    "component": "dev-regex-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25\" /></svg>",
    "keywords": ["regex library", "common regex patterns", "email regex"]
  },
  {
    "id": "regex-escape",
    "title": "Regex Escape",
    "description": "Escape regex metacharacters so arbitrary user strings match literally inside regular expressions.",
    "slug": "regex-escape",
    "category": "Developer",
    "subcategory": "Regex & Matching",
    "component": "dev-regex-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5\" /></svg>",
    "keywords": ["regex escape", "escape regexp special chars"]
  },
  {
    "id": "regex-splitter",
    "title": "Regex Splitter",
    "description": "Split multi-line text or messy lists into clean indexed tokens using any custom regex separator.",
    "slug": "regex-splitter",
    "category": "Developer",
    "subcategory": "Regex & Matching",
    "component": "dev-regex-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5\" /></svg>",
    "keywords": ["regex split", "split text pattern"]
  },
  {
    "id": "regex-match-extractor",
    "title": "Regex Match Extractor",
    "description": "Extract every matching substring across text into a clean line-by-line list ready to copy.",
    "slug": "regex-match-extractor",
    "category": "Developer",
    "subcategory": "Regex & Matching",
    "component": "dev-regex-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z\" /></svg>",
    "keywords": ["regex extractor", "extract regex matches"]
  },
  {
    "id": "diff-checker",
    "title": "Code & Text Diff Checker",
    "description": "Compare code, configs, or JSON side by side with additions, deletions, and whitespace options.",
    "slug": "diff-checker",
    "category": "Developer",
    "subcategory": "Code & Formatting",
    "component": "text-diff-engine",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5\" /></svg>",
    "keywords": ["diff checker", "compare code side by side", "line diff"]
  },
  {
    "id": "jwt-decoder",
    "title": "JWT Decoder & HMAC Verifier",
    "description": "Decode JWT headers and claims, inspect expiry timestamps, and verify HMAC signatures locally.",
    "slug": "jwt-decoder",
    "category": "Developer",
    "subcategory": "Crypto, Keys & IDs",
    "component": "security-inspectors",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499\" /></svg>",
    "keywords": ["jwt decoder", "parse jwt", "verify jwt"]
  },
  {
    "id": "base64",
    "title": "Base64 Encoder",
    "description": "Encode UTF-8 text or binary files into Base64, URL-safe Base64, or ready Data URLs.",
    "slug": "base64",
    "category": "Developer",
    "subcategory": "Encoders & Ciphers",
    "component": "dev-encoding-studio",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5\" /></svg>",
    "keywords": ["base64 encoder", "file to base64", "data url"]
  },
  {
    "id": "base64-decode",
    "title": "Base64 Decoder",
    "description": "Decode standard Base64, URL-safe Base64, and Data URLs cleanly back to UTF-8 text.",
    "slug": "base64-decode",
    "category": "Developer",
    "subcategory": "Encoders & Ciphers",
    "component": "dev-encoding-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5\" /></svg>",
    "keywords": ["base64 decoder", "decode base64 utf8"]
  },
  {
    "id": "url-encoder",
    "title": "URL Percent Encoder",
    "description": "Percent-encode special characters, spaces, and parameters cleanly with encodeURIComponent.",
    "slug": "url-encoder",
    "category": "Developer",
    "subcategory": "Encoders & Ciphers",
    "component": "dev-encoding-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757\" /></svg>",
    "keywords": ["url encoder", "percent encode"]
  },
  {
    "id": "url-decoder",
    "title": "URL Percent Decoder",
    "description": "Decode percent-encoded URLs and query string values back to readable text.",
    "slug": "url-decoder",
    "category": "Developer",
    "subcategory": "Encoders & Ciphers",
    "component": "dev-encoding-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757\" /></svg>",
    "keywords": ["url decoder", "decodeuricomponent"]
  },
  {
    "id": "html-entities",
    "title": "HTML Entity Encoder",
    "description": "Escape reserved HTML characters like <, >, &, quotes, and apostrophes safely into HTML entities.",
    "slug": "html-entities",
    "category": "Developer",
    "subcategory": "Encoders & Ciphers",
    "component": "dev-encoding-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5\" /></svg>",
    "keywords": ["html entity encoder", "escape html"]
  },
  {
    "id": "html-decode",
    "title": "HTML Entity Decoder",
    "description": "Decode named, decimal, and hexadecimal HTML entities (&amp;, &#39;, &#x27;) back to plain characters.",
    "slug": "html-decode",
    "category": "Developer",
    "subcategory": "Encoders & Ciphers",
    "component": "dev-encoding-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5\" /></svg>",
    "keywords": ["html entity decoder", "unescape html"]
  },
  {
    "id": "hash-generator",
    "title": "Hash & HMAC Generator",
    "description": "Compute SHA-1, SHA-256, SHA-384, SHA-512 digests and optional HMAC signatures via Web Crypto.",
    "slug": "hash-generator",
    "category": "Developer",
    "subcategory": "Crypto, Keys & IDs",
    "component": "dev-crypto-ids-studio",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z\" /></svg>",
    "keywords": ["sha256 generator", "hmac sha256", "hash generator"]
  },
  {
    "id": "uuid-generator",
    "title": "UUID v4 & v7 Generator",
    "description": "Generate random UUID v4 and time-ordered RFC 9562 UUID v7 identifiers in batches.",
    "slug": "uuid-generator",
    "category": "Developer",
    "subcategory": "Crypto, Keys & IDs",
    "component": "dev-crypto-ids-studio",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912\" /></svg>",
    "keywords": ["uuid generator", "uuid v7", "guid maker"]
  },
  {
    "id": "nanoid-generator",
    "title": "Nano ID Generator",
    "description": "Generate compact URL-safe Nano IDs with customizable length and custom character alphabets.",
    "slug": "nanoid-generator",
    "category": "Developer",
    "subcategory": "Crypto, Keys & IDs",
    "component": "dev-crypto-ids-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912\" /></svg>",
    "keywords": ["nanoid generator", "short id generator"]
  },
  {
    "id": "timestamp-converter",
    "title": "Unix Timestamp Converter",
    "description": "Convert between Unix epoch timestamps (seconds or milliseconds), ISO 8601, UTC, and local dates.",
    "slug": "timestamp-converter",
    "category": "Developer",
    "subcategory": "Git, SemVer & Time",
    "component": "dev-git-semver-time",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z\" /></svg>",
    "keywords": ["timestamp converter", "epoch to iso", "unix time"]
  },
  {
    "id": "sql-formatter",
    "title": "SQL Formatter",
    "description": "Beautify SQL queries with structured clause breaks and readable indentation.",
    "slug": "sql-formatter",
    "category": "Developer",
    "subcategory": "Code & Formatting",
    "component": "dev-code-format-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375\" /></svg>",
    "keywords": ["sql formatter", "pretty print sql"]
  },
  {
    "id": "sql-minifier",
    "title": "SQL Minifier",
    "description": "Strip comments and collapse SQL queries cleanly onto a single compact line.",
    "slug": "sql-minifier",
    "category": "Developer",
    "subcategory": "Code & Formatting",
    "component": "dev-code-format-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375\" /></svg>",
    "keywords": ["sql minifier", "compress sql"]
  },
  {
    "id": "yaml-formatter",
    "title": "YAML Formatter & JSON Converter",
    "description": "Validate YAML indentation, convert YAML cleanly to JSON, and export back to normalized YAML.",
    "slug": "yaml-formatter",
    "category": "Developer",
    "subcategory": "Code & Formatting",
    "component": "json-studio-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5\" /></svg>",
    "keywords": ["yaml formatter", "yaml validator", "yaml to json"]
  },
  {
    "id": "xml-formatter",
    "title": "XML Formatter",
    "description": "Indent and pretty-print raw or minified XML markup into a clean readable hierarchy.",
    "slug": "xml-formatter",
    "category": "Developer",
    "subcategory": "Code & Formatting",
    "component": "dev-code-format-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5\" /></svg>",
    "keywords": ["xml formatter", "pretty xml"]
  },
  {
    "id": "xml-validator",
    "title": "XML Validator",
    "description": "Validate XML syntax compliance and report root tag structure and parsing diagnostics.",
    "slug": "xml-validator",
    "category": "Developer",
    "subcategory": "Code & Formatting",
    "component": "dev-code-format-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z\" /></svg>",
    "keywords": ["xml validator", "check xml syntax"]
  },
  {
    "id": "cron-helper",
    "title": "Cron Expression Helper",
    "description": "Explain 5-field cron schedules in plain English and calculate the next 6 upcoming run timestamps.",
    "slug": "cron-helper",
    "category": "Developer",
    "subcategory": "Git, SemVer & Time",
    "component": "dev-git-semver-time",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z\" /></svg>",
    "keywords": ["cron expression parser", "cron schedule next runs"]
  },
  {
    "id": "http-status",
    "title": "HTTP Status Codes Reference",
    "description": "Searchable reference of 2xx, 3xx, 4xx, and 5xx HTTP status codes with meanings and typical usage.",
    "slug": "http-status",
    "category": "Developer",
    "subcategory": "References & Inspectors",
    "component": "dev-net-sys-ref",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292\" /></svg>",
    "keywords": ["http status codes", "404 422 502 reference"]
  },
  {
    "id": "mime-lookup",
    "title": "MIME Type Lookup",
    "description": "Look up MIME media types for common web, image, archive, font, and document file extensions.",
    "slug": "mime-lookup",
    "category": "Developer",
    "subcategory": "References & Inspectors",
    "component": "dev-net-sys-ref",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z\" /></svg>",
    "keywords": ["mime type lookup", "content type extension"]
  },
  {
    "id": "user-agent",
    "title": "User-Agent Inspector",
    "description": "Parse any User-Agent string to identify browser family, operating system, and device class.",
    "slug": "user-agent",
    "category": "Developer",
    "subcategory": "References & Inspectors",
    "component": "dev-net-sys-ref",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25\" /></svg>",
    "keywords": ["user agent parser", "detect browser ua"]
  },
  {
    "id": "browser-info",
    "title": "Browser Capabilities & Info",
    "description": "Inspect viewport dimensions, device pixel ratio, timezone, logical CPU cores, and Web API support.",
    "slug": "browser-info",
    "category": "Developer",
    "subcategory": "References & Inspectors",
    "component": "dev-net-sys-ref",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25\" /></svg>",
    "keywords": ["browser info", "viewport size", "device pixel ratio"]
  },
  {
    "id": "keyboard-tester",
    "title": "Keyboard Event Inspector",
    "description": "Press any key to inspect JavaScript event.key, event.code, legacy keyCode, and active modifiers live.",
    "slug": "keyboard-tester",
    "category": "Developer",
    "subcategory": "References & Inspectors",
    "component": "dev-net-sys-ref",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9\" /></svg>",
    "keywords": ["keyboard event tester", "key code finder", "event.code"]
  },
  {
    "id": "hex-encoder",
    "title": "Text to Hex Encoder",
    "description": "Encode UTF-8 text into space-delimited hexadecimal byte sequences.",
    "slug": "hex-encoder",
    "category": "Developer",
    "subcategory": "Encoders & Ciphers",
    "component": "dev-encoding-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25\" /></svg>",
    "keywords": ["text to hex", "hex encoder"]
  },
  {
    "id": "hex-decoder",
    "title": "Hex to Text Decoder",
    "description": "Decode space-separated or raw hexadecimal byte strings back into UTF-8 text.",
    "slug": "hex-decoder",
    "category": "Developer",
    "subcategory": "Encoders & Ciphers",
    "component": "dev-encoding-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25\" /></svg>",
    "keywords": ["hex decoder", "hex to ascii"]
  },
  {
    "id": "binary-converter",
    "title": "Text ⇄ Binary Converter",
    "description": "Encode text into 8-bit UTF-8 binary bytes or decode binary byte groups back to text.",
    "slug": "binary-converter",
    "category": "Developer",
    "subcategory": "Encoders & Ciphers",
    "component": "dev-encoding-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25\" /></svg>",
    "keywords": ["text to binary", "binary translator"]
  },
  {
    "id": "octal-converter",
    "title": "Text ⇄ Octal Converter",
    "description": "Convert text characters into base-8 octal byte representations and decode octal strings back.",
    "slug": "octal-converter",
    "category": "Developer",
    "subcategory": "Encoders & Ciphers",
    "component": "dev-encoding-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25\" /></svg>",
    "keywords": ["text to octal", "octal decoder"]
  },
  {
    "id": "unicode-converter",
    "title": "Unicode Escape Converter",
    "description": "Convert Unicode text to JavaScript \\uXXXX / \\u{X} escapes and decode escaped sequences back.",
    "slug": "unicode-converter",
    "category": "Developer",
    "subcategory": "Encoders & Ciphers",
    "component": "dev-encoding-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25\" /></svg>",
    "keywords": ["unicode escape", "js unicode converter"]
  },
  {
    "id": "code-point-converter",
    "title": "Unicode Code Point Converter",
    "description": "Convert characters to U+XXXX Unicode code point notation and back.",
    "slug": "code-point-converter",
    "category": "Developer",
    "subcategory": "Encoders & Ciphers",
    "component": "dev-encoding-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25\" /></svg>",
    "keywords": ["code point converter", "u+ notation"]
  },
  {
    "id": "base32-encoder",
    "title": "Base32 Encode / Decode",
    "description": "Encode or decode RFC 4648 Base32 strings commonly used for 2FA TOTP secrets.",
    "slug": "base32-encoder",
    "category": "Developer",
    "subcategory": "Encoders & Ciphers",
    "component": "dev-encoding-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25\" /></svg>",
    "keywords": ["base32 encoder", "base32 decoder", "rfc 4648"]
  },
  {
    "id": "rot13",
    "title": "ROT13 Cipher",
    "description": "Apply or reverse the symmetric 13-letter Caesar rotation cipher instantly.",
    "slug": "rot13",
    "category": "Developer",
    "subcategory": "Encoders & Ciphers",
    "component": "dev-encoding-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992\" /></svg>",
    "keywords": ["rot13", "caesar cipher"]
  },
  {
    "id": "morse-code",
    "title": "Morse Code Translator",
    "description": "Translate plain text into International Morse Code dots/dashes and decode Morse back to text.",
    "slug": "morse-code",
    "category": "Developer",
    "subcategory": "Encoders & Ciphers",
    "component": "dev-encoding-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12\" /></svg>",
    "keywords": ["morse code translator", "dots and dashes"]
  },
  {
    "id": "unicode-inspector",
    "title": "Unicode Character Inspector",
    "description": "Inspect code point, decimal value, and exact UTF-8 byte sequences for every character in a string.",
    "slug": "unicode-inspector",
    "category": "Developer",
    "subcategory": "Encoders & Ciphers",
    "component": "dev-encoding-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z\" /></svg>",
    "keywords": ["unicode inspector", "utf8 bytes", "inspect emoji"]
  },
  {
    "id": "url-parser",
    "title": "URL Parser & Breakdown",
    "description": "Split any URL into protocol, hostname, port, pathname, hash fragment, and decoded query parameters.",
    "slug": "url-parser",
    "category": "Developer",
    "subcategory": "URL, HTTP & API",
    "component": "dev-url-http-studio",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757\" /></svg>",
    "keywords": ["url parser", "parse url query string"]
  },
  {
    "id": "url-cleaner",
    "title": "URL Tracking Cleaner",
    "description": "Remove utm_*, fbclid, gclid, msclkid, and tracking query parameters from shared URLs.",
    "slug": "url-cleaner",
    "category": "Developer",
    "subcategory": "URL, HTTP & API",
    "component": "dev-url-http-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757\" /></svg>",
    "keywords": ["url cleaner", "strip fbclid gclid", "clean link"]
  },
  {
    "id": "utm-cleaner",
    "title": "UTM Parameter Remover",
    "description": "Strip utm_source, utm_medium, and campaign tracking tags cleanly while preserving functional parameters.",
    "slug": "utm-cleaner",
    "category": "Developer",
    "subcategory": "URL, HTTP & API",
    "component": "dev-url-http-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5\" /></svg>",
    "keywords": ["utm cleaner", "remove utm tags"]
  },
  {
    "id": "query-string-builder",
    "title": "Query String Builder",
    "description": "Construct properly percent-encoded URL query strings interactively with key/value inputs.",
    "slug": "query-string-builder",
    "category": "Developer",
    "subcategory": "URL, HTTP & API",
    "component": "dev-url-http-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5\" /></svg>",
    "keywords": ["query string builder", "url param editor"]
  },
  {
    "id": "query-string-parser",
    "title": "Query String Parser",
    "description": "Extract and decode every query parameter key and value from any URL.",
    "slug": "query-string-parser",
    "category": "Developer",
    "subcategory": "URL, HTTP & API",
    "component": "dev-url-http-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5\" /></svg>",
    "keywords": ["query string parser", "url parameters"]
  },
  {
    "id": "utm-builder",
    "title": "UTM Campaign URL Builder",
    "description": "Build tracked campaign links with utm_source, utm_medium, and utm_campaign parameters.",
    "slug": "utm-builder",
    "category": "Developer",
    "subcategory": "URL, HTTP & API",
    "component": "dev-url-http-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5\" /></svg>",
    "keywords": ["utm builder", "campaign link generator"]
  },
  {
    "id": "http-client",
    "title": "Browser HTTP API Client",
    "description": "Send live GET, POST, PUT, PATCH, and DELETE requests with custom headers and inspect formatted JSON responses.",
    "slug": "http-client",
    "category": "Developer",
    "subcategory": "URL, HTTP & API",
    "component": "dev-url-http-studio",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5\" /></svg>",
    "keywords": ["http client browser", "rest api tester", "fetch tester"]
  },
  {
    "id": "curl-converter",
    "title": "cURL Code Converter",
    "description": "Convert cURL shell commands into JavaScript fetch(), Axios, Python requests, Go net/http, PHP, or HTTPie.",
    "slug": "curl-converter",
    "category": "Developer",
    "subcategory": "URL, HTTP & API",
    "component": "dev-url-http-studio",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5\" /></svg>",
    "keywords": ["curl converter", "curl to fetch", "curl to python"]
  },
  {
    "id": "curl-generator",
    "title": "cURL Command Generator",
    "description": "Build valid copy-paste cURL CLI commands with HTTP method, headers, and request body.",
    "slug": "curl-generator",
    "category": "Developer",
    "subcategory": "URL, HTTP & API",
    "component": "dev-url-http-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m6.75 7.5 3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0 0 21 18V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6v12a2.25 2.25 0 0 0 2.25 2.25Z\" /></svg>",
    "keywords": ["curl generator", "build curl command"]
  },
  {
    "id": "fetch-generator",
    "title": "fetch() Code Generator",
    "description": "Generate clean async JavaScript fetch() request boilerplate for any API endpoint.",
    "slug": "fetch-generator",
    "category": "Developer",
    "subcategory": "URL, HTTP & API",
    "component": "dev-url-http-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25\" /></svg>",
    "keywords": ["fetch generator", "js fetch code"]
  },
  {
    "id": "axios-generator",
    "title": "Axios Request Generator",
    "description": "Generate Axios client request snippets from method, URL, headers, and JSON body.",
    "slug": "axios-generator",
    "category": "Developer",
    "subcategory": "URL, HTTP & API",
    "component": "dev-url-http-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25\" /></svg>",
    "keywords": ["axios generator", "axios request builder"]
  },
  {
    "id": "httpie-generator",
    "title": "HTTPie Command Generator",
    "description": "Generate clean HTTPie CLI commands from HTTP request parameters.",
    "slug": "httpie-generator",
    "category": "Developer",
    "subcategory": "URL, HTTP & API",
    "component": "dev-url-http-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m6.75 7.5 3 2.25-3 2.25m4.5 0h3\" /></svg>",
    "keywords": ["httpie generator", "httpie cli"]
  },
  {
    "id": "http-headers-reference",
    "title": "HTTP Headers Reference",
    "description": "Searchable quick reference explaining common HTTP request, response, caching, and security headers.",
    "slug": "http-headers-reference",
    "category": "Developer",
    "subcategory": "References & Inspectors",
    "component": "dev-net-sys-ref",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25\" /></svg>",
    "keywords": ["http headers reference", "cors csp cache control"]
  },
  {
    "id": "git-commands",
    "title": "Git Commands & Undo Reference",
    "description": "Quick searchable cheat sheet of everyday Git branching, staging, stashing, and undo commands.",
    "slug": "git-commands",
    "category": "Developer",
    "subcategory": "References & Inspectors",
    "component": "dev-net-sys-ref",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m6.75 7.5 3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5\" /></svg>",
    "keywords": ["git commands cheat sheet", "git reset undo"]
  },
  {
    "id": "ascii-table",
    "title": "ASCII Reference Table",
    "description": "Complete printable ASCII table (32–126) with Decimal, Hexadecimal, Binary, and character symbols.",
    "slug": "ascii-table",
    "category": "Developer",
    "subcategory": "References & Inspectors",
    "component": "dev-net-sys-ref",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.375 19.5h17.25m-17.25 0V5.625\" /></svg>",
    "keywords": ["ascii table", "ascii hex chart"]
  },
  {
    "id": "gitignore-generator",
    "title": ".gitignore Generator",
    "description": "Combine clean .gitignore rules for Node, Python, Astro, Next.js, Rust, Go, VS Code, macOS, and Windows.",
    "slug": "gitignore-generator",
    "category": "Developer",
    "subcategory": "Git, SemVer & Time",
    "component": "dev-git-semver-time",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5\" /></svg>",
    "keywords": ["gitignore generator", "node python gitignore"]
  },
  {
    "id": "conventional-commit",
    "title": "Conventional Commit Builder",
    "description": "Compose structured feat/fix/docs Conventional Commits messages with scopes and breaking change markers.",
    "slug": "conventional-commit",
    "category": "Developer",
    "subcategory": "Git, SemVer & Time",
    "component": "dev-git-semver-time",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m6.75 7.5 3 2.25-3 2.25m4.5 0h3\" /></svg>",
    "keywords": ["conventional commits", "commit message generator"]
  },
  {
    "id": "git-branch-name",
    "title": "Git Branch Name Generator",
    "description": "Turn issue ticket numbers and task descriptions into clean lowercase kebab-case Git branch names.",
    "slug": "git-branch-name",
    "category": "Developer",
    "subcategory": "Git, SemVer & Time",
    "component": "dev-git-semver-time",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m6.75 7.5 3 2.25-3 2.25m4.5 0h3\" /></svg>",
    "keywords": ["git branch name", "slug branch generator"]
  },
  {
    "id": "semver-calculator",
    "title": "SemVer Range & Bump Calculator",
    "description": "Inspect Semantic Versioning bumps (patch/minor/major) and verify npm ^ / ~ version ranges.",
    "slug": "semver-calculator",
    "category": "Developer",
    "subcategory": "Git, SemVer & Time",
    "component": "dev-git-semver-time",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.75 15.75V18m-7.5-6.75h.008v.008H8.25v-.008Z\" /></svg>",
    "keywords": ["semver calculator", "npm version range checker"]
  },
  {
    "id": "semver-parser",
    "title": "SemVer Parser",
    "description": "Parse Semantic Version strings into major, minor, patch, pre-release, and build metadata fields.",
    "slug": "semver-parser",
    "category": "Developer",
    "subcategory": "Git, SemVer & Time",
    "component": "dev-git-semver-time",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25\" /></svg>",
    "keywords": ["semver parser", "parse version string"]
  },
  {
    "id": "github-url-parser",
    "title": "GitHub URL Parser",
    "description": "Extract owner, repository, branch, file path, raw URL, clone URL, and ZIP archive link from GitHub URLs.",
    "slug": "github-url-parser",
    "category": "Developer",
    "subcategory": "Git, SemVer & Time",
    "component": "dev-git-semver-time",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5\" /></svg>",
    "keywords": ["github url parser", "raw github url"]
  },
  {
    "id": "sql-insert-generator",
    "title": "SQL INSERT Generator",
    "description": "Convert CSV rows into PostgreSQL, MySQL, or SQLite CREATE TABLE and INSERT INTO statements.",
    "slug": "sql-insert-generator",
    "category": "Developer",
    "subcategory": "Code & Formatting",
    "component": "dev-code-format-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375\" /></svg>",
    "keywords": ["sql insert generator", "batch insert sql"]
  },
  {
    "id": "sql-in-clause",
    "title": "SQL IN (...) Clause Generator",
    "description": "Turn lists of IDs, emails, or values into deduplicated, properly quoted SQL IN (...) predicates.",
    "slug": "sql-in-clause",
    "category": "Developer",
    "subcategory": "Code & Formatting",
    "component": "dev-code-format-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375\" /></svg>",
    "keywords": ["sql in clause", "list to sql in"]
  },
  {
    "id": "mock-json",
    "title": "Mock JSON Generator",
    "description": "Design custom schemas and generate realistic synthetic JSON arrays for testing and API prototyping.",
    "slug": "mock-json",
    "category": "Developer",
    "subcategory": "Code & Formatting",
    "component": "mock-data-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25\" /></svg>",
    "keywords": ["mock json", "fake json records"]
  },
  {
    "id": "html-formatter",
    "title": "HTML Formatter",
    "description": "Format and indent raw HTML snippets cleanly with consistent nesting.",
    "slug": "html-formatter",
    "category": "Developer",
    "subcategory": "Code & Formatting",
    "component": "dev-code-format-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25\" /></svg>",
    "keywords": ["html formatter", "beautify html"]
  },
  {
    "id": "html-minifier",
    "title": "HTML Minifier",
    "description": "Strip HTML comments and collapse redundant inter-tag whitespace cleanly.",
    "slug": "html-minifier",
    "category": "Developer",
    "subcategory": "Code & Formatting",
    "component": "dev-code-format-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25\" /></svg>",
    "keywords": ["html minifier", "compress html"]
  },
  {
    "id": "css-formatter",
    "title": "CSS Formatter",
    "description": "Beautify minified CSS rulesets into clean multi-line property declarations.",
    "slug": "css-formatter",
    "category": "Developer",
    "subcategory": "Code & Formatting",
    "component": "dev-code-format-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25\" /></svg>",
    "keywords": ["css formatter", "beautify css"]
  },
  {
    "id": "css-minifier",
    "title": "CSS Minifier",
    "description": "Minify CSS stylesheets by stripping comments and unnecessary whitespace.",
    "slug": "css-minifier",
    "category": "Developer",
    "subcategory": "Code & Formatting",
    "component": "dev-code-format-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.25 6.75 22.5 12l-5.25 5.25\" /></svg>",
    "keywords": ["css minifier", "compress css"]
  },
  {
    "id": "html-playground",
    "title": "HTML / CSS / JS Sandbox",
    "description": "Write and preview HTML, CSS, and JavaScript live inside an isolated client-side iframe sandbox.",
    "slug": "html-playground",
    "category": "Developer",
    "subcategory": "Playgrounds",
    "component": "dev-playground-studio",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z\" /></svg>",
    "keywords": ["html playground", "live html css preview", "code sandbox"]
  },
  {
    "id": "css-playground",
    "title": "CSS Live Playground",
    "description": "Experiment with CSS rules against live HTML markup in an isolated sandboxed preview.",
    "slug": "css-playground",
    "category": "Developer",
    "subcategory": "Playgrounds",
    "component": "dev-playground-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z\" /></svg>",
    "keywords": ["css playground", "test css live"]
  },
  {
    "id": "javascript-playground",
    "title": "JavaScript Console Playground",
    "description": "Execute JavaScript snippets with captured console output and zero network side effects.",
    "slug": "javascript-playground",
    "category": "Developer",
    "subcategory": "Playgrounds",
    "component": "dev-playground-studio",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m6.75 7.5 3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5\" /></svg>",
    "keywords": ["javascript playground", "run js browser", "js console"]
  },
  {
    "id": "jwt-generator",
    "title": "JWT Signer & Generator",
    "description": "Create and sign HS256, HS384, or HS512 JSON Web Tokens locally using Web Crypto HMAC.",
    "slug": "jwt-generator",
    "category": "Developer",
    "subcategory": "Crypto, Keys & IDs",
    "component": "dev-crypto-ids-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912\" /></svg>",
    "keywords": ["jwt generator", "sign hs256 jwt"]
  },
  {
    "id": "cidr-splitter",
    "title": "IPv4 CIDR Subnet Splitter",
    "description": "Divide a parent IPv4 CIDR network into equal smaller subnets with host ranges and usable counts.",
    "slug": "cidr-splitter",
    "category": "Developer",
    "subcategory": "Networking & Systems",
    "component": "dev-net-sys-ref",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3\" /></svg>",
    "keywords": ["cidr splitter", "divide subnet"]
  },
  {
    "id": "ip-range-to-cidr",
    "title": "IP Range to CIDR Converter",
    "description": "Compute the minimal set of IPv4 CIDR blocks spanning any start and end IP range.",
    "slug": "ip-range-to-cidr",
    "category": "Developer",
    "subcategory": "Networking & Systems",
    "component": "dev-net-sys-ref",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 21a9.004 9.004 0 0 0 8.716-6.747\" /></svg>",
    "keywords": ["ip range to cidr", "cidr aggregation"]
  },
  {
    "id": "ipv6-calculator",
    "title": "IPv6 Expand & Compress Calculator",
    "description": "Compress verbose IPv6 addresses to canonical RFC 5952 notation or expand :: shorthand cleanly.",
    "slug": "ipv6-calculator",
    "category": "Developer",
    "subcategory": "Networking & Systems",
    "component": "dev-net-sys-ref",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 21a9.004 9.004 0 0 0 8.716-6.747\" /></svg>",
    "keywords": ["ipv6 calculator", "compress ipv6", "expand ipv6"]
  },
  {
    "id": "ip-converter",
    "title": "IPv4 Integer / Hex / Binary Converter",
    "description": "Convert dotted IPv4 addresses into 32-bit unsigned integers, hex, binary, and IPv4-mapped IPv6.",
    "slug": "ip-converter",
    "category": "Developer",
    "subcategory": "Networking & Systems",
    "component": "dev-net-sys-ref",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 21a9.004 9.004 0 0 0 8.716-6.747\" /></svg>",
    "keywords": ["ip to integer", "ip hex binary"]
  },
  {
    "id": "chmod-calculator",
    "title": "Unix chmod Permissions Calculator",
    "description": "Toggle owner, group, and public read/write/execute bits to calculate octal mode and symbolic strings.",
    "slug": "chmod-calculator",
    "category": "Developer",
    "subcategory": "Networking & Systems",
    "component": "dev-net-sys-ref",
    "popular": true,
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m6.75 7.5 3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5\" /></svg>",
    "keywords": ["chmod calculator", "unix file permissions", "755 644"]
  },
  {
    "id": "code-to-image",
    "title": "Code to Image Screenshot Studio",
    "description": "Render syntax-styled code blocks onto polished gradient cards and export crisp PNG images for slides.",
    "slug": "code-to-image",
    "category": "Developer",
    "subcategory": "Code & Formatting",
    "component": "dev-code-format-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159\" /></svg>",
    "keywords": ["code to image", "carbon code screenshot"]
  },
  {
    "id": "unix-timestamp",
    "title": "Unix Epoch Live Clock & Converter",
    "description": "Check the current Unix timestamp and convert epoch seconds or milliseconds to ISO and local dates.",
    "slug": "unix-timestamp",
    "category": "Developer",
    "subcategory": "Git, SemVer & Time",
    "component": "dev-git-semver-time",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z\" /></svg>",
    "keywords": ["unix timestamp now", "epoch clock"]
  },
  {
    "id": "camel-case",
    "title": "camelCase Converter",
    "description": "Convert identifiers, headings, and phrases into camelCase.",
    "slug": "camel-case",
    "category": "Developer",
    "subcategory": "Identifier & Case",
    "component": "dev-encoding-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12\" /></svg>",
    "keywords": ["camelcase converter", "variable naming"]
  },
  {
    "id": "pascal-case",
    "title": "PascalCase Converter",
    "description": "Convert identifiers and class names cleanly into PascalCase.",
    "slug": "pascal-case",
    "category": "Developer",
    "subcategory": "Identifier & Case",
    "component": "dev-encoding-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12\" /></svg>",
    "keywords": ["pascalcase converter", "class naming"]
  },
  {
    "id": "snake-case",
    "title": "snake_case Converter",
    "description": "Convert strings and camelCase variables into lowercase snake_case.",
    "slug": "snake-case",
    "category": "Developer",
    "subcategory": "Identifier & Case",
    "component": "dev-encoding-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12\" /></svg>",
    "keywords": ["snake_case converter", "python naming"]
  },
  {
    "id": "kebab-case",
    "title": "kebab-case Converter",
    "description": "Convert phrases and identifiers cleanly into lowercase kebab-case.",
    "slug": "kebab-case",
    "category": "Developer",
    "subcategory": "Identifier & Case",
    "component": "dev-encoding-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12\" /></svg>",
    "keywords": ["kebab-case converter", "css class naming"]
  },
  {
    "id": "slug-generator",
    "title": "URL Slug Generator",
    "description": "Turn article titles and headings into clean lowercase hyphenated URL slugs.",
    "slug": "slug-generator",
    "category": "Developer",
    "subcategory": "Identifier & Case",
    "component": "dev-encoding-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5\" /></svg>",
    "keywords": ["url slug generator", "seo permalink slug"]
  },
  {
    "id": "whitespace-visualizer",
    "title": "Whitespace & Invisible Char Visualizer",
    "description": "Reveal hidden spaces, tabs, line endings, NBSP, and zero-width characters in pasted text.",
    "slug": "whitespace-visualizer",
    "category": "Developer",
    "subcategory": "Encoders & Ciphers",
    "component": "dev-encoding-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178\" /></svg>",
    "keywords": ["whitespace visualizer", "invisible characters", "zero width finder"]
  },
  {
    "id": "constant-case",
    "title": "CONSTANT_CASE Converter",
    "description": "Format environment variables and constants cleanly as UPPERCASE CONSTANT_CASE.",
    "slug": "constant-case",
    "category": "Developer",
    "subcategory": "Identifier & Case",
    "component": "dev-encoding-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12\" /></svg>",
    "keywords": ["constant_case", "env var naming"]
  },
  {
    "id": "dot-case",
    "title": "dot.case Converter",
    "description": "Convert phrases and variable names into lowercase dot.case keys.",
    "slug": "dot-case",
    "category": "Developer",
    "subcategory": "Identifier & Case",
    "component": "dev-encoding-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12\" /></svg>",
    "keywords": ["dot.case converter", "property key case"]
  },
  {
    "id": "path-case",
    "title": "path/case Converter",
    "description": "Convert identifiers or titles into lowercase slash-separated path/case.",
    "slug": "path-case",
    "category": "Developer",
    "subcategory": "Identifier & Case",
    "component": "dev-encoding-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12\" /></svg>",
    "keywords": ["path/case converter", "folder path naming"]
  },
  {
    "id": "lowercase",
    "title": "Lowercase Converter",
    "description": "Transform multi-line text or identifiers cleanly into lowercase.",
    "slug": "lowercase",
    "category": "Developer",
    "subcategory": "Identifier & Case",
    "component": "dev-encoding-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12\" /></svg>",
    "keywords": ["lowercase text", "to lowercase"]
  },
  {
    "id": "uppercase",
    "title": "UPPERCASE Converter",
    "description": "Convert text cleanly into all-caps UPPERCASE.",
    "slug": "uppercase",
    "category": "Developer",
    "subcategory": "Identifier & Case",
    "component": "dev-encoding-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12\" /></svg>",
    "keywords": ["uppercase text", "all caps"]
  },
  {
    "id": "title-case",
    "title": "Title Case Converter",
    "description": "Capitalize every word cleanly into Title Case.",
    "slug": "title-case",
    "category": "Developer",
    "subcategory": "Identifier & Case",
    "component": "dev-encoding-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12\" /></svg>",
    "keywords": ["title case", "capitalize headings"]
  },
  {
    "id": "sentence-case",
    "title": "Sentence case Converter",
    "description": "Normalize all-caps or erratic text cleanly into readable Sentence case.",
    "slug": "sentence-case",
    "category": "Developer",
    "subcategory": "Identifier & Case",
    "component": "dev-encoding-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12\" /></svg>",
    "keywords": ["sentence case", "normalize capitalization"]
  },
  {
    "id": "color-tools",
    "title": "Developer Color Picker & Converter",
    "description": "Pick colors and inspect HEX, RGB, HSL values alongside live foreground/background WCAG contrast.",
    "slug": "color-tools",
    "category": "Developer",
    "subcategory": "Frontend & CSS Units",
    "component": "dev-net-sys-ref",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M4.098 19.902a3.75 3.75 0 0 0 5.304 0l6.401-6.402\" /></svg>",
    "keywords": ["color picker hex rgb hsl", "dev color converter"]
  },
  {
    "id": "contrast-checker",
    "title": "WCAG Color Contrast Checker",
    "description": "Check exact WCAG 2 AA and AAA accessibility contrast ratios between foreground and background colors.",
    "slug": "contrast-checker",
    "category": "Developer",
    "subcategory": "Frontend & CSS Units",
    "component": "dev-net-sys-ref",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5\" /></svg>",
    "keywords": ["wcag contrast checker", "aa aaa ratio"]
  },
  {
    "id": "clamp-generator",
    "title": "CSS clamp() Fluid Generator",
    "description": "Calculate CSS clamp() viewport-scaled font sizes and spacing values with a live width slider.",
    "slug": "clamp-generator",
    "category": "Developer",
    "subcategory": "Frontend & CSS Units",
    "component": "design-type-layout",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9\" /></svg>",
    "keywords": ["css clamp generator", "fluid typography css"]
  },
  {
    "id": "hex-viewer",
    "title": "Binary Hex Viewer",
    "description": "Inspect raw file headers in 256-byte hexadecimal and ASCII columns with SHA-256 checksum.",
    "slug": "hex-viewer",
    "category": "Developer",
    "subcategory": "References & Inspectors",
    "component": "file-inspector-engine",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5\" /></svg>",
    "keywords": ["hex viewer", "binary hex dump"]
  },
  {
    "id": "px-to-rem",
    "title": "px ⇄ rem / em Converter",
    "description": "Convert pixels cleanly into rem/em values using any configurable root font size.",
    "slug": "px-to-rem",
    "category": "Developer",
    "subcategory": "Frontend & CSS Units",
    "component": "dev-net-sys-ref",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5\" /></svg>",
    "keywords": ["px to rem", "css unit converter"]
  },
  {
    "id": "viewport-calculator",
    "title": "CSS Viewport Unit (vw/vh) Calculator",
    "description": "Convert pixel dimensions into responsive CSS vw percentages against any target viewport width.",
    "slug": "viewport-calculator",
    "category": "Developer",
    "subcategory": "Frontend & CSS Units",
    "component": "dev-net-sys-ref",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9\" /></svg>",
    "keywords": ["vw to px", "css viewport calculator"]
  },
  {
    "id": "grid-calculator",
    "title": "8px UI Grid Snap Calculator",
    "description": "Snap spacing and layout pixel values cleanly to the nearest 8px or custom design-system step.",
    "slug": "grid-calculator",
    "category": "Developer",
    "subcategory": "Frontend & CSS Units",
    "component": "dev-net-sys-ref",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3.375 19.5h17.25m-17.25 0V5.625\" /></svg>",
    "keywords": ["8px grid", "spacing snap calculator"]
  },
  {
    "id": "golden-ratio",
    "title": "Golden Ratio (φ) Layout Calculator",
    "description": "Divide any canvas width or font base by the Golden Ratio (1.618) for harmonic proportions.",
    "slug": "golden-ratio",
    "category": "Developer",
    "subcategory": "Frontend & CSS Units",
    "component": "dev-net-sys-ref",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.75 15.75V18m-7.5-6.75h.008v.008H8.25v-.008Z\" /></svg>",
    "keywords": ["golden ratio calculator", "phi layout split"]
  },
  {
    "id": "number-base-converter",
    "title": "Arbitrary-Size Number Base Converter",
    "description": "Convert arbitrary-precision BigInt integers across binary, octal, decimal, hex, and bases 2–36.",
    "slug": "number-base-converter",
    "category": "Developer",
    "subcategory": "Number Systems",
    "component": "dev-git-semver-time",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5\" /></svg>",
    "keywords": ["bigint base converter", "base 36 converter"]
  },
  {
    "id": "random-string",
    "title": "Random String Generator",
    "description": "Generate cryptographically secure random strings with customizable length and character classes.",
    "slug": "random-string",
    "category": "Developer",
    "subcategory": "Crypto, Keys & IDs",
    "component": "security-generators",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912\" /></svg>",
    "keywords": ["random string generator", "token generator"]
  },
  {
    "id": "secret-generator",
    "title": "API Secret Key Generator",
    "description": "Generate 128-to-512 bit CSPRNG secret keys formatted as Base64URL, Base64, or Hex.",
    "slug": "secret-generator",
    "category": "Developer",
    "subcategory": "Crypto, Keys & IDs",
    "component": "security-generators",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75\" /></svg>",
    "keywords": ["secret key generator", "jwt hmac secret"]
  },
  {
    "id": "file-hash",
    "title": "File Hash & Checksum Verifier",
    "description": "Compute SHA-1, SHA-256, SHA-384, and SHA-512 checksums of any file and verify against expected digests.",
    "slug": "file-hash",
    "category": "Developer",
    "subcategory": "Crypto, Keys & IDs",
    "component": "dev-crypto-ids-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6\" /></svg>",
    "keywords": ["file checksum", "sha256 verify file"]
  },
  {
    "id": "totp-generator",
    "title": "2FA TOTP Code Generator",
    "description": "Generate live 30-second RFC 6238 authenticator codes locally from a Base32 secret or otpauth:// link.",
    "slug": "totp-generator",
    "category": "Developer",
    "subcategory": "Crypto, Keys & IDs",
    "component": "dev-crypto-ids-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z\" /></svg>",
    "keywords": ["totp generator", "2fa code browser"]
  },
  {
    "id": "key-pair-generator",
    "title": "Asymmetric Key Pair Generator",
    "description": "Generate Ed25519, ECDSA P-256, and RSA-2048/4096 key pairs in PEM (SPKI/PKCS#8) and JWK formats.",
    "slug": "key-pair-generator",
    "category": "Developer",
    "subcategory": "Crypto, Keys & IDs",
    "component": "dev-crypto-ids-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912\" /></svg>",
    "keywords": ["key pair generator", "ed25519 jwk pem"]
  },
  {
    "id": "ssh-key-generator",
    "title": "SSH Key Pair Generator",
    "description": "Generate Ed25519 or RSA PEM public/private keys locally in your browser without server transmission.",
    "slug": "ssh-key-generator",
    "category": "Developer",
    "subcategory": "Crypto, Keys & IDs",
    "component": "dev-crypto-ids-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912\" /></svg>",
    "keywords": ["ssh key generator", "ed25519 pem"]
  },
  {
    "id": "rsa-key-generator",
    "title": "RSA Key Pair Generator (2048/4096)",
    "description": "Generate RSA-2048 and RSA-4096 SPKI public and PKCS#8 private PEM keys plus JWK in browser.",
    "slug": "rsa-key-generator",
    "category": "Developer",
    "subcategory": "Crypto, Keys & IDs",
    "component": "dev-crypto-ids-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75\" /></svg>",
    "keywords": ["rsa key generator", "pkcs8 spki pem"]
  },
  {
    "id": "og-image-maker",
    "title": "Open Graph Link-Preview Image (1200×630)",
    "description": "Design 1200×630 Open Graph social link-preview images for websites, blogs, and documentation.",
    "slug": "og-image-maker",
    "category": "Developer",
    "subcategory": "Frontend & CSS Units",
    "component": "social-canvas-studio",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159\" /></svg>",
    "keywords": ["og image maker", "1200x630 open graph"]
  },
  {
    "id": "scientific-calculator-pro",
    "title": "Scientific Calculator Pro",
    "description": "Expression calculator with trig DEG/RAD, constants, memory registers, base conversions, and history tape.",
    "slug": "scientific-calculator-pro",
    "category": "Utilities",
    "subcategory": "Math & Calculators",
    "component": "util-scientific-math",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"4\" y=\"2\" width=\"16\" height=\"20\" rx=\"2\"/><path d=\"M8 6h8M8 10h2m2 0h2m2 0h-2M8 14h2m4 0h2M8 18h6\"/></svg>",
    "keywords": ["scientific calculator pro", "trig", "constants", "hex"]
  },
  {
    "id": "scientific-calculator",
    "title": "Scientific Calculator",
    "description": "Evaluate scientific math expressions with trigonometry, logarithms, factorials, and history.",
    "slug": "scientific-calculator",
    "category": "Utilities",
    "subcategory": "Math & Calculators",
    "component": "util-scientific-math",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"4\" y=\"2\" width=\"16\" height=\"20\" rx=\"2\"/><path d=\"M8 6h8M8 12h8M8 17h8\"/></svg>",
    "keywords": ["scientific calculator", "math expression", "sin cos tan"]
  },
  {
    "id": "unit-converter",
    "title": "All-in-One Unit Converter",
    "description": "Convert length, mass, temperature, area, volume, speed, time, pressure, energy, and data units.",
    "slug": "unit-converter",
    "category": "Utilities",
    "subcategory": "Math & Calculators",
    "component": "util-scientific-math",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 7h16M4 17h16M16 3l4 4-4 4M8 13l-4 4 4 4\"/></svg>",
    "keywords": ["unit converter", "measurement", "metric imperial"]
  },
  {
    "id": "bytes-converter",
    "title": "Bytes & Data Storage Converter",
    "description": "Convert bits, bytes, decimal KB/MB/GB/TB, and binary KiB/MiB/GiB/TiB units simultaneously.",
    "slug": "bytes-converter",
    "category": "Utilities",
    "subcategory": "Math & Calculators",
    "component": "util-scientific-math",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><ellipse cx=\"12\" cy=\"5\" rx=\"8\" ry=\"3\"/><path d=\"M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5\"/></svg>",
    "keywords": ["bytes converter", "megabytes to gigabytes", "kib gib"]
  },
  {
    "id": "percentage-change",
    "title": "Percentage Change & Multiplier Calculator",
    "description": "Compute percent increase or decrease, absolute difference, and multiplier between two values.",
    "slug": "percentage-change",
    "category": "Utilities",
    "subcategory": "Math & Calculators",
    "component": "util-scientific-math",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><line x1=\"19\" y1=\"5\" x2=\"5\" y2=\"19\"/><circle cx=\"6.5\" cy=\"6.5\" r=\"2.5\"/><circle cx=\"17.5\" cy=\"17.5\" r=\"2.5\"/></svg>",
    "keywords": ["percentage change", "percent increase", "percent decrease"]
  },
  {
    "id": "ratio-calculator",
    "title": "Ratio Simplifier & Scaler",
    "description": "Simplify integer ratios, convert to unit ratio and percentage share, or scale proportionally.",
    "slug": "ratio-calculator",
    "category": "Utilities",
    "subcategory": "Math & Calculators",
    "component": "util-scientific-math",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"7\" r=\"2\"/><circle cx=\"12\" cy=\"17\" r=\"2\"/></svg>",
    "keywords": ["ratio calculator", "aspect ratio", "simplify ratio"]
  },
  {
    "id": "proportion-calculator",
    "title": "Proportion Solver (A/B = C/D)",
    "description": "Solve any missing term in an A/B = C/D proportion equation with cross-multiplication steps.",
    "slug": "proportion-calculator",
    "category": "Utilities",
    "subcategory": "Math & Calculators",
    "component": "util-scientific-math",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 9h16M4 15h16\"/></svg>",
    "keywords": ["proportion calculator", "cross multiplication", "solve for x"]
  },
  {
    "id": "average-calculator",
    "title": "Average, Median & Mode Calculator",
    "description": "Compute mean, median, mode, sum, min, max, range, and sample or population standard deviation.",
    "slug": "average-calculator",
    "category": "Utilities",
    "subcategory": "Math & Calculators",
    "component": "util-scientific-math",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M3 3v18h18M7 14l4-4 4 3 5-6\"/></svg>",
    "keywords": ["average calculator", "mean median mode", "standard deviation"]
  },
  {
    "id": "weighted-average",
    "title": "Weighted Average Calculator",
    "description": "Calculate weighted mean across scores or portfolio allocations with custom weights per row.",
    "slug": "weighted-average",
    "category": "Utilities",
    "subcategory": "Math & Calculators",
    "component": "util-scientific-math",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M12 3v18M5 8h14M7 8l-3 7h6l-3-7zm10 0l-3 7h6l-3-7z\"/></svg>",
    "keywords": ["weighted average", "weighted mean", "grade calculator"]
  },
  {
    "id": "prime-checker",
    "title": "Prime Number Checker & Factorizer",
    "description": "Test primality, compute prime factorization, and locate adjacent previous and next primes.",
    "slug": "prime-checker",
    "category": "Utilities",
    "subcategory": "Math & Calculators",
    "component": "util-scientific-math",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M9 12l2 2 4-4\"/><circle cx=\"12\" cy=\"12\" r=\"9\"/></svg>",
    "keywords": ["prime checker", "prime factorization", "next prime"]
  },
  {
    "id": "gcd-lcm",
    "title": "GCD & LCM Calculator",
    "description": "Find Greatest Common Divisor and Least Common Multiple for multiple integers using BigInt precision.",
    "slug": "gcd-lcm",
    "category": "Utilities",
    "subcategory": "Math & Calculators",
    "component": "util-scientific-math",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"9\" cy=\"12\" r=\"6\"/><circle cx=\"15\" cy=\"12\" r=\"6\"/></svg>",
    "keywords": ["gcd calculator", "lcm calculator", "greatest common divisor"]
  },
  {
    "id": "factorial-calculator",
    "title": "BigInt Factorial Calculator (n!)",
    "description": "Compute exact n! factorials up to n=1500 along with scientific notation, digit count, and trailing zeros.",
    "slug": "factorial-calculator",
    "category": "Utilities",
    "subcategory": "Math & Calculators",
    "component": "util-scientific-math",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M12 4v11M12 19v.01\"/></svg>",
    "keywords": ["factorial calculator", "n!", "trailing zeros"]
  },
  {
    "id": "modulo-calculator",
    "title": "Modulo & Remainder Calculator",
    "description": "Calculate Euclidean modulo, integer quotient, and division verification identity for any dividend and divisor.",
    "slug": "modulo-calculator",
    "category": "Utilities",
    "subcategory": "Math & Calculators",
    "component": "util-scientific-math",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M5 12h14M12 5v.01M12 19v.01\"/></svg>",
    "keywords": ["modulo calculator", "mod", "remainder"]
  },
  {
    "id": "quadratic-solver",
    "title": "Quadratic Equation Solver",
    "description": "Solve ax² + bx + c = 0 for real or complex roots, discriminant, and parabola vertex coordinates.",
    "slug": "quadratic-solver",
    "category": "Utilities",
    "subcategory": "Math & Calculators",
    "component": "util-scientific-math",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 18Q12 4 20 18\"/></svg>",
    "keywords": ["quadratic formula", "quadratic solver", "discriminant"]
  },
  {
    "id": "compound-interest",
    "title": "Compound Interest & Recurring Growth Calculator",
    "description": "Project investment growth with recurring contributions, compounding frequency, and yearly breakdown.",
    "slug": "compound-interest",
    "category": "Utilities",
    "subcategory": "Finance & Everyday Life",
    "component": "util-finance-life",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M3 17l6-6 4 4 8-8\"/><path d=\"M17 7h4v4\"/></svg>",
    "keywords": ["compound interest", "investment growth", "apy"]
  },
  {
    "id": "simple-interest",
    "title": "Simple Interest & Maturity Breakdown Calculator",
    "description": "Calculate I = P×r×t simple interest, total maturity value, and annual or monthly interest amounts.",
    "slug": "simple-interest",
    "category": "Utilities",
    "subcategory": "Finance & Everyday Life",
    "component": "util-finance-life",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6\"/></svg>",
    "keywords": ["simple interest", "prt formula", "interest calculator"]
  },
  {
    "id": "cagr-calculator",
    "title": "CAGR Calculator",
    "description": "Calculate Compound Annual Growth Rate, total return percentage, net gain, and value multiple.",
    "slug": "cagr-calculator",
    "category": "Utilities",
    "subcategory": "Finance & Everyday Life",
    "component": "util-finance-life",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 19h16M5 15l5-5 4 3 5-7\"/></svg>",
    "keywords": ["cagr calculator", "annualized growth rate", "return"]
  },
  {
    "id": "loan-calculator",
    "title": "Loan Payment & Amortization Calculator",
    "description": "Compute monthly loan payments, lifetime interest cost, and a year-by-year principal balance schedule.",
    "slug": "loan-calculator",
    "category": "Utilities",
    "subcategory": "Finance & Everyday Life",
    "component": "util-finance-life",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"2\"/><path d=\"M2 10h20\"/></svg>",
    "keywords": ["loan calculator", "amortization", "monthly payment"]
  },
  {
    "id": "emi-calculator",
    "title": "EMI Calculator",
    "description": "Calculate Equated Monthly Installments, total interest payable, and annual balance breakdown.",
    "slug": "emi-calculator",
    "category": "Utilities",
    "subcategory": "Finance & Everyday Life",
    "component": "util-finance-life",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M12 2v20M4 7h16M4 17h16\"/></svg>",
    "keywords": ["emi calculator", "monthly installment", "loan tenure"]
  },
  {
    "id": "mortgage-calculator",
    "title": "Mortgage & Amortization Calculator",
    "description": "Estimate monthly principal and interest plus property tax escrow with full annual amortization.",
    "slug": "mortgage-calculator",
    "category": "Utilities",
    "subcategory": "Finance & Everyday Life",
    "component": "util-finance-life",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M3 10l9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10z\"/></svg>",
    "keywords": ["mortgage calculator", "home loan", "amortization"]
  },
  {
    "id": "sip-calculator",
    "title": "SIP Mutual Fund Calculator",
    "description": "Project Systematic Investment Plan wealth accumulation from monthly installments and expected return.",
    "slug": "sip-calculator",
    "category": "Utilities",
    "subcategory": "Finance & Everyday Life",
    "component": "util-finance-life",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 20V10m6 10V4m6 16v-7m6 7V8\"/></svg>",
    "keywords": ["sip calculator", "mutual fund", "systematic investment"]
  },
  {
    "id": "savings-goal",
    "title": "Savings Goal Time Calculator",
    "description": "Find out how many months and years it takes to hit your savings target with monthly deposits and APY.",
    "slug": "savings-goal",
    "category": "Utilities",
    "subcategory": "Finance & Everyday Life",
    "component": "util-finance-life",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/></svg>",
    "keywords": ["savings goal", "target savings", "monthly deposit"]
  },
  {
    "id": "rule-of-72",
    "title": "Rule of 72 Doubling Calculator",
    "description": "Compare Rule of 72 approximation vs. exact logarithmic doubling time for investments or inflation.",
    "slug": "rule-of-72",
    "category": "Utilities",
    "subcategory": "Finance & Everyday Life",
    "component": "util-finance-life",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/></svg>",
    "keywords": ["rule of 72", "doubling time", "compound return"]
  },
  {
    "id": "unit-price",
    "title": "Unit Price Comparison Calculator",
    "description": "Compare pack sizes and prices side by side to highlight the lowest cost per unit.",
    "slug": "unit-price",
    "category": "Utilities",
    "subcategory": "Finance & Everyday Life",
    "component": "util-finance-life",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M6 6h15l-1.5 9h-12L6 6zm0 0L5 3H2\"/></svg>",
    "keywords": ["unit price", "price per unit", "grocery compare"]
  },
  {
    "id": "vat-calculator",
    "title": "VAT & GST Tax Calculator",
    "description": "Add VAT/GST to net prices or extract included tax backward from gross totals.",
    "slug": "vat-calculator",
    "category": "Utilities",
    "subcategory": "Finance & Everyday Life",
    "component": "util-finance-life",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M9 5H7a2 2 0 0 0-2 2v12l3-2 2 2 2-2 2 2 2-2 3 2V7a2 2 0 0 0-2-2h-2\"/></svg>",
    "keywords": ["vat calculator", "gst calculator", "reverse tax"]
  },
  {
    "id": "tip-calculator",
    "title": "Tip Calculator",
    "description": "Calculate restaurant tip, total bill, and per-person share instantly.",
    "slug": "tip-calculator",
    "category": "Utilities",
    "subcategory": "Finance & Everyday Life",
    "component": "util-finance-life",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v10m-3-7h5a2 2 0 1 1 0 4h-4\"/></svg>",
    "keywords": ["tip calculator", "gratuity", "restaurant tip"]
  },
  {
    "id": "split-bill",
    "title": "Split Bill with Tax & Tip",
    "description": "Divide any group dinner or expense bill including tax and gratuity across guests.",
    "slug": "split-bill",
    "category": "Utilities",
    "subcategory": "Finance & Everyday Life",
    "component": "util-finance-life",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M23 21v-2a4 4 0 0 0-3-3.87\"/></svg>",
    "keywords": ["split bill", "group expense", "per person bill"]
  },
  {
    "id": "salary-calculator",
    "title": "Hourly to Annual Salary Calculator",
    "description": "Convert between hourly, weekly, bi-weekly, monthly, and annual compensation.",
    "slug": "salary-calculator",
    "category": "Utilities",
    "subcategory": "Finance & Everyday Life",
    "component": "util-finance-life",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"2\" y=\"7\" width=\"20\" height=\"14\" rx=\"2\"/><path d=\"M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2\"/></svg>",
    "keywords": ["salary calculator", "hourly to annual", "wage converter"]
  },
  {
    "id": "calorie-calculator",
    "title": "Daily Calorie & TDEE Calculator",
    "description": "Estimate Mifflin-St Jeor BMR and daily maintenance, fat loss, and lean gain calorie targets.",
    "slug": "calorie-calculator",
    "category": "Utilities",
    "subcategory": "Finance & Everyday Life",
    "component": "util-finance-life",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M12 21c4.5-2 7-5.5 7-9.5 0-3.5-2.5-6.5-5-8.5-.5 2-2 3-3 3s-2.5-1-3-3C5.5 5 5 8 5 11.5 5 15.5 7.5 19 12 21z\"/></svg>",
    "keywords": ["calorie calculator", "tdee", "bmr mifflin st jeor"]
  },
  {
    "id": "fuel-cost-calculator",
    "title": "Trip Fuel Cost Calculator",
    "description": "Calculate road trip fuel quantity, total cost, per-kilometer cost, and passenger split.",
    "slug": "fuel-cost-calculator",
    "category": "Utilities",
    "subcategory": "Finance & Everyday Life",
    "component": "util-finance-life",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M3 22V4a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v18M3 10h11M18 8l3 3v8a1 1 0 0 1-1 1h-2v-7\"/></svg>",
    "keywords": ["fuel cost calculator", "gas mileage", "road trip budget"]
  },
  {
    "id": "electricity-cost-calculator",
    "title": "Electricity & Appliance Cost Calculator",
    "description": "Estimate daily, monthly, and yearly electricity consumption (kWh) and power cost from wattage.",
    "slug": "electricity-cost-calculator",
    "category": "Utilities",
    "subcategory": "Finance & Everyday Life",
    "component": "util-finance-life",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M13 2L3 14h9l-1 8 10-12h-9l1-8z\"/></svg>",
    "keywords": ["electricity cost", "kwh calculator", "watts power cost"]
  },
  {
    "id": "pace-calculator",
    "title": "Running Pace & Race Finish Calculator",
    "description": "Compute running pace per km/mile, speed in km/h, and half or full marathon finish projections.",
    "slug": "pace-calculator",
    "category": "Utilities",
    "subcategory": "Finance & Everyday Life",
    "component": "util-finance-life",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l4 2\"/></svg>",
    "keywords": ["pace calculator", "running pace", "marathon time"]
  },
  {
    "id": "time-calculator",
    "title": "Time Add & Subtract Calculator",
    "description": "Add or subtract hours, minutes, and seconds to get formatted HH:MM:SS and ISO 8601 output.",
    "slug": "time-calculator",
    "category": "Utilities",
    "subcategory": "Date, Time & Clocks",
    "component": "util-time-date",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 6v6l4 2\"/></svg>",
    "keywords": ["time calculator", "add hours minutes", "subtract time"]
  },
  {
    "id": "duration-calculator",
    "title": "Duration Expression Calculator",
    "description": "Parse expressions like 1h 45m + 2:15:30 - 20m into HH:MM:SS, minutes, hours, and ISO 8601 duration.",
    "slug": "duration-calculator",
    "category": "Utilities",
    "subcategory": "Date, Time & Clocks",
    "component": "util-time-date",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"13\" r=\"8\"/><path d=\"M12 9v4l2.5 2.5M9 3h6\"/></svg>",
    "keywords": ["duration calculator", "time expression", "iso 8601 duration"]
  },
  {
    "id": "date-difference",
    "title": "Date Difference Calculator",
    "description": "Calculate exact years, months, days, total weeks, and total hours between any two calendar dates.",
    "slug": "date-difference",
    "category": "Utilities",
    "subcategory": "Date, Time & Clocks",
    "component": "util-time-date",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M16 2v4M8 2v4M3 10h18\"/></svg>",
    "keywords": ["date difference", "days between dates", "calendar span"]
  },
  {
    "id": "working-days",
    "title": "Working & Business Days Calculator",
    "description": "Count business days between two dates while skipping custom weekends and excluded holiday dates.",
    "slug": "working-days",
    "category": "Utilities",
    "subcategory": "Date, Time & Clocks",
    "component": "util-time-date",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M3 10h18M9 15l2 2 4-4\"/></svg>",
    "keywords": ["working days", "business days calculator", "exclude holidays"]
  },
  {
    "id": "add-days",
    "title": "Add or Subtract Days Calculator",
    "description": "Offset any calendar date forward or backward by years, months, and days with ISO week info.",
    "slug": "add-days",
    "category": "Utilities",
    "subcategory": "Date, Time & Clocks",
    "component": "util-time-date",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M12 12v6M9 15h6M3 10h18\"/></svg>",
    "keywords": ["add days", "date offset", "90 days from today"]
  },
  {
    "id": "timezone-converter",
    "title": "Timezone Converter",
    "description": "Convert wall-clock dates and times accurately across IANA timezones with DST awareness.",
    "slug": "timezone-converter",
    "category": "Utilities",
    "subcategory": "Date, Time & Clocks",
    "component": "util-time-date",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3.6 9h16.8M3.6 15h16.8M12 3a14.5 14.5 0 0 0 0 18 14.5 14.5 0 0 0 0-18z\"/></svg>",
    "keywords": ["timezone converter", "utc convert", "est to ist"]
  },
  {
    "id": "world-clock",
    "title": "Live World Clock Grid",
    "description": "Track live ticking local times across major global financial and academic timezones.",
    "slug": "world-clock",
    "category": "Utilities",
    "subcategory": "Date, Time & Clocks",
    "component": "util-time-date",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 3\"/></svg>",
    "keywords": ["world clock", "global timezones", "live clock"]
  },
  {
    "id": "week-number",
    "title": "ISO Week Number & Day of Year",
    "description": "Look up ISO 8601 week number, day of year, days remaining, quarter, and leap year status.",
    "slug": "week-number",
    "category": "Utilities",
    "subcategory": "Date, Time & Clocks",
    "component": "util-time-date",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M3 10h18M8 14h8\"/></svg>",
    "keywords": ["week number", "iso week", "day of year"]
  },
  {
    "id": "iso-8601-formatter",
    "title": "ISO 8601 & Epoch Timestamp Formatter",
    "description": "Convert between ISO 8601 UTC/offset timestamps, RFC 2822 dates, and Unix seconds/milliseconds.",
    "slug": "iso-8601-formatter",
    "category": "Utilities",
    "subcategory": "Date, Time & Clocks",
    "component": "util-time-date",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 7h16M4 12h10M4 17h14\"/></svg>",
    "keywords": ["iso 8601 formatter", "unix timestamp", "rfc 2822"]
  },
  {
    "id": "relative-time",
    "title": "Relative Time Formatter",
    "description": "Express any past or future timestamp in natural relative phrasing with live second-by-second delta.",
    "slug": "relative-time",
    "category": "Utilities",
    "subcategory": "Date, Time & Clocks",
    "component": "util-time-date",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M3 12a9 9 0 1 0 3-6.7L3 8\"/><path d=\"M3 3v5h5M12 7v5l3 2\"/></svg>",
    "keywords": ["relative time", "time ago", "intl relativetimeformat"]
  },
  {
    "id": "countdown-timer",
    "title": "Live Event Countdown Timer",
    "description": "Count down live days, hours, minutes, and seconds to any target deadline or launch timestamp.",
    "slug": "countdown-timer",
    "category": "Utilities",
    "subcategory": "Date, Time & Clocks",
    "component": "util-time-date",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M6 2h12M6 22h12M7 2v4l5 5 5-5V2M7 22v-4l5-5 5 5v4\"/></svg>",
    "keywords": ["countdown timer", "event countdown", "days until"]
  },
  {
    "id": "age-calculator",
    "title": "Exact Age & Birthday Calculator",
    "description": "Calculate chronological age in years, months, and days plus weekday of birth and next birthday.",
    "slug": "age-calculator",
    "category": "Utilities",
    "subcategory": "Date, Time & Clocks",
    "component": "util-time-date",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2\"/><circle cx=\"12\" cy=\"7\" r=\"4\"/></svg>",
    "keywords": ["age calculator", "exact age", "birthday countdown"]
  },
  {
    "id": "qr-generator",
    "title": "QR Code Generator (SVG & PNG)",
    "description": "Generate crisp customizable QR codes for links and text completely offline with SVG and PNG export.",
    "slug": "qr-generator",
    "category": "Utilities",
    "subcategory": "QR, Barcodes & Audio",
    "component": "util-codes-audio-timers",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\"/><path d=\"M14 14h3v3h-3zm4 3h3v4h-3z\"/></svg>",
    "keywords": ["qr code generator", "svg qr", "png qr"]
  },
  {
    "id": "wifi-qr",
    "title": "WiFi Network QR Code Generator",
    "description": "Create scannable WiFi QR codes with SSID, encryption type, and password for instant guest login.",
    "slug": "wifi-qr",
    "category": "Utilities",
    "subcategory": "QR, Barcodes & Audio",
    "component": "util-codes-audio-timers",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01\"/></svg>",
    "keywords": ["wifi qr code", "share wifi qr", "wpa qr"]
  },
  {
    "id": "vcard-qr",
    "title": "vCard Contact QR Generator",
    "description": "Encode name, phone, email, company, and URL into a scannable vCard 3.0 contact QR code.",
    "slug": "vcard-qr",
    "category": "Utilities",
    "subcategory": "QR, Barcodes & Audio",
    "component": "util-codes-audio-timers",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><circle cx=\"9\" cy=\"11\" r=\"2\"/><path d=\"M14 10h4M14 14h4\"/></svg>",
    "keywords": ["vcard qr", "contact qr code", "digital business card"]
  },
  {
    "id": "qr-scanner",
    "title": "QR & Barcode Image Scanner",
    "description": "Decode QR codes and 1D barcodes locally from uploaded images using the browser BarcodeDetector API.",
    "slug": "qr-scanner",
    "category": "Utilities",
    "subcategory": "QR, Barcodes & Audio",
    "component": "util-codes-audio-timers",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10\"/></svg>",
    "keywords": ["qr scanner", "decode qr image", "barcode reader"]
  },
  {
    "id": "barcode-generator",
    "title": "Multi-Format Barcode Generator",
    "description": "Generate Code 128, Code 39, EAN-13, EAN-8, and UPC-A vector barcodes with SVG and PNG download.",
    "slug": "barcode-generator",
    "category": "Utilities",
    "subcategory": "QR, Barcodes & Audio",
    "component": "util-codes-audio-timers",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M3 5v14M7 5v14M10 5v14M14 5v14M18 5v14M21 5v14\"/></svg>",
    "keywords": ["barcode generator", "code 128", "code 39"]
  },
  {
    "id": "ean-barcode",
    "title": "EAN-13 & EAN-8 Barcode Generator",
    "description": "Generate retail EAN-13 and EAN-8 barcodes with automatic check-digit calculation.",
    "slug": "ean-barcode",
    "category": "Utilities",
    "subcategory": "QR, Barcodes & Audio",
    "component": "util-codes-audio-timers",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 5v14M8 5v11M12 5v14M16 5v11M20 5v14\"/></svg>",
    "keywords": ["ean 13", "ean 8", "retail barcode"]
  },
  {
    "id": "upc-barcode",
    "title": "UPC-A Barcode Generator",
    "description": "Generate standard 12-digit North American UPC-A retail barcodes with automatic check digit.",
    "slug": "upc-barcode",
    "category": "Utilities",
    "subcategory": "QR, Barcodes & Audio",
    "component": "util-codes-audio-timers",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 5v14M9 5v14M15 5v14M20 5v14\"/></svg>",
    "keywords": ["upc barcode", "upc-a", "gtin check digit"]
  },
  {
    "id": "stopwatch",
    "title": "Precision Stopwatch with Laps",
    "description": "High-precision millisecond stopwatch with start/pause, split lap recording, and reset.",
    "slug": "stopwatch",
    "category": "Utilities",
    "subcategory": "QR, Barcodes & Audio",
    "component": "util-codes-audio-timers",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"13\" r=\"8\"/><path d=\"M12 9v4M9 3h6\"/></svg>",
    "keywords": ["stopwatch", "lap timer", "millisecond timer"]
  },
  {
    "id": "timer",
    "title": "Countdown Study & Focus Timer",
    "description": "Set custom hours, minutes, and seconds with quick presets and a Web Audio alert chime.",
    "slug": "timer",
    "category": "Utilities",
    "subcategory": "QR, Barcodes & Audio",
    "component": "util-codes-audio-timers",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"13\" r=\"8\"/><path d=\"M12 9v4l3 2M10 2h4\"/></svg>",
    "keywords": ["online timer", "countdown alarm", "study timer"]
  },
  {
    "id": "tone-generator",
    "title": "Audio Frequency Tone Generator",
    "description": "Synthesize pure Sine, Triangle, Square, and Sawtooth tones from 20 Hz to 20 kHz via Web Audio.",
    "slug": "tone-generator",
    "category": "Utilities",
    "subcategory": "QR, Barcodes & Audio",
    "component": "util-codes-audio-timers",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M2 12h3l2-6 4 12 3-9 2 3h6\"/></svg>",
    "keywords": ["tone generator", "frequency hz", "sine wave audio"]
  },
  {
    "id": "noise-generator",
    "title": "White, Pink & Brown Noise Generator",
    "description": "Play procedural White, Pink, or Brown ambient noise directly in your browser for focus or masking.",
    "slug": "noise-generator",
    "category": "Utilities",
    "subcategory": "QR, Barcodes & Audio",
    "component": "util-codes-audio-timers",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 15v-6M8 18V6M12 14v-4M16 19V5M20 15v-6\"/></svg>",
    "keywords": ["white noise", "brown noise", "pink noise focus"]
  },
  {
    "id": "metronome",
    "title": "Interactive Beat Metronome",
    "description": "Practice rhythm with 30–260 BPM Web Audio clicks, accented downbeats, time signatures, and tap tempo.",
    "slug": "metronome",
    "category": "Utilities",
    "subcategory": "QR, Barcodes & Audio",
    "component": "util-codes-audio-timers",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M7 20L10.5 4h3L17 20H7zM12 15l4-7\"/></svg>",
    "keywords": ["metronome", "bpm tap tempo", "practice rhythm"]
  },
  {
    "id": "resolution-calculator",
    "title": "Display Resolution, Aspect Ratio & PPI",
    "description": "Calculate total megapixels, simplified aspect ratio, standard label, and screen PPI density.",
    "slug": "resolution-calculator",
    "category": "Utilities",
    "subcategory": "QR, Barcodes & Audio",
    "component": "util-codes-audio-timers",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"2\" y=\"4\" width=\"20\" height=\"14\" rx=\"2\"/><path d=\"M8 21h8M12 18v3\"/></svg>",
    "keywords": ["resolution calculator", "ppi density", "megapixels"]
  },
  {
    "id": "random-number",
    "title": "Cryptographic Random Number Generator",
    "description": "Generate unbiased random integers using crypto.getRandomValues with unique-number guarantees.",
    "slug": "random-number",
    "category": "Utilities",
    "subcategory": "Randomizers & Number Words",
    "component": "util-random-words",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"3\"/><circle cx=\"9\" cy=\"9\" r=\"1.2\"/><circle cx=\"15\" cy=\"15\" r=\"1.2\"/><circle cx=\"12\" cy=\"12\" r=\"1.2\"/></svg>",
    "keywords": ["random number", "rng", "lottery picker"]
  },
  {
    "id": "random-color",
    "title": "Random Color Palette Generator",
    "description": "Generate random color palettes with HEX, RGB, and HSL codes plus individual swatch locking.",
    "slug": "random-color",
    "category": "Utilities",
    "subcategory": "Randomizers & Number Words",
    "component": "util-random-words",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"9.5\" cy=\"9.5\" r=\"1.5\"/><circle cx=\"14.5\" cy=\"9.5\" r=\"1.5\"/><circle cx=\"12\" cy=\"14.5\" r=\"1.5\"/></svg>",
    "keywords": ["random color", "palette generator", "hex rgb hsl"]
  },
  {
    "id": "random-name",
    "title": "Random Full Name Generator",
    "description": "Generate batches of realistic character, placeholder, or persona names instantly.",
    "slug": "random-name",
    "category": "Utilities",
    "subcategory": "Randomizers & Number Words",
    "component": "util-random-words",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2\"/><circle cx=\"8.5\" cy=\"7\" r=\"4\"/><path d=\"M20 8v6M23 11h-6\"/></svg>",
    "keywords": ["random name", "character name generator", "fake name"]
  },
  {
    "id": "random-picker",
    "title": "Random Winner Picker & List Shuffler",
    "description": "Paste entries to pick fair cryptographic winners or Fisher-Yates shuffle any list.",
    "slug": "random-picker",
    "category": "Utilities",
    "subcategory": "Randomizers & Number Words",
    "component": "util-random-words",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5\"/></svg>",
    "keywords": ["random picker", "wheel alternative", "shuffle list"]
  },
  {
    "id": "dice-roller",
    "title": "RPG Dice Roller & Coin Flip",
    "description": "Roll d4, d6, d8, d10, d12, d20, and d100 polyhedral dice with quantities, modifiers, or coin flips.",
    "slug": "dice-roller",
    "category": "Utilities",
    "subcategory": "Randomizers & Number Words",
    "component": "util-random-words",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><polygon points=\"12 2 21 7 21 17 12 22 3 17 3 7 12 2\"/><path d=\"M12 22V12M21 7l-9 5-9-5\"/></svg>",
    "keywords": ["dice roller", "d20", "dnd dice"]
  },
  {
    "id": "roman-numerals",
    "title": "Roman Numerals Converter",
    "description": "Convert Arabic numbers (1–3999) to Roman numerals and decode valid Roman strings bidirectionally.",
    "slug": "roman-numerals",
    "category": "Utilities",
    "subcategory": "Randomizers & Number Words",
    "component": "util-random-words",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M5 6h4M7 6v12M5 18h4M13 6l6 12M19 6l-6 12\"/></svg>",
    "keywords": ["roman numerals", "arabic to roman", "mmxxvi"]
  },
  {
    "id": "number-to-words",
    "title": "Number to Words Converter",
    "description": "Spell large integers and decimals in English across both Western and Indian numbering scales.",
    "slug": "number-to-words",
    "category": "Utilities",
    "subcategory": "Randomizers & Number Words",
    "component": "util-random-words",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 7h6M4 12h16M4 17h12\"/></svg>",
    "keywords": ["number to words", "spell number", "indian western words"]
  },
  {
    "id": "amount-in-words",
    "title": "Cheque Amount in Words Formatter",
    "description": "Format USD, INR, EUR, or GBP amounts into cheque-ready Title Case currency words.",
    "slug": "amount-in-words",
    "category": "Utilities",
    "subcategory": "Randomizers & Number Words",
    "component": "util-random-words",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"2\" y=\"6\" width=\"20\" height=\"12\" rx=\"2\"/><path d=\"M6 12h8M6 15h4\"/></svg>",
    "keywords": ["amount in words", "cheque writer", "rupees dollars words"]
  },
  {
    "id": "audio-inspector",
    "title": "Audio Inspector & Waveform Analyzer",
    "description": "Inspect audio duration, sample rate, channel layout, peak dBFS, and render waveform visuals.",
    "slug": "audio-inspector",
    "category": "Media",
    "subcategory": "Audio Analysis & Editing",
    "component": "media-audio-analyzer",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/></svg>",
    "keywords": ["audio inspector", "dbfs", "sample rate"]
  },
  {
    "id": "audio-waveform",
    "title": "Audio Waveform Image Generator",
    "description": "Render mirror or bar waveform artwork with custom colors for any audio track and export PNG.",
    "slug": "audio-waveform",
    "category": "Media",
    "subcategory": "Audio Analysis & Editing",
    "component": "media-audio-analyzer",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M3 12v.01M7 8v8M11 5v14M15 8v8M19 10v4\"/></svg>",
    "keywords": ["audio waveform", "waveform png", "sound wave image"]
  },
  {
    "id": "audio-spectrogram",
    "title": "Audio Spectrogram & Pitch Detector",
    "description": "Visualize time-frequency energy density via FFT spectrogram and identify dominant Hz pitch.",
    "slug": "audio-spectrogram",
    "category": "Media",
    "subcategory": "Audio Analysis & Editing",
    "component": "media-audio-analyzer",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M7 15c2-4 4-6 6-3s4-3 5-5\"/></svg>",
    "keywords": ["audio spectrogram", "fft frequency", "dominant pitch"]
  },
  {
    "id": "audio-trimmer",
    "title": "Audio Trimmer & Fade Cutter",
    "description": "Cut start and end timestamps precisely with optional fade-in/out and export clean WAV audio.",
    "slug": "audio-trimmer",
    "category": "Media",
    "subcategory": "Audio Analysis & Editing",
    "component": "media-audio-analyzer",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"6\" cy=\"6\" r=\"3\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><path d=\"M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12\"/></svg>",
    "keywords": ["audio trimmer", "cut audio", "trim wav"]
  },
  {
    "id": "extract-audio",
    "title": "Extract Audio from Video",
    "description": "Decode a video file soundtrack locally in your browser with trim and fade, saving uncompressed WAV.",
    "slug": "extract-audio",
    "category": "Media",
    "subcategory": "Audio Analysis & Editing",
    "component": "media-audio-analyzer",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"2\" y=\"5\" width=\"14\" height=\"14\" rx=\"2\"/><path d=\"M16 10l5-3v10l-5-3\"/></svg>",
    "keywords": ["extract audio", "video to wav", "demux audio"]
  },
  {
    "id": "audio-volume",
    "title": "Audio Volume Booster & Limiter",
    "description": "Adjust audio gain in dB (-24 to +24 dB) with soft-clip protection and WAV export.",
    "slug": "audio-volume",
    "category": "Media",
    "subcategory": "Audio Analysis & Editing",
    "component": "media-audio-analyzer",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><polygon points=\"11 5 6 9 2 9 2 15 6 15 11 19 11 5\"/><path d=\"M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14\"/></svg>",
    "keywords": ["audio volume", "gain boost", "loudness"]
  },
  {
    "id": "audio-fade",
    "title": "Audio Fade In & Fade Out",
    "description": "Apply S-curve, linear, or exponential fade-in and fade-out envelopes cleanly to any clip.",
    "slug": "audio-fade",
    "category": "Media",
    "subcategory": "Audio Analysis & Editing",
    "component": "media-audio-analyzer",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M3 18Q12 6 21 6M3 18h18\"/></svg>",
    "keywords": ["audio fade", "fade in fade out", "audio envelope"]
  },
  {
    "id": "reverse-audio",
    "title": "Reverse Audio Track",
    "description": "Reverse audio PCM samples backward for sound design, backmasking checks, or creative clips.",
    "slug": "reverse-audio",
    "category": "Media",
    "subcategory": "Audio Analysis & Editing",
    "component": "media-audio-analyzer",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M11 19l-9-7 9-7v14zm11 0l-9-7 9-7v14z\"/></svg>",
    "keywords": ["reverse audio", "backwards sound", "invert audio"]
  },
  {
    "id": "normalize-audio",
    "title": "Peak Audio Normalizer",
    "description": "Normalize audio peaks cleanly to -0.1, -1.0, -3.0, or -6.0 dBFS with optional DC-offset removal.",
    "slug": "normalize-audio",
    "category": "Media",
    "subcategory": "Audio Analysis & Editing",
    "component": "media-audio-analyzer",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 12h4l2-6 4 12 2-6h4\"/></svg>",
    "keywords": ["normalize audio", "peak level", "dbfs normalizer"]
  },
  {
    "id": "audio-speed",
    "title": "Change Audio Speed (Tape Mode)",
    "description": "Speed up or slow down audio playback rate from 0.4× to 2.5× with natural tape pitch shift.",
    "slug": "audio-speed",
    "category": "Media",
    "subcategory": "Audio Effects & Channels",
    "component": "media-audio-effects",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><polygon points=\"13 19 22 12 13 5 13 19\"/><polygon points=\"2 19 11 12 2 5 2 19\"/></svg>",
    "keywords": ["audio speed", "fast audio", "slow audio"]
  },
  {
    "id": "audio-tempo",
    "title": "Audio Tempo Changer (Preserve Pitch)",
    "description": "Time-stretch spoken audio or music from 0.5× to 2.0× while keeping vocal pitch intact.",
    "slug": "audio-tempo",
    "category": "Media",
    "subcategory": "Audio Effects & Channels",
    "component": "media-audio-effects",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/></svg>",
    "keywords": ["audio tempo", "time stretch", "preserve pitch"]
  },
  {
    "id": "audio-pitch",
    "title": "Audio Pitch Shifter (Semitones)",
    "description": "Transpose audio pitch up or down by -12 to +12 semitones without altering playback length.",
    "slug": "audio-pitch",
    "category": "Media",
    "subcategory": "Audio Effects & Channels",
    "component": "media-audio-effects",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4\"/></svg>",
    "keywords": ["pitch shifter", "semitones transpose", "change key"]
  },
  {
    "id": "remove-silence",
    "title": "Audio Silence Remover",
    "description": "Automatically strip quiet dead air from recordings and compact pauses with dB threshold control.",
    "slug": "remove-silence",
    "category": "Media",
    "subcategory": "Audio Effects & Channels",
    "component": "media-audio-effects",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><polygon points=\"11 5 6 9 2 9 2 15 6 15 11 19 11 5\"/><line x1=\"23\" y1=\"9\" x2=\"17\" y2=\"15\"/><line x1=\"17\" y1=\"9\" x2=\"23\" y2=\"15\"/></svg>",
    "keywords": ["remove silence", "strip dead air", "trim pause"]
  },
  {
    "id": "stereo-to-mono",
    "title": "Stereo ↔ Mono Channel Tool",
    "description": "Downmix stereo to mono, isolate left/right channels, swap stereo sides, or duplicate mono.",
    "slug": "stereo-to-mono",
    "category": "Media",
    "subcategory": "Audio Effects & Channels",
    "component": "media-audio-effects",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"8\" cy=\"12\" r=\"5\"/><circle cx=\"16\" cy=\"12\" r=\"5\"/></svg>",
    "keywords": ["stereo to mono", "extract left channel", "swap channels"]
  },
  {
    "id": "audio-converter",
    "title": "Audio to WAV Converter (16/24/32-bit)",
    "description": "Decode MP3, M4A, Ogg, FLAC, or WebM tracks and resample into 16/24/32-bit WAV.",
    "slug": "audio-converter",
    "category": "Media",
    "subcategory": "Audio Effects & Channels",
    "component": "media-audio-effects",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 17l6-6-6-6M12 19h8\"/></svg>",
    "keywords": ["audio to wav", "24 bit wav", "resample audio"]
  },
  {
    "id": "audio-joiner",
    "title": "Multi-Track Audio Joiner",
    "description": "Merge multiple audio files sequentially with configurable silence gaps or smooth crossfades.",
    "slug": "audio-joiner",
    "category": "Media",
    "subcategory": "Audio Effects & Channels",
    "component": "media-audio-effects",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 7h7M4 17h7M14 12h6M11 7l3 5-3 5\"/></svg>",
    "keywords": ["audio joiner", "merge audio", "crossfade clips"]
  },
  {
    "id": "frequency-sweep",
    "title": "Audio Frequency Sweep Generator",
    "description": "Play and export linear or logarithmic Hz sweeps to test speakers, subwoofers, and room acoustics.",
    "slug": "frequency-sweep",
    "category": "Media",
    "subcategory": "Synthesizers & Recorders",
    "component": "media-capture-synth",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M2 12c2 0 3-6 4-6s2 12 3 12 1-8 2-8 1 4 2 4 1-2 3-2h6\"/></svg>",
    "keywords": ["frequency sweep", "speaker test", "hz sweep"]
  },
  {
    "id": "binaural-beats",
    "title": "Binaural Beats Generator",
    "description": "Generate stereo Delta, Theta, Alpha, Beta, and Gamma frequency offsets with 10s WAV export.",
    "slug": "binaural-beats",
    "category": "Media",
    "subcategory": "Synthesizers & Recorders",
    "component": "media-capture-synth",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M3 18v-6a9 9 0 0 1 18 0v6\"/><path d=\"M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z\"/></svg>",
    "keywords": ["binaural beats", "alpha theta focus", "stereo tone"]
  },
  {
    "id": "dtmf-generator",
    "title": "Telephone DTMF Tone Generator",
    "description": "Synthesize dial-pad dual-tone multi-frequency phone sequences interactively and download WAV.",
    "slug": "dtmf-generator",
    "category": "Media",
    "subcategory": "Synthesizers & Recorders",
    "component": "media-capture-synth",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"5\" y=\"2\" width=\"14\" height=\"20\" rx=\"2\"/><path d=\"M9 7h.01M12 7h.01M15 7h.01M9 11h.01M12 11h.01M15 11h.01M9 15h.01M12 15h.01M15 15h.01\"/></svg>",
    "keywords": ["dtmf generator", "phone dial tones", "touch tone"]
  },
  {
    "id": "voice-recorder",
    "title": "Browser Voice Microphone Recorder",
    "description": "Record microphone audio with a live spectrum meter and save as WebM or convert to WAV.",
    "slug": "voice-recorder",
    "category": "Media",
    "subcategory": "Synthesizers & Recorders",
    "component": "media-capture-synth",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z\"/><path d=\"M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8\"/></svg>",
    "keywords": ["voice recorder", "mic recorder", "record audio wav"]
  },
  {
    "id": "webcam-recorder",
    "title": "Webcam Video Recorder",
    "description": "Capture camera video and microphone audio locally using MediaRecorder with instant download.",
    "slug": "webcam-recorder",
    "category": "Media",
    "subcategory": "Synthesizers & Recorders",
    "component": "media-capture-synth",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"10\" r=\"7\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/><path d=\"M7 21h10\"/></svg>",
    "keywords": ["webcam recorder", "camera video", "record self"]
  },
  {
    "id": "screen-recorder",
    "title": "Screen & Tab Video Recorder",
    "description": "Record your screen, application window, or browser tab cleanly without uploading anything.",
    "slug": "screen-recorder",
    "category": "Media",
    "subcategory": "Synthesizers & Recorders",
    "component": "media-capture-synth",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"2\" y=\"3\" width=\"20\" height=\"14\" rx=\"2\"/><path d=\"M8 21h8M12 17v4\"/></svg>",
    "keywords": ["screen recorder", "capture tab", "record desktop"]
  },
  {
    "id": "video-inspector",
    "title": "Video Metadata & Frame Preview",
    "description": "Check video resolution, aspect ratio, duration, container MIME type, and save a preview frame.",
    "slug": "video-inspector",
    "category": "Media",
    "subcategory": "Video & GIF Tools",
    "component": "media-video-gif",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/><polygon points=\"10 9 16 12 10 15 10 9\"/></svg>",
    "keywords": ["video inspector", "video metadata", "resolution check"]
  },
  {
    "id": "video-frames",
    "title": "Video Frame Extractor (PNG)",
    "description": "Grab crisp PNG snapshots from any timestamp or extract evenly spaced frames automatically.",
    "slug": "video-frames",
    "category": "Media",
    "subcategory": "Video & GIF Tools",
    "component": "media-video-gif",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M3 9h18M9 21V9\"/></svg>",
    "keywords": ["video frame extractor", "video screenshot", "save frame png"]
  },
  {
    "id": "video-thumbnails",
    "title": "Video Contact Sheet Generator",
    "description": "Render an evenly spaced timestamped thumbnail grid image for any video clip.",
    "slug": "video-thumbnails",
    "category": "Media",
    "subcategory": "Video & GIF Tools",
    "component": "media-video-gif",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\"/></svg>",
    "keywords": ["video thumbnails", "contact sheet", "storyboard grid"]
  },
  {
    "id": "video-to-gif",
    "title": "Video Clip to Animated GIF",
    "description": "Convert any video segment into a looping animated GIF with custom FPS and width.",
    "slug": "video-to-gif",
    "category": "Media",
    "subcategory": "Video & GIF Tools",
    "component": "media-video-gif",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"2\"/><path d=\"M7 10v4h2m3-4v4m3-4h3m-3 2h2\"/></svg>",
    "keywords": ["video to gif", "mp4 to gif", "webm to gif"]
  },
  {
    "id": "gif-maker-media",
    "title": "Images Sequence to Animated GIF",
    "description": "Assemble multiple PNG/JPG frames into a smooth looping GIF89a animation with custom delay.",
    "slug": "gif-maker-media",
    "category": "Media",
    "subcategory": "Video & GIF Tools",
    "component": "media-video-gif",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"5\" width=\"14\" height=\"14\" rx=\"2\"/><path d=\"M7 3h12a2 2 0 0 1 2 2v12\"/></svg>",
    "keywords": ["images to gif", "gif maker", "animated gif"]
  },
  {
    "id": "video-trim",
    "title": "Trim Video Clip",
    "description": "Cut start and end timestamps out of a video and export a trimmed WebM copy locally.",
    "slug": "video-trim",
    "category": "Media",
    "subcategory": "Video & GIF Tools",
    "component": "media-video-gif",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M6 3v18M18 3v18M6 12h12\"/></svg>",
    "keywords": ["trim video", "cut clip", "video splitter"]
  },
  {
    "id": "video-crop",
    "title": "Crop Video Aspect Ratio",
    "description": "Crop video frames cleanly to 1:1, 9:16 Reels, 4:5 Portrait, or 16:9 widescreen.",
    "slug": "video-crop",
    "category": "Media",
    "subcategory": "Video & GIF Tools",
    "component": "media-video-gif",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M6 2v14a2 2 0 0 0 2 2h14\"/><path d=\"M18 22V8a2 2 0 0 0-2-2H2\"/></svg>",
    "keywords": ["crop video", "vertical video", "9:16 crop"]
  },
  {
    "id": "video-compress",
    "title": "Compress Video File Size",
    "description": "Shrink video size locally by downscaling dimensions and encoding at a lower target bitrate.",
    "slug": "video-compress",
    "category": "Media",
    "subcategory": "Video & GIF Tools",
    "component": "media-video-gif",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7\"/></svg>",
    "keywords": ["compress video", "shrink mp4", "reduce bitrate"]
  },
  {
    "id": "video-resize",
    "title": "Resize Video Dimensions",
    "description": "Scale video frame width proportionally to 320px, 720p, or custom dimensions.",
    "slug": "video-resize",
    "category": "Media",
    "subcategory": "Video & GIF Tools",
    "component": "media-video-gif",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><polyline points=\"15 3 21 3 21 9\"/><polyline points=\"9 21 3 21 3 15\"/><line x1=\"21\" y1=\"3\" x2=\"14\" y2=\"10\"/><line x1=\"3\" y1=\"21\" x2=\"10\" y2=\"14\"/></svg>",
    "keywords": ["resize video", "scale resolution", "change video size"]
  },
  {
    "id": "mute-video",
    "title": "Remove Audio from Video (Mute)",
    "description": "Produce a clean silent video copy by stripping all audio tracks client-side.",
    "slug": "mute-video",
    "category": "Media",
    "subcategory": "Video & GIF Tools",
    "component": "media-video-gif",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><polygon points=\"11 5 6 9 2 9 2 15 6 15 11 19 11 5\"/><line x1=\"22\" y1=\"9\" x2=\"16\" y2=\"15\"/><line x1=\"16\" y1=\"9\" x2=\"22\" y2=\"15\"/></svg>",
    "keywords": ["mute video", "remove video sound", "silent clip"]
  },
  {
    "id": "video-rotate",
    "title": "Rotate & Flip Video",
    "description": "Fix sideways footage (90°, 180°, 270°) or mirror video horizontally or vertically.",
    "slug": "video-rotate",
    "category": "Media",
    "subcategory": "Video & GIF Tools",
    "component": "media-video-gif",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M23 4v6h-6\"/><path d=\"M20.49 15a9 9 0 1 1-2.12-9.36L23 10\"/></svg>",
    "keywords": ["rotate video", "flip video", "fix sideways video"]
  },
  {
    "id": "video-speed",
    "title": "Change Video Playback Speed",
    "description": "Re-encode slow-motion (0.5×) or timelapse-fast (1.5× / 2×) video clips in your browser.",
    "slug": "video-speed",
    "category": "Media",
    "subcategory": "Video & GIF Tools",
    "component": "media-video-gif",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 12l4-3\"/></svg>",
    "keywords": ["video speed", "slow motion video", "speed up video"]
  },
  {
    "id": "video-converter",
    "title": "Video Converter (WebM / MP4)",
    "description": "Transcode video clips cleanly between browser-supported WebM (VP9) and MP4 containers.",
    "slug": "video-converter",
    "category": "Media",
    "subcategory": "Video & GIF Tools",
    "component": "media-video-gif",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M16 3h5v5M4 20L21 3M21 16v5h-5\"/></svg>",
    "keywords": ["video converter", "webm to mp4", "mp4 to webm"]
  },
  {
    "id": "photo-editor",
    "title": "Photo Editor & Color Adjuster",
    "description": "Adjust brightness, contrast, saturation, rotate images, and add text overlays offline.",
    "slug": "photo-editor",
    "category": "Images",
    "subcategory": "Photo Editors & Overlays",
    "component": "img-studio-editor",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><circle cx=\"8.5\" cy=\"8.5\" r=\"1.5\"/><path d=\"M21 15l-5-5L5 21\"/></svg>",
    "keywords": ["photo editor", "adjust image", "brightness contrast"]
  },
  {
    "id": "screenshot-studio",
    "title": "Screenshot Presentation Studio",
    "description": "Frame screenshots on gradient backdrops with custom padding, rounded corners, and window chrome.",
    "slug": "screenshot-studio",
    "category": "Images",
    "subcategory": "Photo Editors & Overlays",
    "component": "img-studio-editor",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"M7 8h10\"/></svg>",
    "keywords": ["screenshot beautifier", "gradient mockup", "frame screenshot"]
  },
  {
    "id": "image-viewer",
    "title": "Zoom & Multi-Image Viewer",
    "description": "Inspect images at zoomed scale and cycle across multiple uploaded files in browser.",
    "slug": "image-viewer",
    "category": "Images",
    "subcategory": "Photo Editors & Overlays",
    "component": "img-studio-editor",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"M21 21l-4.35-4.35M11 8v6M8 11h6\"/></svg>",
    "keywords": ["image viewer", "zoom image", "inspect picture"]
  },
  {
    "id": "image-compare",
    "title": "Before & After Image Compare",
    "description": "Compare two images with a split wipe slider, side-by-side view, or pixel difference map.",
    "slug": "image-compare",
    "category": "Images",
    "subcategory": "Photo Editors & Overlays",
    "component": "img-studio-editor",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M12 3v18M4 6h5v12H4zM15 6h5v12h-5z\"/></svg>",
    "keywords": ["image compare", "before after slider", "pixel diff"]
  },
  {
    "id": "image-redact",
    "title": "Blur & Redact Sensitive Areas",
    "description": "Drag boxes across faces, addresses, or tokens to pixelate, blur, or blackout securely.",
    "slug": "image-redact",
    "category": "Images",
    "subcategory": "Photo Editors & Overlays",
    "component": "img-studio-editor",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M7 10h10v4H7z\"/></svg>",
    "keywords": ["redact image", "hide sensitive info", "censor photo"]
  },
  {
    "id": "image-pixelate",
    "title": "Selective Area Pixelate Tool",
    "description": "Drag custom mosaic regions on any photo to pixelate plates, faces, or confidential text.",
    "slug": "image-pixelate",
    "category": "Images",
    "subcategory": "Photo Editors & Overlays",
    "component": "img-studio-editor",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 4h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4zM4 10h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4z\"/></svg>",
    "keywords": ["pixelate area", "mosaic face", "blur region"]
  },
  {
    "id": "image-watermark",
    "title": "Text Watermark Stamper",
    "description": "Add tiled diagonal or corner copyright text watermarks with custom opacity and color.",
    "slug": "image-watermark",
    "category": "Images",
    "subcategory": "Photo Editors & Overlays",
    "component": "img-studio-editor",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z\"/></svg>",
    "keywords": ["image watermark", "copyright stamp", "tiled watermark"]
  },
  {
    "id": "meme-generator",
    "title": "Classic Meme Generator",
    "description": "Add top and bottom outlined uppercase Impact-style meme captions to any image.",
    "slug": "meme-generator",
    "category": "Images",
    "subcategory": "Photo Editors & Overlays",
    "component": "img-studio-editor",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01\"/></svg>",
    "keywords": ["meme generator", "top bottom text", "meme maker"]
  },
  {
    "id": "add-caption",
    "title": "Add Caption Strip to Image",
    "description": "Place a clean top or bottom caption banner outside your photo without obscuring pixels.",
    "slug": "add-caption",
    "category": "Images",
    "subcategory": "Photo Editors & Overlays",
    "component": "img-studio-editor",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M3 16h18M7 18.5h10\"/></svg>",
    "keywords": ["add caption", "caption banner", "photo subtitle"]
  },
  {
    "id": "add-text-to-image",
    "title": "Add Custom Text to Photo",
    "description": "Overlay crisp outlined typography onto images with adjustable font size, vertical offset, and color.",
    "slug": "add-text-to-image",
    "category": "Images",
    "subcategory": "Photo Editors & Overlays",
    "component": "img-studio-editor",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 7V4h16v3M9 20h6M12 4v16\"/></svg>",
    "keywords": ["add text to image", "photo typography", "label photo"]
  },
  {
    "id": "image-to-ascii",
    "title": "Image to ASCII & Unicode Art",
    "description": "Convert photos into character ASCII art, shaded Unicode blocks, or colored HTML grids.",
    "slug": "image-to-ascii",
    "category": "Images",
    "subcategory": "Photo Editors & Overlays",
    "component": "img-studio-editor",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 7h4M4 12h12M4 17h16\"/></svg>",
    "keywords": ["image to ascii", "unicode block art", "text art"]
  },
  {
    "id": "image-compress",
    "title": "Image Compressor (WebP / JPG / PNG)",
    "description": "Shrink image file sizes with adjustable quality slider and instant byte-savings metrics.",
    "slug": "image-compress",
    "category": "Images",
    "subcategory": "Convert, Resize & Batch",
    "component": "img-convert-optimize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7\"/></svg>",
    "keywords": ["image compressor", "reduce image size", "compress jpg webp"]
  },
  {
    "id": "image-convert",
    "title": "Image Format Converter",
    "description": "Convert single or multiple images between WebP, JPEG, PNG, and AVIF cleanly in browser.",
    "slug": "image-convert",
    "category": "Images",
    "subcategory": "Convert, Resize & Batch",
    "component": "img-convert-optimize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M16 3h5v5M4 20L21 3M21 16v5h-5\"/></svg>",
    "keywords": ["image converter", "png jpg webp avif"]
  },
  {
    "id": "image-resize",
    "title": "Image Resizer (Auto Aspect Ratio)",
    "description": "Resize images to exact pixel width or height while automatically preserving aspect proportions.",
    "slug": "image-resize",
    "category": "Images",
    "subcategory": "Convert, Resize & Batch",
    "component": "img-convert-optimize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><polyline points=\"15 3 21 3 21 9\"/><polyline points=\"9 21 3 21 3 15\"/><line x1=\"21\" y1=\"3\" x2=\"14\" y2=\"10\"/><line x1=\"3\" y1=\"21\" x2=\"10\" y2=\"14\"/></svg>",
    "keywords": ["image resizer", "scale image pixels", "resize photo"]
  },
  {
    "id": "image-optimizer",
    "title": "WebP Web Image Optimizer",
    "description": "Optimize photos for fast website loading by converting to balanced WebP with size reports.",
    "slug": "image-optimizer",
    "category": "Images",
    "subcategory": "Convert, Resize & Batch",
    "component": "img-convert-optimize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M13 2L3 14h9l-1 8 10-12h-9l1-8z\"/></svg>",
    "keywords": ["image optimizer", "webp optimize", "core web vitals images"]
  },
  {
    "id": "batch-resize",
    "title": "Batch Image Resizer (ZIP)",
    "description": "Resize dozens of images simultaneously to a uniform width or height and download one ZIP.",
    "slug": "batch-resize",
    "category": "Images",
    "subcategory": "Convert, Resize & Batch",
    "component": "img-convert-optimize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"5\" width=\"14\" height=\"14\" rx=\"2\"/><path d=\"M7 3h12a2 2 0 0 1 2 2v12\"/></svg>",
    "keywords": ["batch resize", "bulk image resizer", "zip images"]
  },
  {
    "id": "batch-convert",
    "title": "Batch Image Converter (ZIP)",
    "description": "Convert multiple mixed-format photos into WebP, JPG, or PNG at once and download as ZIP.",
    "slug": "batch-convert",
    "category": "Images",
    "subcategory": "Convert, Resize & Batch",
    "component": "img-convert-optimize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"5\" width=\"14\" height=\"14\" rx=\"2\"/><path d=\"M7 3h12a2 2 0 0 1 2 2v12\"/></svg>",
    "keywords": ["batch convert", "bulk format converter", "zip export"]
  },
  {
    "id": "batch-compress",
    "title": "Batch Image Compressor (ZIP)",
    "description": "Compress an entire batch of photos simultaneously with live savings totals and ZIP export.",
    "slug": "batch-compress",
    "category": "Images",
    "subcategory": "Convert, Resize & Batch",
    "component": "img-convert-optimize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"5\" width=\"14\" height=\"14\" rx=\"2\"/><path d=\"M7 3h12a2 2 0 0 1 2 2v12\"/></svg>",
    "keywords": ["batch compress", "bulk image optimizer", "shrink folder"]
  },
  {
    "id": "batch-images",
    "title": "All-in-One Batch Image Processor",
    "description": "Resize, convert format, and compress multiple images together into a clean ZIP archive.",
    "slug": "batch-images",
    "category": "Images",
    "subcategory": "Convert, Resize & Batch",
    "component": "img-convert-optimize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"5\" width=\"14\" height=\"14\" rx=\"2\"/><path d=\"M7 3h12a2 2 0 0 1 2 2v12\"/></svg>",
    "keywords": ["batch image processor", "bulk resize convert", "zip images"]
  },
  {
    "id": "jpg-to-png",
    "title": "JPG to PNG Converter",
    "description": "Convert JPEG photos to lossless PNG images singly or in batch ZIP archives.",
    "slug": "jpg-to-png",
    "category": "Images",
    "subcategory": "Convert, Resize & Batch",
    "component": "img-convert-optimize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M5 12h14M13 5l7 7-7 7\"/></svg>",
    "keywords": ["jpg to png", "jpeg to png", "lossless png"]
  },
  {
    "id": "png-to-jpg",
    "title": "PNG to JPG Converter",
    "description": "Convert PNG files to lightweight JPEG images with white alpha fill and quality control.",
    "slug": "png-to-jpg",
    "category": "Images",
    "subcategory": "Convert, Resize & Batch",
    "component": "img-convert-optimize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M5 12h14M13 5l7 7-7 7\"/></svg>",
    "keywords": ["png to jpg", "png to jpeg", "smaller jpg"]
  },
  {
    "id": "jpg-to-webp",
    "title": "JPG to WebP Converter",
    "description": "Convert JPEG photos to modern WebP format for smaller file sizes.",
    "slug": "jpg-to-webp",
    "category": "Images",
    "subcategory": "Convert, Resize & Batch",
    "component": "img-convert-optimize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M5 12h14M13 5l7 7-7 7\"/></svg>",
    "keywords": ["jpg to webp", "jpeg to webp"]
  },
  {
    "id": "png-to-webp",
    "title": "PNG to WebP Converter",
    "description": "Convert PNG graphics with transparency directly into compact WebP files.",
    "slug": "png-to-webp",
    "category": "Images",
    "subcategory": "Convert, Resize & Batch",
    "component": "img-convert-optimize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M5 12h14M13 5l7 7-7 7\"/></svg>",
    "keywords": ["png to webp", "transparent webp"]
  },
  {
    "id": "webp-to-jpg",
    "title": "WebP to JPG Converter",
    "description": "Convert WebP images into universal JPEG format for desktop apps and sharing.",
    "slug": "webp-to-jpg",
    "category": "Images",
    "subcategory": "Convert, Resize & Batch",
    "component": "img-convert-optimize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M5 12h14M13 5l7 7-7 7\"/></svg>",
    "keywords": ["webp to jpg", "webp to jpeg"]
  },
  {
    "id": "webp-to-png",
    "title": "WebP to PNG Converter",
    "description": "Convert WebP files into lossless PNG images preserving transparent regions.",
    "slug": "webp-to-png",
    "category": "Images",
    "subcategory": "Convert, Resize & Batch",
    "component": "img-convert-optimize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M5 12h14M13 5l7 7-7 7\"/></svg>",
    "keywords": ["webp to png", "save webp as png"]
  },
  {
    "id": "avif-to-jpg",
    "title": "AVIF to JPG Converter",
    "description": "Decode AVIF photos in browser and save compatible JPEG files singly or in batch.",
    "slug": "avif-to-jpg",
    "category": "Images",
    "subcategory": "Convert, Resize & Batch",
    "component": "img-convert-optimize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M5 12h14M13 5l7 7-7 7\"/></svg>",
    "keywords": ["avif to jpg", "avif converter"]
  },
  {
    "id": "avif-to-png",
    "title": "AVIF to PNG Converter",
    "description": "Convert AVIF images to lossless PNG files client-side with zero uploads.",
    "slug": "avif-to-png",
    "category": "Images",
    "subcategory": "Convert, Resize & Batch",
    "component": "img-convert-optimize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M5 12h14M13 5l7 7-7 7\"/></svg>",
    "keywords": ["avif to png", "decode avif"]
  },
  {
    "id": "bmp-to-png",
    "title": "BMP to PNG Converter",
    "description": "Convert uncompressed Windows BMP bitmaps into compact lossless PNG images.",
    "slug": "bmp-to-png",
    "category": "Images",
    "subcategory": "Convert, Resize & Batch",
    "component": "img-convert-optimize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M5 12h14M13 5l7 7-7 7\"/></svg>",
    "keywords": ["bmp to png", "bitmap converter"]
  },
  {
    "id": "gif-to-png",
    "title": "GIF to PNG Converter",
    "description": "Convert static GIF files into crisp PNG images singly or in batch ZIP downloads.",
    "slug": "gif-to-png",
    "category": "Images",
    "subcategory": "Convert, Resize & Batch",
    "component": "img-convert-optimize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M5 12h14M13 5l7 7-7 7\"/></svg>",
    "keywords": ["gif to png", "convert gif"]
  },
  {
    "id": "image-dimensions",
    "title": "Image Dimensions & Print DPI Inspector",
    "description": "Check exact pixel width, height, aspect ratio, megapixels, and 300/150 DPI print size.",
    "slug": "image-dimensions",
    "category": "Images",
    "subcategory": "Convert, Resize & Batch",
    "component": "img-convert-optimize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M3 7h18v10H3zM7 7v3m4-3v2m4-2v3\"/></svg>",
    "keywords": ["image dimensions", "aspect ratio check", "print dpi"]
  },
  {
    "id": "image-to-base64",
    "title": "Image to Base64 Data URI",
    "description": "Encode any image locally into Base64 Data URI, HTML <img>, and CSS background snippets.",
    "slug": "image-to-base64",
    "category": "Images",
    "subcategory": "Convert, Resize & Batch",
    "component": "img-convert-optimize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M16 18l6-6-6-6M8 6l-6 6 6 6\"/></svg>",
    "keywords": ["image to base64", "data uri generator", "inline img"]
  },
  {
    "id": "image-filters",
    "title": "Photo Film Filters Studio",
    "description": "Apply Noir, Warm Sunset, Matte Fade, Grayscale, Sepia, and Invert film presets with intensity control.",
    "slug": "image-filters",
    "category": "Images",
    "subcategory": "Filters, Effects & Color",
    "component": "img-effects-lab",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"8\" r=\"5\"/><circle cx=\"8.5\" cy=\"15\" r=\"5\"/><circle cx=\"15.5\" cy=\"15\" r=\"5\"/></svg>",
    "keywords": ["image filters", "photo presets", "film filter"]
  },
  {
    "id": "image-effects",
    "title": "21+ Image Effects Lab",
    "description": "Experiment with Duotone, Halftone, Sketch, Emboss, Sobel Edges, Posterize, Solarize, and more.",
    "slug": "image-effects",
    "category": "Images",
    "subcategory": "Filters, Effects & Color",
    "component": "img-effects-lab",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M12 3l2.5 5.5L20 11l-5.5 2.5L12 19l-2.5-5.5L4 11l5.5-2.5z\"/></svg>",
    "keywords": ["image effects", "duotone halftone", "sobel sketch"]
  },
  {
    "id": "grayscale-image",
    "title": "Grayscale Black & White Converter",
    "description": "Convert full-color photographs into luminance-weighted black and white PNG images.",
    "slug": "grayscale-image",
    "category": "Images",
    "subcategory": "Filters, Effects & Color",
    "component": "img-effects-lab",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 3v18\"/></svg>",
    "keywords": ["grayscale image", "black and white photo"]
  },
  {
    "id": "sepia-filter",
    "title": "Sepia Vintage Tone Filter",
    "description": "Apply warm antique sepia film toning to photos client-side.",
    "slug": "sepia-filter",
    "category": "Images",
    "subcategory": "Filters, Effects & Color",
    "component": "img-effects-lab",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/></svg>",
    "keywords": ["sepia filter", "vintage brown tone"]
  },
  {
    "id": "invert-image",
    "title": "Invert Image Colors (Negative)",
    "description": "Create an exact RGB negative inversion of any photo, diagram, or scan.",
    "slug": "invert-image",
    "category": "Images",
    "subcategory": "Filters, Effects & Color",
    "component": "img-effects-lab",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M12 2a10 10 0 1 0 10 10H12V2z\"/></svg>",
    "keywords": ["invert image colors", "photo negative"]
  },
  {
    "id": "duotone-generator",
    "title": "Duotone Two-Tone Effect",
    "description": "Map image shadows and highlights linearly between any two custom brand colors.",
    "slug": "duotone-generator",
    "category": "Images",
    "subcategory": "Filters, Effects & Color",
    "component": "img-effects-lab",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"9\" cy=\"12\" r=\"6\"/><circle cx=\"15\" cy=\"12\" r=\"6\"/></svg>",
    "keywords": ["duotone generator", "spotify duotone", "two color tint"]
  },
  {
    "id": "posterize-image",
    "title": "Posterize Color Quantizer",
    "description": "Reduce smooth image gradients into bold flat poster-art tonal bands.",
    "slug": "posterize-image",
    "category": "Images",
    "subcategory": "Filters, Effects & Color",
    "component": "img-effects-lab",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 18h16M4 12h16M4 6h16\"/></svg>",
    "keywords": ["posterize image", "pop art bands"]
  },
  {
    "id": "threshold-image",
    "title": "Pure Black & White Threshold",
    "description": "Convert photos or scans into stark 1-bit monochrome with an adjustable luminance cutoff.",
    "slug": "threshold-image",
    "category": "Images",
    "subcategory": "Filters, Effects & Color",
    "component": "img-effects-lab",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M3 21L21 3\"/></svg>",
    "keywords": ["threshold image", "1 bit monochrome", "high contrast scan"]
  },
  {
    "id": "emboss-image",
    "title": "3D Emboss Relief Filter",
    "description": "Apply a directional 3×3 convolution emboss kernel for raised stone relief texture.",
    "slug": "emboss-image",
    "category": "Images",
    "subcategory": "Filters, Effects & Color",
    "component": "img-effects-lab",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><polygon points=\"12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2\"/></svg>",
    "keywords": ["emboss image", "3d relief filter"]
  },
  {
    "id": "edge-detection",
    "title": "Sobel Edge Detection Filter",
    "description": "Extract horizontal and vertical gradient outlines using a full Sobel edge operator.",
    "slug": "edge-detection",
    "category": "Images",
    "subcategory": "Filters, Effects & Color",
    "component": "img-effects-lab",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M3 17l6-6 4 4 8-8\"/></svg>",
    "keywords": ["edge detection", "sobel outlines", "find edges"]
  },
  {
    "id": "photo-to-sketch",
    "title": "Photo to Pencil Sketch",
    "description": "Transform photos into clean dark-on-paper graphite sketch linework.",
    "slug": "photo-to-sketch",
    "category": "Images",
    "subcategory": "Filters, Effects & Color",
    "component": "img-effects-lab",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M12 19l7-7 3 3-7 7-3-3zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18\"/></svg>",
    "keywords": ["photo to sketch", "pencil drawing", "line art"]
  },
  {
    "id": "halftone-generator",
    "title": "Comic Halftone Dot Generator",
    "description": "Render images as variable-radius comic print dot screens with customizable ink color.",
    "slug": "halftone-generator",
    "category": "Images",
    "subcategory": "Filters, Effects & Color",
    "component": "img-effects-lab",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"7\" cy=\"7\" r=\"2\"/><circle cx=\"17\" cy=\"7\" r=\"3\"/><circle cx=\"7\" cy=\"17\" r=\"3\"/><circle cx=\"17\" cy=\"17\" r=\"1.5\"/></svg>",
    "keywords": ["halftone generator", "dot screen", "comic print"]
  },
  {
    "id": "pixel-art-maker",
    "title": "Full-Image Pixel Art Maker",
    "description": "Downsample any photo into crisp retro pixel-art blocks with adjustable block size.",
    "slug": "pixel-art-maker",
    "category": "Images",
    "subcategory": "Filters, Effects & Color",
    "component": "img-effects-lab",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z\"/></svg>",
    "keywords": ["pixel art maker", "8bit image", "mosaic generator"]
  },
  {
    "id": "colorize-image",
    "title": "Monochrome Colorize Tint",
    "description": "Blend a custom hue cleanly across grayscale or color photos with intensity sliders.",
    "slug": "colorize-image",
    "category": "Images",
    "subcategory": "Filters, Effects & Color",
    "component": "img-effects-lab",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z\"/></svg>",
    "keywords": ["colorize image", "photo tint"]
  },
  {
    "id": "vignette-effect",
    "title": "Radial Vignette Effect",
    "description": "Darken peripheral edges smoothly with radial falloff to draw focus to the center.",
    "slug": "vignette-effect",
    "category": "Images",
    "subcategory": "Filters, Effects & Color",
    "component": "img-effects-lab",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/></svg>",
    "keywords": ["vignette effect", "darken edges"]
  },
  {
    "id": "film-grain",
    "title": "Analog Film Grain Adder",
    "description": "Add realistic organic analog luminance grain over digital photos and renders.",
    "slug": "film-grain",
    "category": "Images",
    "subcategory": "Filters, Effects & Color",
    "component": "img-effects-lab",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"6\" cy=\"6\" r=\"1\"/><circle cx=\"14\" cy=\"8\" r=\"1\"/><circle cx=\"9\" cy=\"15\" r=\"1\"/><circle cx=\"17\" cy=\"16\" r=\"1\"/><circle cx=\"11\" cy=\"11\" r=\"1\"/></svg>",
    "keywords": ["film grain", "analog texture", "add noise photo"]
  },
  {
    "id": "blur-image",
    "title": "Soft Background Blur Tool",
    "description": "Apply adjustable blur to photos cleanly for hero backgrounds, UI cards, or privacy.",
    "slug": "blur-image",
    "category": "Images",
    "subcategory": "Filters, Effects & Color",
    "component": "img-effects-lab",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"7\" opacity=\"0.5\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/></svg>",
    "keywords": ["blur image", "gaussian blur", "soft background"]
  },
  {
    "id": "sharpen-image",
    "title": "Unsharp Kernel Image Sharpener",
    "description": "Boost fine edge crispness using an adjustable convolution sharpening filter.",
    "slug": "sharpen-image",
    "category": "Images",
    "subcategory": "Filters, Effects & Color",
    "component": "img-effects-lab",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><polygon points=\"12 3 20 19 4 19 12 3\"/></svg>",
    "keywords": ["sharpen image", "enhance crispness"]
  },
  {
    "id": "gamma-correction",
    "title": "Photo Gamma Correction",
    "description": "Lift dark shadows or deepen bright midtones smoothly without clipping white highlights.",
    "slug": "gamma-correction",
    "category": "Images",
    "subcategory": "Filters, Effects & Color",
    "component": "img-effects-lab",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 20Q10 6 20 4\"/></svg>",
    "keywords": ["gamma correction", "midtone exposure"]
  },
  {
    "id": "hue-shift",
    "title": "Color Hue Wheel Rotator",
    "description": "Shift every pixel color smoothly 0°–360° around the hue wheel.",
    "slug": "hue-shift",
    "category": "Images",
    "subcategory": "Filters, Effects & Color",
    "component": "img-effects-lab",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M21 12a9 9 0 1 1-3-6.7\"/><path d=\"M21 3v6h-6\"/></svg>",
    "keywords": ["hue shift", "rotate colors", "recolor photo"]
  },
  {
    "id": "solarize-image",
    "title": "Sabattier Solarize Effect",
    "description": "Partially invert tonal regions above a luminance threshold for surreal darkroom effects.",
    "slug": "solarize-image",
    "category": "Images",
    "subcategory": "Filters, Effects & Color",
    "component": "img-effects-lab",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"5\"/><path d=\"M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2\"/></svg>",
    "keywords": ["solarize image", "sabattier darkroom"]
  },
  {
    "id": "image-color-blindness",
    "title": "Image Color Blindness Check",
    "description": "Inspect screenshots and charts across Protanopia, Deuteranopia, Tritanopia, and Achromatopsia.",
    "slug": "image-color-blindness",
    "category": "Images",
    "subcategory": "Filters, Effects & Color",
    "component": "img-effects-lab",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/></svg>",
    "keywords": ["color blindness check", "accessibility contrast", "deuteranopia"]
  },
  {
    "id": "color-blindness-simulator",
    "title": "Color Vision Deficiency Simulator",
    "description": "Preview UI graphics and charts under four clinical color vision deficiency matrices.",
    "slug": "color-blindness-simulator",
    "category": "Images",
    "subcategory": "Filters, Effects & Color",
    "component": "img-effects-lab",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/></svg>",
    "keywords": ["color blindness simulator", "protanopia tritanopia"]
  },
  {
    "id": "color-extractor",
    "title": "Dominant Color Extractor",
    "description": "Extract dominant HEX colors with percentage coverage and CSS custom properties from any photo.",
    "slug": "color-extractor",
    "category": "Images",
    "subcategory": "Filters, Effects & Color",
    "component": "img-effects-lab",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M20 7l-9 9-4-4 9-9 4 4zM4 20l4-1-3-3-1 4z\"/></svg>",
    "keywords": ["color extractor", "dominant colors", "photo palette"]
  },
  {
    "id": "image-palette",
    "title": "CSS Palette from Photo",
    "description": "Generate copy-ready CSS :root color variables and HEX swatches from any uploaded photo.",
    "slug": "image-palette",
    "category": "Images",
    "subcategory": "Filters, Effects & Color",
    "component": "img-effects-lab",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"5\" width=\"5\" height=\"14\" rx=\"1\"/><rect x=\"10\" y=\"5\" width=\"5\" height=\"14\" rx=\"1\"/><rect x=\"17\" y=\"5\" width=\"4\" height=\"14\" rx=\"1\"/></svg>",
    "keywords": ["image palette", "css palette", "extract swatches"]
  },
  {
    "id": "image-crop",
    "title": "Aspect Ratio Image Cropper",
    "description": "Crop images cleanly to 1:1, 4:5, 16:9, 9:16, or 4:3 ratios and download crisp PNG.",
    "slug": "image-crop",
    "category": "Images",
    "subcategory": "Crop, Stitch & Mockups",
    "component": "img-geometry-mockups",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M6 2v14a2 2 0 0 0 2 2h14M18 22V8a2 2 0 0 0-2-2H2\"/></svg>",
    "keywords": ["image cropper", "1:1 crop", "16:9 crop"]
  },
  {
    "id": "image-rotate",
    "title": "Image Rotator (90° / 180° / 270°)",
    "description": "Rotate sideways photos upright cleanly client-side with lossless canvas redraw.",
    "slug": "image-rotate",
    "category": "Images",
    "subcategory": "Crop, Stitch & Mockups",
    "component": "img-geometry-mockups",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M23 4v6h-6\"/><path d=\"M20.49 15a9 9 0 1 1-2.12-9.36L23 10\"/></svg>",
    "keywords": ["rotate image", "fix orientation"]
  },
  {
    "id": "image-transform",
    "title": "Batch Crop, Rotate & Flip",
    "description": "Apply uniform aspect cropping, rotation, and mirroring across one or many photos.",
    "slug": "image-transform",
    "category": "Images",
    "subcategory": "Crop, Stitch & Mockups",
    "component": "img-geometry-mockups",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z\"/></svg>",
    "keywords": ["batch transform", "crop rotate flip"]
  },
  {
    "id": "image-flip",
    "title": "Mirror & Flip Image",
    "description": "Flip selfies, diagrams, or logos horizontally or vertically with one click.",
    "slug": "image-flip",
    "category": "Images",
    "subcategory": "Crop, Stitch & Mockups",
    "component": "img-geometry-mockups",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M12 3v18M17 7l4 5-4 5M7 7l-4 5 4 5\"/></svg>",
    "keywords": ["flip image", "mirror photo"]
  },
  {
    "id": "batch-rotate",
    "title": "Batch Image Rotator (ZIP)",
    "description": "Rotate or flip dozens of uploaded photos together and export all outputs in a ZIP archive.",
    "slug": "batch-rotate",
    "category": "Images",
    "subcategory": "Crop, Stitch & Mockups",
    "component": "img-geometry-mockups",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M23 4v6h-6\"/><path d=\"M20.49 15a9 9 0 1 1-2.12-9.36L23 10\"/></svg>",
    "keywords": ["batch rotate", "rotate folder images"]
  },
  {
    "id": "batch-crop",
    "title": "Batch Aspect Cropper (ZIP)",
    "description": "Center-crop many images to 1:1, 4:5, or 16:9 simultaneously and save as ZIP.",
    "slug": "batch-crop",
    "category": "Images",
    "subcategory": "Crop, Stitch & Mockups",
    "component": "img-geometry-mockups",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M6 2v14a2 2 0 0 0 2 2h14M18 22V8a2 2 0 0 0-2-2H2\"/></svg>",
    "keywords": ["batch crop", "bulk aspect ratio crop"]
  },
  {
    "id": "image-split",
    "title": "Image Tile Grid Splitter",
    "description": "Slice any image into an R×C grid of equal tiles for carousels or prints with ZIP export.",
    "slug": "image-split",
    "category": "Images",
    "subcategory": "Crop, Stitch & Mockups",
    "component": "img-geometry-mockups",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M3 9h18M3 15h18M9 3v18M15 3v18\"/></svg>",
    "keywords": ["split image grid", "carousel slicer", "tile image"]
  },
  {
    "id": "image-combine",
    "title": "Image Combiner & Joiner",
    "description": "Combine multiple images vertically or horizontally with adjustable spacing.",
    "slug": "image-combine",
    "category": "Images",
    "subcategory": "Crop, Stitch & Mockups",
    "component": "img-geometry-mockups",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"4\" width=\"8\" height=\"16\" rx=\"1\"/><rect x=\"13\" y=\"4\" width=\"8\" height=\"16\" rx=\"1\"/></svg>",
    "keywords": ["combine images", "merge photos", "join images"]
  },
  {
    "id": "screenshot-stitch-vertical",
    "title": "Vertical Screenshot Stitcher",
    "description": "Stack multiple chat, article, or mobile screenshots cleanly into one long vertical PNG.",
    "slug": "screenshot-stitch-vertical",
    "category": "Images",
    "subcategory": "Crop, Stitch & Mockups",
    "component": "img-geometry-mockups",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"5\" y=\"2\" width=\"14\" height=\"8\" rx=\"1\"/><rect x=\"5\" y=\"14\" width=\"14\" height=\"8\" rx=\"1\"/></svg>",
    "keywords": ["stitch screenshots vertical", "long screenshot"]
  },
  {
    "id": "screenshot-stitch-horizontal",
    "title": "Side-by-Side Image Stitcher",
    "description": "Arrange comparison screenshots or slides side-by-side horizontally with uniform height.",
    "slug": "screenshot-stitch-horizontal",
    "category": "Images",
    "subcategory": "Crop, Stitch & Mockups",
    "component": "img-geometry-mockups",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"2\" y=\"5\" width=\"8\" height=\"14\" rx=\"1\"/><rect x=\"14\" y=\"5\" width=\"8\" height=\"14\" rx=\"1\"/></svg>",
    "keywords": ["stitch images horizontal", "side by side image"]
  },
  {
    "id": "contact-sheet",
    "title": "Image Contact Sheet Grid",
    "description": "Lay out multiple images in a clean labeled grid PNG with filenames underneath.",
    "slug": "contact-sheet",
    "category": "Images",
    "subcategory": "Crop, Stitch & Mockups",
    "component": "img-geometry-mockups",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\"/></svg>",
    "keywords": ["contact sheet", "photo proof sheet", "grid gallery"]
  },
  {
    "id": "image-border",
    "title": "Add Photo Border & Frame",
    "description": "Add customizable solid borders and mat margins around photos before printing or sharing.",
    "slug": "image-border",
    "category": "Images",
    "subcategory": "Crop, Stitch & Mockups",
    "component": "img-geometry-mockups",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><rect x=\"7\" y=\"7\" width=\"10\" height=\"10\"/></svg>",
    "keywords": ["image border", "photo frame", "polaroid mat"]
  },
  {
    "id": "rounded-corners",
    "title": "Rounded Corners Image Tool",
    "description": "Apply smooth transparent rounded corners of any pixel radius and export crisp PNG.",
    "slug": "rounded-corners",
    "category": "Images",
    "subcategory": "Crop, Stitch & Mockups",
    "component": "img-geometry-mockups",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"6\"/></svg>",
    "keywords": ["rounded corners", "round image", "transparent corners png"]
  },
  {
    "id": "circle-crop",
    "title": "Circle Avatar Cropper",
    "description": "Crop portraits or logos cleanly into transparent circular PNG avatars.",
    "slug": "circle-crop",
    "category": "Images",
    "subcategory": "Crop, Stitch & Mockups",
    "component": "img-geometry-mockups",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"9\"/></svg>",
    "keywords": ["circle crop", "profile avatar", "round png"]
  },
  {
    "id": "browser-mockup",
    "title": "Browser Window Screenshot Mockup",
    "description": "Wrap web UI screenshots in a sleek browser titlebar with custom URL and backdrop.",
    "slug": "browser-mockup",
    "category": "Images",
    "subcategory": "Crop, Stitch & Mockups",
    "component": "img-geometry-mockups",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/><path d=\"M2 9h20\"/></svg>",
    "keywords": ["browser mockup", "website frame"]
  },
  {
    "id": "macos-window-frame",
    "title": "macOS Window Frame Mockup",
    "description": "Place app screenshots inside a macOS window titlebar with traffic-light controls.",
    "slug": "macos-window-frame",
    "category": "Images",
    "subcategory": "Crop, Stitch & Mockups",
    "component": "img-geometry-mockups",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"3\"/><circle cx=\"6\" cy=\"7.5\" r=\"1\"/><circle cx=\"9\" cy=\"7.5\" r=\"1\"/></svg>",
    "keywords": ["macos window mockup", "mac screenshot frame"]
  },
  {
    "id": "windows-window-frame",
    "title": "Windows Desktop Window Mockup",
    "description": "Frame app screenshots in a crisp Windows-style desktop window bar with caption controls.",
    "slug": "windows-window-frame",
    "category": "Images",
    "subcategory": "Crop, Stitch & Mockups",
    "component": "img-geometry-mockups",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"1\"/><path d=\"M2 8h20M16 6h4\"/></svg>",
    "keywords": ["windows mockup", "desktop screenshot frame"]
  },
  {
    "id": "phone-mockup",
    "title": "Smartphone Frame Mockup",
    "description": "Display mobile UI screenshots inside a dark bezel smartphone frame with backdrop.",
    "slug": "phone-mockup",
    "category": "Images",
    "subcategory": "Crop, Stitch & Mockups",
    "component": "img-geometry-mockups",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"3\"/><path d=\"M10 5h4\"/></svg>",
    "keywords": ["phone mockup", "iphone mockup", "mobile screenshot"]
  },
  {
    "id": "laptop-mockup",
    "title": "Laptop Screen Mockup",
    "description": "Present desktop screenshots framed cleanly inside a laptop screen and base silhouette.",
    "slug": "laptop-mockup",
    "category": "Images",
    "subcategory": "Crop, Stitch & Mockups",
    "component": "img-geometry-mockups",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"4\" y=\"4\" width=\"16\" height=\"12\" rx=\"2\"/><path d=\"M2 18h20\"/></svg>",
    "keywords": ["laptop mockup", "macbook frame"]
  },
  {
    "id": "image-metadata",
    "title": "Image Metadata & Segment Inspector",
    "description": "Inspect camera model, lens, timestamps, GPS coordinates, and binary segments in photos.",
    "slug": "image-metadata",
    "category": "Images",
    "subcategory": "Metadata & Background Removal",
    "component": "img-icons-bg-pdf",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 16v-4M12 8h.01\"/></svg>",
    "keywords": ["image metadata", "exif viewer", "gps photo check"]
  },
  {
    "id": "remove-metadata",
    "title": "Lossless EXIF & GPS Remover",
    "description": "Strip camera, software, and GPS metadata segments losslessly from JPEG and PNG images.",
    "slug": "remove-metadata",
    "category": "Images",
    "subcategory": "Metadata & Background Removal",
    "component": "img-icons-bg-pdf",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z\"/><path d=\"M9 12l2 2 4-4\"/></svg>",
    "keywords": ["remove metadata", "strip exif", "privacy photo"]
  },
  {
    "id": "remove-background",
    "title": "Solid Background Remover (PNG)",
    "description": "Key out solid studio or logo backgrounds into clean alpha transparency with edge feathering.",
    "slug": "remove-background",
    "category": "Images",
    "subcategory": "Metadata & Background Removal",
    "component": "img-icons-bg-pdf",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" stroke-dasharray=\"3 3\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/></svg>",
    "keywords": ["remove background", "transparent png", "cutout logo"]
  },
  {
    "id": "remove-white-background",
    "title": "White Background Remover",
    "description": "Make white paper or product backgrounds transparent cleanly for overlays and decks.",
    "slug": "remove-white-background",
    "category": "Images",
    "subcategory": "Metadata & Background Removal",
    "component": "img-icons-bg-pdf",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M9 9h6v6H9z\"/></svg>",
    "keywords": ["remove white background", "transparent logo"]
  },
  {
    "id": "signature-extractor",
    "title": "Handwritten Signature Extractor",
    "description": "Lift dark ink signatures cleanly off scanned paper into a transparent PNG overlay.",
    "slug": "signature-extractor",
    "category": "Images",
    "subcategory": "Metadata & Background Removal",
    "component": "img-icons-bg-pdf",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M3 17c3-5 5 2 8-3s4 3 10-1M3 21h18\"/></svg>",
    "keywords": ["signature extractor", "transparent signature", "pdf signing ink"]
  },
  {
    "id": "green-screen-remover",
    "title": "Chroma Key Green Screen Remover",
    "description": "Remove green or blue studio screen colors with tolerance and edge feather sliders.",
    "slug": "green-screen-remover",
    "category": "Images",
    "subcategory": "Metadata & Background Removal",
    "component": "img-icons-bg-pdf",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"12\" cy=\"11\" r=\"3\"/><path d=\"M7 18a5 5 0 0 1 10 0\"/></svg>",
    "keywords": ["green screen remover", "chroma key", "cutout backdrop"]
  },
  {
    "id": "favicon-generator",
    "title": "Complete Favicon Pack Generator",
    "description": "Build multi-size favicon.ico, Apple Touch PNGs, PWA icons, and site.webmanifest in a ZIP.",
    "slug": "favicon-generator",
    "category": "Images",
    "subcategory": "Icons, Wallpapers & PDF Bridge",
    "component": "img-icons-bg-pdf",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><polygon points=\"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2\"/></svg>",
    "keywords": ["favicon generator", "favicon.ico", "pwa icon pack"]
  },
  {
    "id": "text-favicon",
    "title": "Letter & Emoji Favicon Maker",
    "description": "Design a crisp monogram or emoji favicon with custom shape and download favicon.ico or ZIP.",
    "slug": "text-favicon",
    "category": "Images",
    "subcategory": "Icons, Wallpapers & PDF Bridge",
    "component": "img-icons-bg-pdf",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4\"/><path d=\"M9 9h6M12 9v7\"/></svg>",
    "keywords": ["text favicon", "emoji favicon", "monogram icon"]
  },
  {
    "id": "image-to-ico",
    "title": "Image to Multi-Size .ICO Converter",
    "description": "Convert PNG, JPG, or logos into an authentic multi-resolution Windows favicon.ico binary.",
    "slug": "image-to-ico",
    "category": "Images",
    "subcategory": "Icons, Wallpapers & PDF Bridge",
    "component": "img-icons-bg-pdf",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"/><path d=\"M14 2v6h6\"/></svg>",
    "keywords": ["image to ico", "png to ico", "windows icon"]
  },
  {
    "id": "app-icon-generator",
    "title": "iOS & Android App Icon Generator",
    "description": "Generate every standard iOS, Android, and Play Store PNG icon dimension in one ZIP.",
    "slug": "app-icon-generator",
    "category": "Images",
    "subcategory": "Icons, Wallpapers & PDF Bridge",
    "component": "img-icons-bg-pdf",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/></svg>",
    "keywords": ["app icon generator", "ios launcher icon", "android adaptive"]
  },
  {
    "id": "sprite-sheet-generator",
    "title": "CSS Sprite Sheet Generator",
    "description": "Pack icons into one PNG sprite atlas alongside ready-to-paste CSS background-position rules.",
    "slug": "sprite-sheet-generator",
    "category": "Images",
    "subcategory": "Icons, Wallpapers & PDF Bridge",
    "component": "img-icons-bg-pdf",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\"/><path d=\"M14 17h7\"/></svg>",
    "keywords": ["sprite sheet", "css sprite", "texture atlas"]
  },
  {
    "id": "placeholder-image",
    "title": "Placeholder Dummy Image Maker",
    "description": "Create custom-sized placeholder PNGs with custom dimensions, label text, and brand colors.",
    "slug": "placeholder-image",
    "category": "Images",
    "subcategory": "Icons, Wallpapers & PDF Bridge",
    "component": "img-icons-bg-pdf",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M3 19l18-14\"/></svg>",
    "keywords": ["placeholder image", "dummy png", "wireframe box"]
  },
  {
    "id": "svg-to-png",
    "title": "SVG Vector to Crisp PNG",
    "description": "Sanitize SVG markup cleanly and rasterize at custom high-DPI pixel dimensions.",
    "slug": "svg-to-png",
    "category": "Images",
    "subcategory": "Icons, Wallpapers & PDF Bridge",
    "component": "img-icons-bg-pdf",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M12 2l9 5v10l-9 5-9-5V7l9-5z\"/></svg>",
    "keywords": ["svg to png", "rasterize svg", "export vector"]
  },
  {
    "id": "background-generator",
    "title": "Wallpaper & Backdrop Generator",
    "description": "Generate smooth layered radial gradient wallpapers in PNG format for decks and headers.",
    "slug": "background-generator",
    "category": "Images",
    "subcategory": "Icons, Wallpapers & PDF Bridge",
    "component": "img-icons-bg-pdf",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"3\"/></svg>",
    "keywords": ["background generator", "gradient wallpaper"]
  },
  {
    "id": "mesh-gradient-generator",
    "title": "Mesh Gradient Wallpaper Studio",
    "description": "Blend soft multi-color radial orbs into organic high-resolution mesh gradient PNGs.",
    "slug": "mesh-gradient-generator",
    "category": "Images",
    "subcategory": "Icons, Wallpapers & PDF Bridge",
    "component": "img-icons-bg-pdf",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"9\" cy=\"10\" r=\"5\"/><circle cx=\"15\" cy=\"14\" r=\"5\"/></svg>",
    "keywords": ["mesh gradient", "aura gradient png"]
  },
  {
    "id": "pattern-generator",
    "title": "Geometric Pattern PNG Maker",
    "description": "Generate repeating circle-and-grid geometric PNG tiles with live scale and palette pickers.",
    "slug": "pattern-generator",
    "category": "Images",
    "subcategory": "Icons, Wallpapers & PDF Bridge",
    "component": "img-icons-bg-pdf",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"7\" cy=\"7\" r=\"2\"/><circle cx=\"17\" cy=\"7\" r=\"2\"/><circle cx=\"7\" cy=\"17\" r=\"2\"/><circle cx=\"17\" cy=\"17\" r=\"2\"/></svg>",
    "keywords": ["pattern generator", "seamless tile png"]
  },
  {
    "id": "noise-texture-generator",
    "title": "Subtle Grain & Noise Texture PNG",
    "description": "Synthesize fine monochrome paper grain textures at customizable density as downloadable PNGs.",
    "slug": "noise-texture-generator",
    "category": "Images",
    "subcategory": "Icons, Wallpapers & PDF Bridge",
    "component": "img-icons-bg-pdf",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M8 9h.01M14 9h.01M11 13h.01M16 15h.01M7 15h.01\"/></svg>",
    "keywords": ["noise texture png", "grain overlay"]
  },
  {
    "id": "css-pattern-generator",
    "title": "Pure CSS Background Pattern Maker",
    "description": "Design dots, blueprint grids, diagonal stripes, or checkerboard CSS backgrounds with 1-click copy.",
    "slug": "css-pattern-generator",
    "category": "Images",
    "subcategory": "Icons, Wallpapers & PDF Bridge",
    "component": "img-icons-bg-pdf",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 4l16 16M4 12l8 8M12 4l8 8\"/></svg>",
    "keywords": ["css pattern generator", "css gradient pattern"]
  },
  {
    "id": "gif-maker",
    "title": "Animated GIF Maker",
    "description": "Compile a sequence of uploaded images into a smooth looping GIF89a animation offline.",
    "slug": "gif-maker",
    "category": "Images",
    "subcategory": "Icons, Wallpapers & PDF Bridge",
    "component": "img-icons-bg-pdf",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M10 9l5 3-5 3V9z\"/></svg>",
    "keywords": ["gif maker", "create animated gif"]
  },
  {
    "id": "gif-frames",
    "title": "Animated GIF Frame Extractor",
    "description": "Split animated GIF files into individual downloadable PNG frames locally in browser.",
    "slug": "gif-frames",
    "category": "Images",
    "subcategory": "Icons, Wallpapers & PDF Bridge",
    "component": "img-icons-bg-pdf",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"5\" width=\"14\" height=\"14\" rx=\"2\"/><path d=\"M7 3h12a2 2 0 0 1 2 2v12\"/></svg>",
    "keywords": ["gif frames", "split gif", "gif to png frames"]
  },
  {
    "id": "webcam-photo",
    "title": "Browser Webcam Photo Booth",
    "description": "Capture crisp PNG snapshots directly from your device webcam without leaving your browser.",
    "slug": "webcam-photo",
    "category": "Images",
    "subcategory": "Icons, Wallpapers & PDF Bridge",
    "component": "img-icons-bg-pdf",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z\"/><circle cx=\"12\" cy=\"13\" r=\"4\"/></svg>",
    "keywords": ["webcam photo", "camera snapshot", "take photo online"]
  },
  {
    "id": "images-to-pdf",
    "title": "Images to PDF Combiner",
    "description": "Merge PNG, JPG, and WebP images cleanly into a single A4 or full-bleed PDF document.",
    "slug": "images-to-pdf",
    "category": "Images",
    "subcategory": "Icons, Wallpapers & PDF Bridge",
    "component": "img-icons-bg-pdf",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"/><path d=\"M9 15l3-3 3 3\"/></svg>",
    "keywords": ["images to pdf", "jpg to pdf", "png to pdf"]
  },
  {
    "id": "pdf-to-images",
    "title": "PDF Pages to PNG Images",
    "description": "Render every page of any PDF locally into high-resolution PNG images via PDF.js.",
    "slug": "pdf-to-images",
    "category": "Images",
    "subcategory": "Icons, Wallpapers & PDF Bridge",
    "component": "img-icons-bg-pdf",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"/><rect x=\"8\" y=\"11\" width=\"8\" height=\"6\" rx=\"1\"/></svg>",
    "keywords": ["pdf to images", "pdf to png", "render pdf"]
  },
  {
    "id": "pdf-images",
    "title": "Extract Embedded PDF Images",
    "description": "Inspect PDF XObjects and extract embedded JPEG image streams cleanly without screenshots.",
    "slug": "pdf-images",
    "category": "Images",
    "subcategory": "Icons, Wallpapers & PDF Bridge",
    "component": "img-icons-bg-pdf",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><circle cx=\"8.5\" cy=\"8.5\" r=\"1.5\"/><path d=\"M21 15l-5-5L5 21\"/></svg>",
    "keywords": ["extract pdf images", "pdf embedded jpeg"]
  },
  {
    "id": "pdf-viewer",
    "title": "PDF Reader & Text Search Viewer",
    "description": "Read PDFs privately offline with zoom, page controls, and full-text search jump.",
    "slug": "pdf-viewer",
    "category": "PDF",
    "subcategory": "View, Compare & Export",
    "component": "pdf-view-compare",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"/><circle cx=\"11\" cy=\"14\" r=\"3\"/><path d=\"M15 18l-2-2\"/></svg>",
    "keywords": ["pdf viewer", "read pdf online", "search pdf"]
  },
  {
    "id": "pdf-presentation",
    "title": "PDF Fullscreen Presentation Mode",
    "description": "Present PDF slide decks cleanly in fullscreen with next/previous slide controls.",
    "slug": "pdf-presentation",
    "category": "PDF",
    "subcategory": "View, Compare & Export",
    "component": "pdf-view-compare",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"2\" y=\"3\" width=\"20\" height=\"14\" rx=\"2\"/><path d=\"M12 17v4M8 21h8\"/></svg>",
    "keywords": ["pdf presentation", "fullscreen slides", "slideshow pdf"]
  },
  {
    "id": "pdf-compare",
    "title": "Compare Two PDFs (Visual Diff)",
    "description": "Compare original and revised PDF pages side-by-side or via pixel diff highlights.",
    "slug": "pdf-compare",
    "category": "PDF",
    "subcategory": "View, Compare & Export",
    "component": "pdf-view-compare",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M12 3v18M4 6h5v12H4zM15 6h5v12h-5z\"/></svg>",
    "keywords": ["compare pdfs", "pdf diff", "revision check"]
  },
  {
    "id": "pdf-screenshot",
    "title": "PDF Page & Region Screenshot (PNG)",
    "description": "Capture crisp PNG snapshots of full PDF pages or drag to crop any exact diagram region.",
    "slug": "pdf-screenshot",
    "category": "PDF",
    "subcategory": "View, Compare & Export",
    "component": "pdf-view-compare",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M6 2v14a2 2 0 0 0 2 2h14M18 22V8a2 2 0 0 0-2-2H2\"/></svg>",
    "keywords": ["pdf screenshot", "crop pdf diagram png"]
  },
  {
    "id": "pdf-to-text",
    "title": "PDF Text Layer Extractor",
    "description": "Extract clean text page-by-page from any PDF locally with copy and .txt export.",
    "slug": "pdf-to-text",
    "category": "PDF",
    "subcategory": "View, Compare & Export",
    "component": "pdf-view-compare",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"/><path d=\"M8 13h8M8 17h6\"/></svg>",
    "keywords": ["pdf to text", "extract text pdf", "copy pdf text"]
  },
  {
    "id": "pdf-word-counter",
    "title": "PDF Word & Page Count Analyzer",
    "description": "Count total words, characters, estimated reading time, and per-page stats across PDFs.",
    "slug": "pdf-word-counter",
    "category": "PDF",
    "subcategory": "View, Compare & Export",
    "component": "pdf-view-compare",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 7h16M4 12h12M4 17h8\"/></svg>",
    "keywords": ["pdf word counter", "pdf reading time"]
  },
  {
    "id": "pdf-to-html",
    "title": "PDF to Semantic HTML",
    "description": "Convert PDF text layers cleanly into structured semantic <article> and <section> HTML.",
    "slug": "pdf-to-html",
    "category": "PDF",
    "subcategory": "View, Compare & Export",
    "component": "pdf-view-compare",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M16 18l6-6-6-6M8 6l-6 6 6 6\"/></svg>",
    "keywords": ["pdf to html", "semantic html from pdf"]
  },
  {
    "id": "pdf-to-webp",
    "title": "PDF Pages to WebP Converter",
    "description": "Render every page of a PDF locally to lightweight WebP images with ZIP bundle download.",
    "slug": "pdf-to-webp",
    "category": "PDF",
    "subcategory": "View, Compare & Export",
    "component": "pdf-view-compare",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2\"/><path d=\"M21 15l-5-5L5 20\"/></svg>",
    "keywords": ["pdf to webp", "convert pdf webp"]
  },
  {
    "id": "pdf-to-jpg",
    "title": "PDF Pages to JPG Converter",
    "description": "Rasterize PDF documents into high-DPI JPEG page images singly or inside a ZIP.",
    "slug": "pdf-to-jpg",
    "category": "PDF",
    "subcategory": "View, Compare & Export",
    "component": "pdf-view-compare",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2\"/><path d=\"M21 15l-5-5L5 20\"/></svg>",
    "keywords": ["pdf to jpg", "pdf to jpeg"]
  },
  {
    "id": "pdf-to-png",
    "title": "PDF Pages to Lossless PNG",
    "description": "Export PDF pages into crisp lossless PNG renders at up to 144 DPI with batch ZIP download.",
    "slug": "pdf-to-png",
    "category": "PDF",
    "subcategory": "View, Compare & Export",
    "component": "pdf-view-compare",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2\"/><path d=\"M21 15l-5-5L5 20\"/></svg>",
    "keywords": ["pdf to png", "render pdf lossless"]
  },
  {
    "id": "pdf-merge",
    "title": "Merge Multiple PDFs",
    "description": "Combine multiple PDF documents in custom order into one clean PDF offline.",
    "slug": "pdf-merge",
    "category": "PDF",
    "subcategory": "Organize, Split & Impose",
    "component": "pdf-pages-organize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M8 7H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3\"/><rect x=\"8\" y=\"2\" width=\"13\" height=\"13\" rx=\"2\"/></svg>",
    "keywords": ["merge pdf", "combine pdfs", "join pdf"]
  },
  {
    "id": "pdf-split",
    "title": "Split PDF by Page or Range",
    "description": "Split multi-page PDFs into single-page PDFs, N-page chunks (ZIP), or custom page ranges.",
    "slug": "pdf-split",
    "category": "PDF",
    "subcategory": "Organize, Split & Impose",
    "component": "pdf-pages-organize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5\"/></svg>",
    "keywords": ["split pdf", "burst pdf pages", "zip split"]
  },
  {
    "id": "pdf-extract",
    "title": "Extract Selected PDF Pages",
    "description": "Pick specific pages or ranges (e.g. 1, 3-5) and export them as a new standalone PDF.",
    "slug": "pdf-extract",
    "category": "PDF",
    "subcategory": "Organize, Split & Impose",
    "component": "pdf-pages-organize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"/><path d=\"M9 14l3-3 3 3\"/></svg>",
    "keywords": ["extract pdf pages", "save selected pages"]
  },
  {
    "id": "pdf-delete-pages",
    "title": "Delete Unwanted PDF Pages",
    "description": "Remove specified pages or page ranges cleanly from any PDF document client-side.",
    "slug": "pdf-delete-pages",
    "category": "PDF",
    "subcategory": "Organize, Split & Impose",
    "component": "pdf-pages-organize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/></svg>",
    "keywords": ["delete pdf pages", "remove pages pdf"]
  },
  {
    "id": "pdf-delete-blank",
    "title": "Remove Pages by Range",
    "description": "Drop unwanted or blank page ranges like 2-4, 9 cleanly and export trimmed PDF output.",
    "slug": "pdf-delete-blank",
    "category": "PDF",
    "subcategory": "Organize, Split & Impose",
    "component": "pdf-pages-organize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"2\"/><line x1=\"9\" y1=\"9\" x2=\"15\" y2=\"15\"/><line x1=\"15\" y1=\"9\" x2=\"9\" y2=\"15\"/></svg>",
    "keywords": ["remove pages range", "delete blank pages pdf"]
  },
  {
    "id": "pdf-extract-odd-even",
    "title": "Extract Odd or Even PDF Pages",
    "description": "Split duplex scans or documents cleanly into odd-numbered or even-numbered page PDFs.",
    "slug": "pdf-extract-odd-even",
    "category": "PDF",
    "subcategory": "Organize, Split & Impose",
    "component": "pdf-pages-organize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 7h7M4 17h7M15 7h5M15 17h5\"/></svg>",
    "keywords": ["odd even pdf", "duplex split pdf"]
  },
  {
    "id": "pdf-reorder",
    "title": "Visual PDF Page Reorder",
    "description": "Visually inspect thumbnails and shift pages left or right before exporting a reordered PDF.",
    "slug": "pdf-reorder",
    "category": "PDF",
    "subcategory": "Organize, Split & Impose",
    "component": "pdf-pages-organize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4\"/></svg>",
    "keywords": ["reorder pdf", "rearrange pages"]
  },
  {
    "id": "pdf-organizer",
    "title": "Visual PDF Page Organizer Grid",
    "description": "Move, rotate, duplicate, reverse, or remove PDF pages from an interactive visual grid.",
    "slug": "pdf-organizer",
    "category": "PDF",
    "subcategory": "Organize, Split & Impose",
    "component": "pdf-pages-organize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"8\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"8\"/><rect x=\"3\" y=\"13\" width=\"7\" height=\"8\"/><rect x=\"14\" y=\"13\" width=\"7\" height=\"8\"/></svg>",
    "keywords": ["pdf organizer", "visual pdf grid"]
  },
  {
    "id": "pdf-rotate",
    "title": "Rotate PDF Pages",
    "description": "Rotate individual pages or all pages at once in 90° steps and download corrected PDFs.",
    "slug": "pdf-rotate",
    "category": "PDF",
    "subcategory": "Organize, Split & Impose",
    "component": "pdf-pages-organize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M23 4v6h-6\"/><path d=\"M20.49 15a9 9 0 1 1-2.12-9.36L23 10\"/></svg>",
    "keywords": ["rotate pdf", "fix landscape pdf"]
  },
  {
    "id": "pdf-duplicate",
    "title": "Duplicate PDF Pages",
    "description": "Clone specific pages inside any PDF document cleanly and arrange where copies appear.",
    "slug": "pdf-duplicate",
    "category": "PDF",
    "subcategory": "Organize, Split & Impose",
    "component": "pdf-pages-organize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"9\" y=\"9\" width=\"11\" height=\"11\" rx=\"2\"/><path d=\"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1\"/></svg>",
    "keywords": ["duplicate pdf page", "copy page inside pdf"]
  },
  {
    "id": "pdf-reverse",
    "title": "Reverse PDF Page Order",
    "description": "Flip an entire PDF backwards cleanly (ideal for reversed scanner feeders).",
    "slug": "pdf-reverse",
    "category": "PDF",
    "subcategory": "Organize, Split & Impose",
    "component": "pdf-pages-organize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M12 19V5M5 12l7-7 7 7\"/></svg>",
    "keywords": ["reverse pdf pages", "invert page order"]
  },
  {
    "id": "pdf-interleave",
    "title": "Merge Front & Back Scans (Interleave)",
    "description": "Collate two PDFs alternating Front 1, Back 1, Front 2, Back 2 with optional back-order reversal.",
    "slug": "pdf-interleave",
    "category": "PDF",
    "subcategory": "Organize, Split & Impose",
    "component": "pdf-pages-organize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 6h16M4 12h16M4 18h16\"/></svg>",
    "keywords": ["interleave pdf", "alternate front back scan"]
  },
  {
    "id": "pdf-n-up",
    "title": "N-up PDF (2, 4, 6, 9 Pages/Sheet)",
    "description": "Impose multiple PDF pages onto each sheet in crisp 2-up, 4-up, 6-up, or 9-up grid layouts.",
    "slug": "pdf-n-up",
    "category": "PDF",
    "subcategory": "Organize, Split & Impose",
    "component": "pdf-pages-organize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"3\" width=\"8\" height=\"8\"/><rect x=\"13\" y=\"3\" width=\"8\" height=\"8\"/><rect x=\"3\" y=\"13\" width=\"8\" height=\"8\"/><rect x=\"13\" y=\"13\" width=\"8\" height=\"8\"/></svg>",
    "keywords": ["n-up pdf", "4 pages per sheet", "handout print pdf"]
  },
  {
    "id": "pdf-booklet",
    "title": "Saddle-Stitch PDF Booklet Maker",
    "description": "Impose document pages automatically 2-up onto landscape sheets ready to print and fold.",
    "slug": "pdf-booklet",
    "category": "PDF",
    "subcategory": "Organize, Split & Impose",
    "component": "pdf-pages-organize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z\"/><path d=\"M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z\"/></svg>",
    "keywords": ["pdf booklet maker", "saddle stitch imposition"]
  },
  {
    "id": "pdf-crop",
    "title": "Trim & Crop PDF Page Margins",
    "description": "Adjust page CropBox uniformly in points to trim white scanner margins off every page.",
    "slug": "pdf-crop",
    "category": "PDF",
    "subcategory": "Organize, Split & Impose",
    "component": "pdf-pages-organize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M6 2v14a2 2 0 0 0 2 2h14M18 22V8a2 2 0 0 0-2-2H2\"/></svg>",
    "keywords": ["crop pdf margins", "trim pdf whitespace"]
  },
  {
    "id": "pdf-resize",
    "title": "Resize PDF Paper Size (A4/Letter)",
    "description": "Scale all PDF pages proportionally onto standard A4, US Letter, A3, A5, or Legal paper.",
    "slug": "pdf-resize",
    "category": "PDF",
    "subcategory": "Organize, Split & Impose",
    "component": "pdf-pages-organize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><polyline points=\"15 3 21 3 21 9\"/><polyline points=\"9 21 3 21 3 15\"/></svg>",
    "keywords": ["resize pdf paper", "scale to a4", "letter to a4"]
  },
  {
    "id": "pdf-margins",
    "title": "Add Binding Margins to PDF",
    "description": "Expand every PDF page with crisp white margin padding for binder holes or margin notes.",
    "slug": "pdf-margins",
    "category": "PDF",
    "subcategory": "Organize, Split & Impose",
    "component": "pdf-pages-organize",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><rect x=\"7\" y=\"7\" width=\"10\" height=\"10\"/></svg>",
    "keywords": ["add margins pdf", "white margin padding"]
  },
  {
    "id": "pdf-editor",
    "title": "Interactive PDF Editor",
    "description": "Click to add text notes, drag highlight boxes, redact areas, and export clean PDFs locally.",
    "slug": "pdf-editor",
    "category": "PDF",
    "subcategory": "Edit, Sign, Redact & Stamp",
    "component": "pdf-edit-annotate",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z\"/></svg>",
    "keywords": ["pdf editor", "edit pdf free", "annotate pdf"]
  },
  {
    "id": "pdf-studio",
    "title": "All-in-One PDF Markup Studio",
    "description": "Review documents, add vector text callouts, highlight lines, and save edited PDFs offline.",
    "slug": "pdf-studio",
    "category": "PDF",
    "subcategory": "Edit, Sign, Redact & Stamp",
    "component": "pdf-edit-annotate",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M8 12h8M12 8v8\"/></svg>",
    "keywords": ["pdf studio", "pdf workspace"]
  },
  {
    "id": "pdf-annotate",
    "title": "PDF Highlighter & Annotator",
    "description": "Drag yellow highlight bars, place inline comments, and save marked-up study PDFs.",
    "slug": "pdf-annotate",
    "category": "PDF",
    "subcategory": "Edit, Sign, Redact & Stamp",
    "component": "pdf-edit-annotate",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M9 11l-6 6v3h9l3-3M22 12l-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4\"/></svg>",
    "keywords": ["annotate pdf", "highlight pdf"]
  },
  {
    "id": "pdf-sign",
    "title": "Sign PDF with Drawn or Typed Signature",
    "description": "Draw a handwritten signature or render a styled typed signature and stamp it onto any page.",
    "slug": "pdf-sign",
    "category": "PDF",
    "subcategory": "Edit, Sign, Redact & Stamp",
    "component": "pdf-edit-annotate",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M3 17c3-5 5 2 8-3s4 3 10-1M3 21h18\"/></svg>",
    "keywords": ["sign pdf", "digital signature pad"]
  },
  {
    "id": "pdf-redact",
    "title": "Secure PDF Redactor (Flatten Text)",
    "description": "Search text matches or drag black redaction boxes, then flatten pages to permanently destroy text.",
    "slug": "pdf-redact",
    "category": "PDF",
    "subcategory": "Edit, Sign, Redact & Stamp",
    "component": "pdf-edit-annotate",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M7 10h10v4H7z\"/></svg>",
    "keywords": ["redact pdf", "secure blackout", "flatten text pdf"]
  },
  {
    "id": "pdf-watermark",
    "title": "Add Diagonal Watermark to PDF",
    "description": "Stamp angled watermark text across every page with customizable opacity and color.",
    "slug": "pdf-watermark",
    "category": "PDF",
    "subcategory": "Edit, Sign, Redact & Stamp",
    "component": "pdf-edit-annotate",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z\"/></svg>",
    "keywords": ["pdf watermark", "confidential stamp"]
  },
  {
    "id": "pdf-page-numbers",
    "title": "Add Page Numbers to PDF",
    "description": "Stamp sequential page numbers (Page 1 of N, 1 / N) automatically across every PDF page.",
    "slug": "pdf-page-numbers",
    "category": "PDF",
    "subcategory": "Edit, Sign, Redact & Stamp",
    "component": "pdf-edit-annotate",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 7h16M4 17h16M10 3L8 21M16 3l-2 18\"/></svg>",
    "keywords": ["pdf page numbers", "number pages pdf"]
  },
  {
    "id": "pdf-header-footer",
    "title": "PDF Header & Footer Stamper",
    "description": "Add custom top headers and bottom footers with dynamic {p}, {n}, and {date} tokens.",
    "slug": "pdf-header-footer",
    "category": "PDF",
    "subcategory": "Edit, Sign, Redact & Stamp",
    "component": "pdf-edit-annotate",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"2\"/><path d=\"M8 7h8M8 17h8\"/></svg>",
    "keywords": ["pdf header footer", "running title pdf"]
  },
  {
    "id": "pdf-add-date",
    "title": "Add Date Stamp to PDF",
    "description": "Stamp any formatted date cleanly into the corner of every PDF page.",
    "slug": "pdf-add-date",
    "category": "PDF",
    "subcategory": "Edit, Sign, Redact & Stamp",
    "component": "pdf-edit-annotate",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M16 2v4M8 2v4M3 10h18\"/></svg>",
    "keywords": ["add date pdf", "date stamp pdf"]
  },
  {
    "id": "pdf-bates",
    "title": "Legal Bates Numbering Stamper",
    "description": "Apply sequential zero-padded Bates identifiers like CASE-000001 to every page.",
    "slug": "pdf-bates",
    "category": "PDF",
    "subcategory": "Edit, Sign, Redact & Stamp",
    "component": "pdf-edit-annotate",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 6h16M4 12h10M4 18h14\"/></svg>",
    "keywords": ["bates numbering pdf", "legal numbering stamp"]
  },
  {
    "id": "pdf-flatten",
    "title": "Flatten PDF Form Fields",
    "description": "Bake filled-in interactive AcroForm inputs permanently into non-editable PDF page content.",
    "slug": "pdf-flatten",
    "category": "PDF",
    "subcategory": "Edit, Sign, Redact & Stamp",
    "component": "pdf-edit-annotate",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M9 12l2 2 4-4\"/><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/></svg>",
    "keywords": ["flatten pdf", "lock pdf form fields"]
  },
  {
    "id": "pdf-compress",
    "title": "Compress & Shrink PDF Size",
    "description": "Reduce PDF file size via metadata/object-stream cleanup or adjustable raster compression.",
    "slug": "pdf-compress",
    "category": "PDF",
    "subcategory": "Inspect, Security & Compression",
    "component": "pdf-inspect-security",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7\"/></svg>",
    "keywords": ["compress pdf", "shrink pdf size", "optimize pdf"]
  },
  {
    "id": "pdf-inspector",
    "title": "PDF Metadata Viewer & Editor",
    "description": "View and edit Title, Author, Subject, and Creator properties inside any PDF cleanly.",
    "slug": "pdf-inspector",
    "category": "PDF",
    "subcategory": "Inspect, Security & Compression",
    "component": "pdf-inspect-security",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 16v-4M12 8h.01\"/></svg>",
    "keywords": ["pdf metadata editor", "edit pdf author title"]
  },
  {
    "id": "pdf-remove-metadata",
    "title": "Strip PDF Metadata & XMP",
    "description": "Erase author, software, creator tags, and embedded XMP XML metadata blocks before sharing.",
    "slug": "pdf-remove-metadata",
    "category": "PDF",
    "subcategory": "Inspect, Security & Compression",
    "component": "pdf-inspect-security",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z\"/></svg>",
    "keywords": ["remove pdf metadata", "strip xmp pdf"]
  },
  {
    "id": "pdf-size-analyzer",
    "title": "PDF Size Breakdown Analyzer",
    "description": "Audit how many bytes go toward embedded images, page streams, and XRef overhead.",
    "slug": "pdf-size-analyzer",
    "category": "PDF",
    "subcategory": "Inspect, Security & Compression",
    "component": "pdf-inspect-security",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M21.21 15.89A10 10 0 1 1 8 2.83M22 12A10 10 0 0 0 12 2v10z\"/></svg>",
    "keywords": ["pdf size analyzer", "why is pdf large"]
  },
  {
    "id": "pdf-structure",
    "title": "PDF Structure & Tag Inspector",
    "description": "Inspect PDF header version, tagging, encryption, color spaces, fonts, images, and annotations.",
    "slug": "pdf-structure",
    "category": "PDF",
    "subcategory": "Inspect, Security & Compression",
    "component": "pdf-inspect-security",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M3 6h18M7 12h10M11 18h6\"/></svg>",
    "keywords": ["pdf structure inspector", "audit pdf"]
  },
  {
    "id": "pdf-page-counter",
    "title": "PDF Page Counter & Paper Detector",
    "description": "Count PDF pages and identify paper sizes (A4, US Letter) and orientation cleanly.",
    "slug": "pdf-page-counter",
    "category": "PDF",
    "subcategory": "Inspect, Security & Compression",
    "component": "pdf-inspect-security",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2\"/><path d=\"M9 9h6v6H9z\"/></svg>",
    "keywords": ["pdf page counter", "count pages"]
  },
  {
    "id": "pdf-page-dimensions",
    "title": "PDF Page Dimensions & Rotation Table",
    "description": "Inspect exact points, millimeters, paper standard, and rotation angle for every single page.",
    "slug": "pdf-page-dimensions",
    "category": "PDF",
    "subcategory": "Inspect, Security & Compression",
    "component": "pdf-inspect-security",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M3 7h18v10H3zM7 7v3m4-3v2m4-2v3\"/></svg>",
    "keywords": ["pdf page size", "pdf dimensions table"]
  },
  {
    "id": "pdf-version",
    "title": "PDF Version & Linearization Check",
    "description": "Check PDF specification version, encryption status, accessibility tagging, and Fast Web View.",
    "slug": "pdf-version",
    "category": "PDF",
    "subcategory": "Inspect, Security & Compression",
    "component": "pdf-inspect-security",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"/><path d=\"M9 15l2 2 4-4\"/></svg>",
    "keywords": ["pdf version checker", "fast web view linearized"]
  },
  {
    "id": "pdf-fonts",
    "title": "PDF Embedded Font Inspector",
    "description": "List every font dictionary, Type1/TrueType/Type0 subtype, and embedding status.",
    "slug": "pdf-fonts",
    "category": "PDF",
    "subcategory": "Inspect, Security & Compression",
    "component": "pdf-inspect-security",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 7V4h16v3M9 20h6M12 4v16\"/></svg>",
    "keywords": ["pdf font inspector", "check embedded fonts"]
  },
  {
    "id": "pdf-attachments",
    "title": "PDF Embedded Attachment Extractor",
    "description": "Scan PDF /Filespec streams to list and extract files embedded inside PDF portfolios.",
    "slug": "pdf-attachments",
    "category": "PDF",
    "subcategory": "Inspect, Security & Compression",
    "component": "pdf-inspect-security",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48\"/></svg>",
    "keywords": ["pdf attachments", "extract embedded files pdf"]
  },
  {
    "id": "pdf-color-space",
    "title": "PDF Color Space Inspector",
    "description": "Check whether a PDF contains DeviceRGB, DeviceCMYK (print), DeviceGray, or ICCBased colors.",
    "slug": "pdf-color-space",
    "category": "PDF",
    "subcategory": "Inspect, Security & Compression",
    "component": "pdf-inspect-security",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"8\" r=\"5\"/><circle cx=\"8.5\" cy=\"15\" r=\"5\"/><circle cx=\"15.5\" cy=\"15\" r=\"5\"/></svg>",
    "keywords": ["pdf color space", "cmyk rgb check pdf"]
  },
  {
    "id": "pdf-unlock",
    "title": "Unlock Password-Protected PDF",
    "description": "Decrypt user-password PDFs cleanly using PDF.js and save an unlocked restriction-free copy.",
    "slug": "pdf-unlock",
    "category": "PDF",
    "subcategory": "Inspect, Security & Compression",
    "component": "pdf-inspect-security",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"11\" width=\"18\" height=\"11\" rx=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 9.9-1\"/></svg>",
    "keywords": ["unlock pdf", "remove pdf password"]
  },
  {
    "id": "pdf-protect",
    "title": "Password-Protect PDF (RC4-128)",
    "description": "Encrypt PDF files locally with user/owner passwords and print/copy permission flags.",
    "slug": "pdf-protect",
    "category": "PDF",
    "subcategory": "Inspect, Security & Compression",
    "component": "pdf-inspect-security",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"11\" width=\"18\" height=\"11\" rx=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/></svg>",
    "keywords": ["protect pdf password", "encrypt pdf local"]
  },
  {
    "id": "pdf-change-password",
    "title": "Change PDF Password & Permissions",
    "description": "Re-encrypt an existing PDF document locally with updated user and owner passwords.",
    "slug": "pdf-change-password",
    "category": "PDF",
    "subcategory": "Inspect, Security & Compression",
    "component": "pdf-inspect-security",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4\"/></svg>",
    "keywords": ["change pdf password", "update pdf permissions"]
  },
  {
    "id": "pdf-restrict",
    "title": "Restrict PDF Print & Copy Permissions",
    "description": "Lock printing and clipboard text copying using an owner password without requiring open login.",
    "slug": "pdf-restrict",
    "category": "PDF",
    "subcategory": "Inspect, Security & Compression",
    "component": "pdf-inspect-security",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><line x1=\"4.93\" y1=\"4.93\" x2=\"19.07\" y2=\"19.07\"/></svg>",
    "keywords": ["restrict pdf", "disable copy print pdf"]
  },
  {
    "id": "text-to-pdf",
    "title": "Plain Text to Paginated PDF",
    "description": "Turn notes or plain text files cleanly into formatted multi-page A4 PDF documents.",
    "slug": "text-to-pdf",
    "category": "PDF",
    "subcategory": "Document & LaTeX to PDF",
    "component": "pdf-office-docs",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"/><path d=\"M8 12h8M8 16h5\"/></svg>",
    "keywords": ["text to pdf", "notes to pdf"]
  },
  {
    "id": "markdown-to-pdf",
    "title": "Markdown to Styled PDF",
    "description": "Write Markdown headings, bullets, and paragraphs with live preview and instant PDF download.",
    "slug": "markdown-to-pdf",
    "category": "PDF",
    "subcategory": "Document & LaTeX to PDF",
    "component": "pdf-office-docs",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M7 15V9l3 3 3-3v6M17 15v-4\"/></svg>",
    "keywords": ["markdown to pdf", "md to pdf"]
  },
  {
    "id": "docx-to-pdf",
    "title": "Word (.docx) to PDF Converter",
    "description": "Parse .docx Word document XML locally and generate multi-page selectable PDFs.",
    "slug": "docx-to-pdf",
    "category": "PDF",
    "subcategory": "Document & LaTeX to PDF",
    "component": "pdf-office-docs",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"/><path d=\"M7 14l1.5 4L10 14l1.5 4L13 14\"/></svg>",
    "keywords": ["docx to pdf", "word to pdf offline"]
  },
  {
    "id": "pptx-to-pdf",
    "title": "PowerPoint (.pptx) to PDF Converter",
    "description": "Extract presentation slide XML from .pptx decks into widescreen 16:9 PDF slides offline.",
    "slug": "pptx-to-pdf",
    "category": "PDF",
    "subcategory": "Document & LaTeX to PDF",
    "component": "pdf-office-docs",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"2\" y=\"4\" width=\"20\" height=\"14\" rx=\"2\"/><path d=\"M8 20h8\"/></svg>",
    "keywords": ["pptx to pdf", "powerpoint to pdf"]
  },
  {
    "id": "xlsx-to-pdf",
    "title": "Excel (.xlsx / .csv) to PDF",
    "description": "Convert spreadsheets and CSV files cleanly into formatted landscape table PDF pages.",
    "slug": "xlsx-to-pdf",
    "category": "PDF",
    "subcategory": "Document & LaTeX to PDF",
    "component": "pdf-office-docs",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 10h18M9 4v16\"/></svg>",
    "keywords": ["xlsx to pdf", "excel to pdf", "csv to pdf"]
  },
  {
    "id": "html-to-pdf",
    "title": "Sanitized HTML to PDF",
    "description": "Preview sanitized HTML markup safely and download structured headings/lists as PDF.",
    "slug": "html-to-pdf",
    "category": "PDF",
    "subcategory": "Document & LaTeX to PDF",
    "component": "pdf-office-docs",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M16 18l6-6-6-6M8 6l-6 6 6 6\"/></svg>",
    "keywords": ["html to pdf", "webpage to pdf"]
  },
  {
    "id": "latex-editor",
    "title": "LaTeX Editor & PDF Compiler",
    "description": "Edit LaTeX sections, lists, titles, and authors with live preview and client-side PDF export.",
    "slug": "latex-editor",
    "category": "PDF",
    "subcategory": "Document & LaTeX to PDF",
    "component": "pdf-office-docs",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 17l4-10 4 10M5.5 13h5M15 7v10M15 12h5\"/></svg>",
    "keywords": ["latex editor", "compile tex to pdf"]
  },
  {
    "id": "citation-generator",
    "title": "Citation & BibTeX Generator",
    "description": "Format APA 7, MLA 9, Chicago, and IEEE academic citations cleanly and export .bib BibTeX.",
    "slug": "citation-generator",
    "category": "Text",
    "subcategory": "Writing Utilities",
    "component": "extra-academic-suite",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 19.5A2.5 2.5 0 0 1 6.5 17H20\"/><path d=\"M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z\"/></svg>",
    "keywords": ["citation generator", "apa mla ieee", "bibtex"]
  },
  {
    "id": "cornell-notes",
    "title": "Cornell Notes & Study Sheet Builder",
    "description": "Write structured Cue, Lecture Notes, and Summary sections with instant PDF and Markdown export.",
    "slug": "cornell-notes",
    "category": "PDF",
    "subcategory": "Document & LaTeX to PDF",
    "component": "extra-academic-suite",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M9 3v12M3 15h18\"/></svg>",
    "keywords": ["cornell notes", "study template pdf", "lecture notes"]
  },
  {
    "id": "class-timetable",
    "title": "Weekly Class Timetable Builder",
    "description": "Build a color-coded Mon–Sat class & lab schedule grid and download PNG or .ics calendar.",
    "slug": "class-timetable",
    "category": "Academic & Grades",
    "subcategory": "Grades & GPA",
    "component": "extra-academic-suite",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M3 10h18M8 2v4M16 2v4\"/></svg>",
    "keywords": ["class timetable", "weekly schedule", "ics college calendar"]
  },
  {
    "id": "gpa-what-if",
    "title": "GPA What-If Semester Simulator",
    "description": "Simulate hypothetical upcoming semester grades against completed credits to project new cumulative GPA.",
    "slug": "gpa-what-if",
    "category": "Academic & Grades",
    "subcategory": "Grades & GPA",
    "component": "extra-academic-suite",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M12 20V10M18 20V4M6 20v-4\"/></svg>",
    "keywords": ["gpa what if", "semester gpa simulator", "target gpa"]
  },
  {
    "id": "grade-curve-calculator",
    "title": "Exam Grade Curve & Bell Normalization",
    "description": "Curve raw exam scores using square-root, top-score linear scale, flat bump, or bell z-score.",
    "slug": "grade-curve-calculator",
    "category": "Academic & Grades",
    "subcategory": "Grades & GPA",
    "component": "extra-academic-suite",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M3 19c4 0 5-14 9-14s5 14 9 14\"/></svg>",
    "keywords": ["grade curve", "bell curve calculator", "sqrt curve"]
  },
  {
    "id": "study-planner",
    "title": "Exam Countdown & Study Planner",
    "description": "Distribute syllabus chapters evenly across days remaining before exam dates.",
    "slug": "study-planner",
    "category": "Academic & Grades",
    "subcategory": "Grades & GPA",
    "component": "extra-academic-suite",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M9 11l3 3L22 4\"/><path d=\"M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11\"/></svg>",
    "keywords": ["study planner", "exam countdown", "revision schedule"]
  },
  {
    "id": "resume-builder",
    "title": "ATS Resume & Academic CV Builder",
    "description": "Build a clean single-column ATS-friendly resume or CV with instant client-side PDF download.",
    "slug": "resume-builder",
    "category": "PDF",
    "subcategory": "Document & LaTeX to PDF",
    "component": "extra-academic-suite",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"/><circle cx=\"12\" cy=\"10\" r=\"2\"/><path d=\"M8 17h8\"/></svg>",
    "keywords": ["ats resume builder", "academic cv pdf", "cv generator"]
  },
  {
    "id": "function-plotter",
    "title": "2D Function & Equation Graph Plotter",
    "description": "Plot multiple mathematical equations simultaneously with zoom, coordinate tracing, and PNG export.",
    "slug": "function-plotter",
    "category": "Mathematics",
    "subcategory": "Algebra & Equations",
    "component": "extra-stem-visualizers",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M3 3v18h18M4 15c3-8 6 6 9-4s5-2 7-5\"/></svg>",
    "keywords": ["function plotter", "graphing calculator", "plot equation"]
  },
  {
    "id": "periodic-table",
    "title": "Interactive 118-Element Periodic Table",
    "description": "Explore all 118 elements with category filters, atomic mass, group/period, and electron shells.",
    "slug": "periodic-table",
    "category": "Chemistry",
    "subcategory": "Reactions & Stoichiometry",
    "component": "extra-stem-visualizers",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"4\" width=\"5\" height=\"5\"/><rect x=\"16\" y=\"4\" width=\"5\" height=\"5\"/><rect x=\"3\" y=\"12\" width=\"18\" height=\"8\"/></svg>",
    "keywords": ["periodic table", "118 elements", "atomic mass"]
  },
  {
    "id": "electron-configuration",
    "title": "Electron Configuration & Orbital Builder",
    "description": "Compute ground-state, noble-gas, and ionic electron configurations with Hund's Rule orbital boxes.",
    "slug": "electron-configuration",
    "category": "Chemistry",
    "subcategory": "Reactions & Stoichiometry",
    "component": "extra-stem-visualizers",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"2\"/><ellipse cx=\"12\" cy=\"12\" rx=\"9\" ry=\"4\" transform=\"rotate(45 12 12)\"/><ellipse cx=\"12\" cy=\"12\" rx=\"9\" ry=\"4\" transform=\"rotate(-45 12 12)\"/></svg>",
    "keywords": ["electron configuration", "orbital diagram", "aufbau"]
  },
  {
    "id": "chemical-nomenclature",
    "title": "Chemical Compound & Ion Nomenclature",
    "description": "Look up IUPAC names, formulas, oxidation types, and polyatomic ion dissociations.",
    "slug": "chemical-nomenclature",
    "category": "Chemistry",
    "subcategory": "Reactions & Stoichiometry",
    "component": "extra-stem-visualizers",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3\"/></svg>",
    "keywords": ["chemical nomenclature", "iupac naming", "polyatomic ions"]
  },
  {
    "id": "kmap-solver",
    "title": "Karnaugh Map (K-Map) Boolean Minimizer",
    "description": "Interactive 2–4 variable Karnaugh Map truth grid with Quine-McCluskey SOP minimization.",
    "slug": "kmap-solver",
    "category": "Developer",
    "subcategory": "Crypto, Hashing & IDs",
    "component": "extra-cs-diagrams",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M3 9h18M3 15h18M9 3v18M15 3v18\"/></svg>",
    "keywords": ["kmap solver", "karnaugh map", "boolean minimization"]
  },
  {
    "id": "graph-visualizer",
    "title": "Graph & Binary Search Tree Visualizer",
    "description": "Run BFS, DFS, and Dijkstra shortest path on weighted graphs or build custom BST traversals.",
    "slug": "graph-visualizer",
    "category": "Developer",
    "subcategory": "Code Playgrounds & Tools",
    "component": "extra-cs-diagrams",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"5\" r=\"2.5\"/><circle cx=\"6\" cy=\"17\" r=\"2.5\"/><circle cx=\"18\" cy=\"17\" r=\"2.5\"/><path d=\"M10.5 7L7 14.5M13.5 7L17 14.5\"/></svg>",
    "keywords": ["graph visualizer", "dijkstra bfs dfs", "binary search tree"]
  },
  {
    "id": "logic-gate-simulator",
    "title": "Digital Logic Gate Circuit Simulator",
    "description": "Simulate Half Adder, Full Adder, AND, OR, XOR, NAND, and NOR circuits with live truth tables.",
    "slug": "logic-gate-simulator",
    "category": "Developer",
    "subcategory": "Code Playgrounds & Tools",
    "component": "extra-cs-diagrams",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M2 8h5M2 16h5M7 5v14h4a7 7 0 0 0 0-14H7zM18 12h4\"/></svg>",
    "keywords": ["logic gate simulator", "half adder", "digital logic"]
  },
  {
    "id": "flowchart-studio",
    "title": "Flowchart & Diagram DSL Studio",
    "description": "Convert simple NodeA -> NodeB diagram text into clean vector SVG and PNG flowcharts.",
    "slug": "flowchart-studio",
    "category": "Design",
    "subcategory": "SVG, Layout & Type",
    "component": "extra-cs-diagrams",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"7\" y=\"2\" width=\"10\" height=\"5\" rx=\"1\"/><rect x=\"2\" y=\"17\" width=\"8\" height=\"5\" rx=\"1\"/><rect x=\"14\" y=\"17\" width=\"8\" height=\"5\" rx=\"1\"/><path d=\"M12 7v5M6 17v-5h12v5\"/></svg>",
    "keywords": ["flowchart studio", "diagram generator", "er diagram"]
  },
  {
    "id": "openapi-viewer",
    "title": "OpenAPI / Swagger Spec Explorer",
    "description": "Parse OpenAPI 3.x JSON definitions cleanly into color-coded REST endpoints and parameters.",
    "slug": "openapi-viewer",
    "category": "Developer",
    "subcategory": "URL, HTTP & API",
    "component": "extra-cs-diagrams",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3\"/></svg>",
    "keywords": ["openapi viewer", "swagger explorer", "rest api docs"]
  },
  {
    "id": "teleprompter",
    "title": "Script Teleprompter (WPM Auto-Scroll)",
    "description": "Read speeches cleanly with smooth WPM auto-scrolling, mirror glass mode, and font controls.",
    "slug": "teleprompter",
    "category": "Media",
    "subcategory": "Synthesizers & Recorders",
    "component": "extra-media-life",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/><path d=\"M6 9h12M6 13h9\"/></svg>",
    "keywords": ["teleprompter", "speech scroll", "presentation reader"]
  },
  {
    "id": "typing-test",
    "title": "Typing Speed & Code WPM Test",
    "description": "Measure net WPM and accuracy across Academic Prose and Programming Syntax typing rounds.",
    "slug": "typing-test",
    "category": "Text",
    "subcategory": "Writing Utilities",
    "component": "extra-media-life",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"2\"/><path d=\"M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 15h10\"/></svg>",
    "keywords": ["typing test", "wpm test", "code typing speed"]
  },
  {
    "id": "speech-to-text",
    "title": "Browser Speech-to-Text Dictation",
    "description": "Transcribe live microphone speech in multiple languages via Web Speech API and download TXT.",
    "slug": "speech-to-text",
    "category": "Media",
    "subcategory": "Synthesizers & Recorders",
    "component": "extra-media-life",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z\"/><path d=\"M19 10v2a7 7 0 0 1-14 0v-2\"/></svg>",
    "keywords": ["speech to text", "voice dictation", "transcribe mic"]
  },
  {
    "id": "passport-photo",
    "title": "Passport & ID Photo Maker (2×2 / 35×45)",
    "description": "Crop ID photos to US 2×2 in or Schengen/India 35×45 mm specs with printable 4×6 multi-sheets.",
    "slug": "passport-photo",
    "category": "Images",
    "subcategory": "Crop, Stitch & Mockups",
    "component": "extra-media-life",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"2\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/><path d=\"M8 18a4 4 0 0 1 8 0\"/></svg>",
    "keywords": ["passport photo maker", "2x2 photo crop", "35x45mm visa photo"]
  },
  {
    "id": "rent-vs-buy",
    "title": "Rent vs. Buy Housing Break-Even",
    "description": "Compare 10–30 year net equity of buying a home vs. renting and investing the savings.",
    "slug": "rent-vs-buy",
    "category": "Utilities",
    "subcategory": "Finance & Everyday Life",
    "component": "extra-media-life",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M3 10l9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10z\"/></svg>",
    "keywords": ["rent vs buy", "mortgage break even", "housing calculator"]
  },
  {
    "id": "fire-calculator",
    "title": "FIRE Financial Independence Planner",
    "description": "Calculate Lean, Regular, and Fat FIRE portfolio targets and years to retirement by SWR.",
    "slug": "fire-calculator",
    "category": "Utilities",
    "subcategory": "Finance & Everyday Life",
    "component": "extra-media-life",
    "icon": "<svg fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6\"/></svg>",
    "keywords": ["fire calculator", "4 percent rule", "early retirement"]
  }
];

export const getActiveCategories = (): Category[] => {
  const listed = new Set(categories.map(c => c.name));
  const extraNames = [...new Set(tools.map(t => t.category))].filter(n => !listed.has(n));
  const extras: Category[] = extraNames.map(name => ({
    id: getCategorySlug(name),
    name,
    description: "Explore " + tools.filter(t => t.category === name).length + " tools and calculators for " + name + "."
  }));
  return [...categories, ...extras];
};
