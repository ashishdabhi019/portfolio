# Ashish Dabhi — Portfolio & Greo Local AI

Personal developer portfolio for **Ashish Dabhi** (`ashishdabhi.in`), featuring custom typography, dark/light theming with selectable accents, interactive 3D and motion showcases, a dedicated `/work` archive, and **Greo** — an in-browser English voice and chat assistant running directly on the visitor's own CPU or GPU.

Live site: [ashishdabhi.in](https://www.ashishdabhi.in)

---

## Architecture Highlights

- **Frontend Stack:** React 18, TypeScript, Vite, CSS custom properties (`#07080b` dark / `#F5F1EE` light), React Router (`/` and `/work`)
- **Motion & Graphics:** Lenis smooth scroll, GSAP ScrollTrigger, Framer Motion, Three.js / React Three Fiber shaders, and `thinking-orbs`
- **Safari Full-Screen & Safe-Area Support:** `viewport-fit=cover`, `svh`/`dvh` sizing, `overflow-x: clip` sticky containers, dynamic navbar scroll offsets, and `16px` iOS input zoom guards
- **On-Device Greo AI (100% Client-Side, Zero Paid APIs):**
  - **Local LLM (`WebLLM` & `Transformers.js`):** Automatically selects WebGPU Qwen3 / Qwen2.5 quantized models on capable GPUs or compact WASM fallbacks on lower-memory devices via Web Workers (`webllmWorker.ts`, `transformersWorker.ts`). Models download lazily only when Greo opens.
  - **Speech-to-Text (`Whisper`):** English dictation waveform and local Whisper recognition (`small.en` / `base.en` / `tiny.en`) initialized only when the microphone is activated (`sttWorker.ts`).
  - **Text-to-Speech (`Kokoro-82M`):** Streaming sentence-level voice playback using `onnx-community/Kokoro-82M-v1.0-ONNX` (`Heart` and `Michael` voices) with WebGPU acceleration and WASM `q8` fallback (`ttsWorker.ts`).
  - **Grounded Portfolio Knowledge:** BM25 snippet retrieval over verified project, career, education, and skill data (`src/data/greoPortfolioKnowledge.json`) with a 15-minute active session window that starts clean on page refresh.

---

## Project Structure

```text
portfolio/
├── public/                     # Static icons, manifests, resume PDF, 404 fallback, images
├── src/
│   ├── App.tsx                 # Routes (/, /work, legacy /greo redirect) & Lenis route reset
│   ├── index.css               # Global theme tokens, Safari viewport rules, base layout
│   ├── components/
│   │   ├── Navbar.tsx          # Floating pill navigation, theme/accent popover, mobile drawer
│   │   ├── Landing.tsx         # Hero section
│   │   ├── About.tsx           # Bio and engineering overview
│   │   ├── WhatIDo.tsx         # Core AI & full-stack capabilities
│   │   ├── Work.tsx            # Pinned desktop horizontal showcase + mobile card stack
│   │   ├── WorkPage.tsx        # Dedicated /work portfolio archive
│   │   ├── TechStack.tsx       # Technology layers visualization
│   │   ├── Career.tsx          # Experience timeline
│   │   ├── ContactForm.tsx     # EmailJS appointment form with country code picker
│   │   ├── Footer.tsx          # Footer links, resume modal/download, and layout matching
│   │   ├── GreoPage.tsx        # Floating Greo pill button and lazy chat modal trigger
│   │   ├── greo/               # Greo chat interface, markdown renderer, dictation & voice actions
│   │   └── styles/             # Component stylesheets
│   ├── data/
│   │   ├── greoPortfolioKnowledge.json  # Verified bio, education, projects, and FAQ data
│   │   ├── projectsData.ts              # Portfolio project definitions and metadata
│   │   └── formOptions.ts               # Country calling codes for the contact form
│   ├── services/greo/          # Device detection, model catalog, RAG, LLM/STT/TTS workers
│   └── utils/                  # Dynamic cursor tinting and viewport-aware section scrolling
├── server.js                   # Optional Express + Cloudinary API for the photo gallery modal
└── vite.config.ts              # Vite build config, dev WASM middleware, and /api proxy
```

---

## Getting Started

### Prerequisites

- **Node.js** v18+

### Install & Run

```bash
git clone https://github.com/ashishdabhi019/portfolio.git
cd portfolio
npm install
npm run dev
```

Open `http://localhost:5173`.

### Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite dev server (includes ONNX Runtime `.wasm`/`.mjs` middleware for Greo workers) |
| `npm run server` | Start optional Express server on port `3001` (`server.js`) |
| `npm run dev:all` | Run Vite and Express together via `concurrently` |
| `npm run build` | Type-check (`tsc -b`) and build production bundle to `dist/` |
| `npm run lint` | Run ESLint across the repository |
| `npm run preview` | Preview the built production `dist/` site locally |
| `npm run deploy` | Build and publish `dist/` via `gh-pages` |

---

## Configuration Notes

- **Contact Form (EmailJS):** Update `SERVICE_ID`, `TEMPLATE_ID`, `AUTO_REPLY_TEMPLATE_ID`, and `PUBLIC_KEY` in `src/components/ContactForm.tsx` to connect your own EmailJS account and templates.
- **Portfolio Content & Greo Answers:** Edit `src/data/projectsData.ts` for UI cards and `src/data/greoPortfolioKnowledge.json` for Greo's grounded factual answers.
- **Static Hosting Deployment:** Deploy the generated `dist/` output directly to GitHub Pages (`npm run deploy`), Cloudflare Pages, or Vercel. No backend server is required for Greo AI inference.
