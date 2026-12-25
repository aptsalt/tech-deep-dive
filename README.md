# Tech Deep Dive

A static Next.js site that explains eight AI and web projects from the inside: architecture, design patterns, core concepts, and why each technology was used.

**[Open the live site](https://aptsalt.github.io/tech-deep-dive/)**

[![CI](https://github.com/aptsalt/tech-deep-dive/actions/workflows/ci.yml/badge.svg)](https://github.com/aptsalt/tech-deep-dive/actions/workflows/ci.yml)

Inside: 8 projects, 67 technology write-ups, 51 distinct technologies.

![Project overview, dark theme](docs/screenshots/overview-dark.png)

| Architecture | Technology write-up, light theme |
|---|---|
| ![Architecture view](docs/screenshots/architecture-dark.png) | ![Technology view](docs/screenshots/technology-light.png) |

## How to read it

- Pick a project in the top bar, then a view or a technology in the sidebar.
- Every view opens with a "What the repo does today" note. The write-ups teach the ideas and some cover parts that are only partly built; the note says which.
- The write-ups are hand-maintained TypeScript data. Nothing is fetched from the project repos, so a repo can move ahead of its write-up.

## Projects Covered

| Project | Description | Technologies |
|---------|-------------|:------------:|
| **LLM Gateway** | Multi-provider gateway with weighted routing, a similarity cache and per-key budgets | 12 |
| **RAG Eval Engine** | Hybrid retrieval with a built-in evaluation harness | 8 |
| **AgentHire** | Five-step job-search agent pipeline on a local model, plus LangGraph and MCP servers | 8 |
| **Enterprise Playground** | Proof of concept: HTML prototypes from local LLMs, with QLoRA scripts | 10 |
| **Mole World Dashboard** | Dashboard for an AI-generated animated short film (private repo) | 8 |
| **Animated WebGL Library** | 130 ambient WebGL pages in plain HTML and JavaScript | 4 |
| **Context Engineering Academy** | Interactive lessons on context engineering and LLM agents | 7 |
| **Context Engineering for Agent Systems** | Five ideas for reliable agent systems, shown through a Claude Code dashboard (private repo) | 10 |

## What Each Technology Gets

Each of the 67 technology entries includes:

- **ELI10** — Explain Like I'm 10
- **Real-World Analogy** — Relatable comparison
- **Origin Story** — Creator, year, motivation
- **What It Is** — Technical definition with markdown
- **Why We Used It** — Project-specific rationale
- **How It Works** — Implementation details with code
- **Features Using It** — Numbered feature list
- **Core Concepts & Code** — Deep-dive with code blocks
- **Pros & Cons** — Balanced analysis
- **Alternatives** — Competitor comparisons
- **Key APIs & Commands** — Quick reference
- **Academic Foundations** — CS theory connections
- **Further Reading** — Curated resources

## What Each Project Gets

Every project includes:

- **Core Concepts** — The big ideas explained from scratch (What It Is, Why It Matters, How Project Uses It, Key Terms)
- **Architecture** — System overview with ASCII diagrams, component breakdowns with markdown
- **CI/CD Pipeline** — Structured stages with tool badges, commands, infrastructure details
- **Design Patterns** — Pattern explanations with category badges and code examples
- **Real-World Examples** — Companies using similar patterns (with favicons)
- **Video Resources** — YouTube links with thumbnails
- **Key Takeaways** — Numbered insights

## Tech Stack

- **Next.js 16.5** (App Router, static export)
- **React 19.3**
- **TypeScript 6.0** (strict mode)
- **Tailwind CSS 4.3**
- **shadcn/ui** and **Radix UI** (Accordion, Badge, Card, Tabs, Separator)
- **Vitest** for tests
- **next-themes** for dark/light mode (dark by default)

## Getting Started

Requires Node.js 22.12 or newer (`.nvmrc` pins 26, which CI uses).

```bash
npm ci
npm run dev         # http://localhost:3000

npm run lint
npm run typecheck
npm test            # Vitest: markdown renderer, project data, README counts
npm run build       # static export to out/
npm start           # serve out/ (downloads the `serve` package on first use)
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with theme provider
│   ├── page.tsx            # Home page
│   └── globals.css         # Tailwind + CSS variables
├── components/
│   ├── project-explorer.tsx    # Main app shell (sidebar, tabs, all views)
│   ├── technology-viewer.tsx   # Technology deep-dive viewer
│   ├── markdown-block.tsx      # Shared markdown renderer
│   ├── theme-toggle.tsx        # Dark/light mode toggle
│   ├── theme-provider.tsx      # next-themes provider wrapper
│   └── ui/                     # shadcn/ui components
├── data/
│   ├── types.ts                # TypeScript interfaces
│   └── projects/               # data for 8 projects (technologies embedded)
└── lib/
    └── utils.ts                # cn() helper, YouTube ID extractor
tests/                          # Vitest suites
```

## License

MIT
