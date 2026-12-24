# Tech Deep Dive

An interactive knowledge base that provides deep technical breakdowns of 8 AI/ML projects and their technologies: 67 technology write-ups covering 51 distinct technologies and concepts. Built with Next.js 16, React 19, Tailwind CSS v4, and shadcn/ui.

Each project includes core concept explanations, architecture diagrams, CI/CD pipeline breakdowns, design pattern analysis, real-world company examples, curated video resources, and technology deep-dives with ELI10 explanations, code examples, and academic foundations.

## Screenshots

<table>
  <tr>
    <td><img src="docs/screenshots/01-overview-dark.png" alt="Project Overview - Dark" width="400"/></td>
    <td><img src="docs/screenshots/02-core-concepts-dark.png" alt="Core Concepts - Dark" width="400"/></td>
    <td><img src="docs/screenshots/03-architecture-dark.png" alt="Architecture - Dark" width="400"/></td>
  </tr>
  <tr>
    <td align="center"><b>Project Overview</b><br/>Core concepts, patterns, takeaways, real-world examples</td>
    <td align="center"><b>Core Concepts</b><br/>What It Is, Why It Matters, How Project Uses It</td>
    <td align="center"><b>Architecture</b><br/>System overview with ASCII diagrams</td>
  </tr>
</table>

<table>
  <tr>
    <td><img src="docs/screenshots/04-cicd-dark.png" alt="CI/CD Pipeline - Dark" width="400"/></td>
    <td><img src="docs/screenshots/05-design-patterns-dark.png" alt="Design Patterns - Dark" width="400"/></td>
    <td><img src="docs/screenshots/06-technology-deep-dive-dark.png" alt="Technology Deep Dive - Dark" width="400"/></td>
  </tr>
  <tr>
    <td align="center"><b>CI/CD Pipeline</b><br/>Structured stages with tools and commands</td>
    <td align="center"><b>Design Patterns</b><br/>Pattern explanations with code examples</td>
    <td align="center"><b>Technology Deep Dive</b><br/>ELI10, analogy, origin story, pros/cons</td>
  </tr>
</table>

<table>
  <tr>
    <td><img src="docs/screenshots/07-rag-overview-dark.png" alt="RAG Eval Engine - Dark" width="400"/></td>
    <td><img src="docs/screenshots/08-overview-light.png" alt="Project Overview - Light" width="400"/></td>
    <td><img src="docs/screenshots/09-agenthire-light.png" alt="AgentHire Overview - Light" width="400"/></td>
  </tr>
  <tr>
    <td align="center"><b>RAG Eval Engine</b><br/>Different project with color-coded tabs</td>
    <td align="center"><b>Light Mode — LLM Gateway</b><br/>Full project overview in light theme</td>
    <td align="center"><b>Light Mode — AgentHire</b><br/>Multi-agent platform with MCP, SSE, Ollama</td>
  </tr>
</table>

<table>
  <tr>
    <td><img src="docs/screenshots/10-core-concepts-light.png" alt="Core Concepts - Light" width="400"/></td>
    <td><img src="docs/screenshots/11-technology-viewer-light.png" alt="Technology Viewer - Light" width="400"/></td>
    <td><img src="docs/screenshots/12-architecture-light.png" alt="Architecture - Light" width="400"/></td>
  </tr>
  <tr>
    <td align="center"><b>Light Mode — Core Concepts</b><br/>Accordion-based concept exploration</td>
    <td align="center"><b>Light Mode — Tech Viewer</b><br/>MCP deep dive with ELI10, analogy, origin</td>
    <td align="center"><b>Light Mode — Architecture</b><br/>System overview with ASCII diagrams</td>
  </tr>
</table>

## Projects Covered

| Project | Description | Technologies |
|---------|-------------|:------------:|
| **LLM Gateway** | Multi-tenant SaaS LLM gateway with semantic caching, cost-optimized routing, Stripe billing, and Next.js dashboard | 12 |
| **RAG Eval Engine** | Production RAG system with hybrid retrieval and evaluation harness | 8 |
| **AgentHire** | Multi-agent AI platform with MCP servers, SSE streaming, local LLM inference | 8 |
| **Enterprise Playground** | Fine-tuning platform with QLoRA, web scraping, domain-specific training | 10 |
| **Mole World Dashboard** | AI video generation pipeline with ComfyUI workflows | 8 |
| **Animated WebGL Library** | GPU-accelerated animation library with GLSL shaders | 4 |
| **Context Engineering Academy** | Educational platform for context engineering and prompt design | 7 |
| **Context Engineering for Agent Systems** | Framework for building reliable agent systems around five context engineering primitives | 10 |

## What Each Technology Gets

Each of the 67 technology entries includes:

- **ELI10** — Explain Like I'm 10
- **Real-World Analogy** — Relatable comparison
- **Origin Story** — Creator, year, motivation
- **What It Is** — Technical definition with markdown
- **Why We Used It** — Project-specific rationale
- **How It Works** — Implementation details with code
- **Features Using It** — Numbered feature list
- **Core Concepts & Code** — Deep-dive with syntax-highlighted code blocks
- **Pros & Cons** — Balanced analysis
- **Alternatives** — Competitor comparisons
- **Key APIs & Commands** — Quick reference
- **Academic Foundations** — CS theory connections
- **Further Reading** — Curated resources

## What Each Project Gets

Every project includes:

- **Core Concepts** — 3-5 big ideas explained from scratch (What It Is, Why It Matters, How Project Uses It, Key Terms)
- **Architecture** — System overview with ASCII diagrams, component breakdowns with markdown
- **CI/CD Pipeline** — Structured stages with tool badges, commands, infrastructure details
- **Design Patterns** — Pattern explanations with category badges and code examples
- **Real-World Examples** — Companies using similar patterns (with favicons)
- **Video Resources** — Curated YouTube links with thumbnails
- **Key Takeaways** — Numbered insights

## Tech Stack

- **Next.js 16.5** (App Router, static export)
- **React 19.3**
- **TypeScript 6.0** (strict mode)
- **Tailwind CSS 4.3**
- **shadcn/ui** and **Radix UI** (Accordion, Badge, Card, Tabs, Separator)
- **next-themes** for dark/light mode (dark by default)

## Getting Started

Requires Node.js 22.12 or newer (`.nvmrc` pins 26, which CI uses).

```bash
npm ci
npm run dev         # http://localhost:3000

npm run lint
npm run typecheck
npm run build       # static export to out/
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
```

## License

MIT
