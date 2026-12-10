# StudentKit

### In-Browser Toolkit for STEM, PDFs, Media & Code

StudentKit is an ad-free collection of **670 browser-native utilities** across **20 categories** built for academic coursework, STEM equations, documents, images, data, and developer workflows.

Instead of opening ten separate tabs full of pop-ups and forced sign-ups, StudentKit puts fast client-side utilities inside one clean workspace with **local problem-intent search** and **no account required**.

**Website:** https://studentkit.in

---

## Key Highlights

* **Local Problem-Intent Search:** Describe the task you need to solve in plain words (even with numbers or file sizes like *"interest on my house"* or *"shrink PDF under 2MB"*) and the matching utility ranks directly inside the browser without external API calls.
* **Quick Notes Drawer:** A persistent scratchpad in the top bar that carries formulas, intermediate answers, and links across tool pages, with word/character counts, one-click copy, and `.txt` export.
* **Warm Light & Soft Charcoal Night Mode:** Custom light parchment and mid-dark charcoal themes designed for long study sessions.
* **100% Client-Side & Ad-Free:** PDFs, images, audio, CSVs, and calculations stay in browser memory. Preferences (`localStorage`) stay strictly on your device.

---

## Tool Categories (670 Utilities)

* **Documents, Images & Media:** Images (`100`), PDF (`62`), Media (`37`), Design (`22`), Files (`12`)
* **Code, Data & Text:** Developer (`119`), Text (`53`), Data (`35`), Security (`8`)
* **Academic & STEM:** Physics (`17`), Chemistry (`17`), Mathematics (`16`), Geometry, Trigonometry & Matrices (`15`), Calculus & Advanced Math (`12`), Academic & Grades (`12`), Statistics & Probability (`9`), Biology & Health Metrics (`7`)
* **Everyday & Planning:** Utilities (`87`), Business (`21`), Social (`16`)

---

## Privacy & Design Principles

* **Tool-First:** Open any page and run the utility right away.
* **Zero Paywalls & Ad-Free:** All 670 utilities are free to use without subscriptions, ads, or upload caps.
* **On-Device Processing:** Built with local JavaScript, HTML5 Canvas, Web Audio, PDF-lib, PDF.js, and Math.js so inputs and files stay on your device.
* **Cross-Platform:** Responsive desktop sidebar and mobile bottom-bar layout.

---

## Technology Stack

* **Astro (v7)** for static site generation (`699` pre-rendered routes + automated XML sitemap)
* **TypeScript / JavaScript** for all client-side tool engines and local problem search
* **Tailwind CSS (v4)** with custom light parchment and soft charcoal night theme tokens
* **Math.js, PDF-lib, PDF.js** for client-side mathematical evaluation and PDF manipulation

---

## Running Locally

Install dependencies:
```bash
npm install
```

Start the development server:
```bash
npm run dev
```

Create a production build:
```bash
npm run build
```

---

## Project Structure

* `src/`
  * `pages/` - Static routes including the spotlight home page, `/tools` directory, category pages, `/tools/[slug]`, `/recent`, `/favorites`, and legal/info pages.
  * `components/` - Shared UI (`BrandLogo`, `BrandWordmark`, `TopBar`, `Sidebar`, `CommandPalette`, `MobileBottomNav`, `Footer`, `ToolCard`) and `tools/` utility engines.
  * `layouts/` - Shared `Layout` (SEO metadata, canonical URL normalization, theme init) and `ToolLayout` (`BreadcrumbList`, related tools).
  * `lib/` - Client-side `LocalProblemSearch` intent and BM25 ranking engine.
  * `data/` - Central 670-tool registry, category visuals, and educational guides.
  * `utils/` - Pure client-side helpers for PDFs, images, audio, CSV, JSON, SVG, ZIP, and cryptography.
* `public/` - Root assets including `favicon.svg`, PNG/ICO icons, `og-image.png`, `robots.txt`, and `_redirects`.

---

## Contributing

Bug fixes, edge-case reports, and suggestions for new browser utilities are always welcome. Open an issue or reach out via https://studentkit.in/contact.

---

## License

This repository currently does not contain an open-source license. All rights are reserved by the original author.

---

## Built By

### Sahil Saleem

Website: https://studentkit.in  
GitHub: https://github.com/sahilsleem/studentkit
