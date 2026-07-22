# Changelog

All notable changes to this site are recorded here.

---

## v2.0.0 — "Digital Identity" · 2026-07-14

A complete rebuild. The site is no longer a résumé with animations — it's a
diagram-first digital home for a platform engineer, built around one idea:
**showing how I think, not just what I've done.**

> "Where is this packet right now?"

### The idea

The old site answered *what has Prakash done* — nine sections of skills,
certificates, and events. This one answers *how does Prakash think*: a calm,
quiet home whose flagship content is **traces** — systems followed to the bottom,
drawn as diagrams, ending honestly with what I still don't know.

### Added

- **New information architecture:** Traces, Lab, Log, About — plus `/work` (a
  recruiter fact-sheet), `/now`, and `/uses`.
- **Three traces**, each with a hand-built, theme-aware, self-drawing inline SVG
  diagram:
  - Tracing a packet through a Kubernetes node
  - How a git commit becomes a running deployment (GitOps / ArgoCD)
  - What actually happens when I apply a manifest (Kubernetes internals)
- **Content pipeline in git** — every page is Markdown/MDX in `content/`
  (GitOps for words). No CMS, no database.
- **Design system:** warm-paper / dark-slate theme with a single signal-green
  accent, Inter + JetBrains Mono, first-class dark mode, near-zero motion.
- **Web plumbing:** full-text RSS, sitemap, robots, JSON-LD, per-page metadata.
- **Authoring kit:** `content/README.md` playbook and `content/_templates/` so
  new traces, logs, and lab entries start from a copy, not a blank page.

### Changed

- **Content is data, not markup.** Every page's words live in `content/`;
  components are shells. `/work` renders structured frontmatter (role, stack,
  history) so a content edit can never break the layout.
- **Stack upgraded:** React 18 → 19, Next.js 15.0 → 15.3.
- **Voice:** rewritten in the first person, calm and precise — diagrams speak
  first, text supports.

### Removed

- The résumé-era components — skills wall, certifications grid, hackathons,
  events, and the rest of the section-stack.
- Unused dependencies: framer-motion, react-icons, react-tooltip,
  tailwindcss-animate, and others.

### Known / still to do

- Deploy to `rprakashdass.in` (Vercel + DNS).
- Verify a few flagged facts (education line, Rotaract club name).
- Ongoing: a trace a month, a log line a week — the rhythm that keeps a digital
  home alive.

---

## v0.3.0 and earlier — the résumé portfolio

The original portfolio: a single animated page with skills, certifications,
projects, education, events, and hackathons. Served its purpose; retired with
v2.0.0.
