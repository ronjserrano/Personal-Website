# Portfolio Documentation

**Project:** Ronald John S. Serrano — Personal Portfolio
**Document type:** Main technical and product reference
**Last verified:** 7 December 2026
**Documentation home:** Obsidian vault — `Project Web/Portfolio Documentation.md`
**Published mirror:** GitHub — `PORTFOLIO_DOCUMENTATION.md` at the repository root of `ronjserrano/Personal-Website` (local workspace path `portfolio/PORTFOLIO_DOCUMENTATION.md`)
**Source of truth:** the code in this repository and the companion API repository, plus the live deployments.

This document is written so that a developer or an AI coding agent can understand the project, run it, modify it safely, and continue the roadmap without access to prior conversation history. Every statement below is based on the current implementation or on decisions that are already reflected in the code. Where something is proposed rather than built, it is labelled as such.

## Documentation workflow

**Read this first in any new session.** Project documentation is authored in the owner's Obsidian vault and then mirrored to GitHub. This is a standing instruction for the next session and every session after it, not a one-off preference for this file.

| What | Where |
| --- | --- |
| Vault root | `C:\Users\Administrator\Desktop\OpenCode\Obsidian's Note\Micmikhai's Expedition` |
| Obsidian folder for project notes | `Project Web/` |
| This document in the vault | `Project Web/Portfolio Documentation.md` |
| This document on GitHub | `PORTFOLIO_DOCUMENTATION.md` at the root of `ronjserrano/Personal-Website` |

When asked to create or update a project document:

1. **Write the note in the vault first**, under `Project Web/`, with a clear title-case filename (for example `Deployment Runbook.md`).
2. **Mirror it into the site repository** as `PORTFOLIO_DOCUMENTATION.md`-style filenames at the repo root (the local workspace path is `portfolio/<DOCUMENT_NAME>.md`): same content, filename uppercased with underscores (for example `DEPLOYMENT_RUNBOOK.md`).
3. **Commit and push the repository copy** to `main` so it renders on GitHub.
4. **Keep both copies in sync.** The vault note is the authoring copy; the repository file is the published copy. "Done" means both exist and match.

Use standard Markdown that renders in both apps: headings, tables, fenced code blocks, and relative Markdown links. Obsidian-only syntax (`[[wikilinks]]`, callouts such as `> [!note]`, Dataview) will not render on GitHub, so keep it out of mirrored documents. GitHub-style `#anchor` links do not jump inside Obsidian; use the Outline panel there.

The full procedure, including the PowerShell sync command, is in [Section 9.12](#912-documentation-workflow).

---

## Status legend

| Label | Meaning |
| --- | --- |
| **Implemented** | Exists in the codebase and runs in production or local development. |
| **Partial** | Partly built; what is missing is stated explicitly. |
| **Signposted** | Mentioned in the code or UI as future work, but not built. |
| **Not in scope** | Deliberately excluded by a project decision; reintroducing it needs a new decision. |
| **Proposal** | An idea for the future. Not agreed, not scheduled, not built. |

---

## Table of contents

**Start here:** [Documentation workflow](#documentation-workflow)

1. [Project Overview](#1-project-overview)
2. [Personal Branding](#2-personal-branding)
3. [Design Philosophy](#3-design-philosophy)
4. [Technology Stack](#4-technology-stack)
5. [Website Structure](#5-website-structure)
6. [Features and Functionality](#6-features-and-functionality)
7. [Development Roadmap](#7-development-roadmap)
8. [Future Improvements](#8-future-improvements)
9. [Development Guidelines](#9-development-guidelines)
10. [Operational Reference](#10-operational-reference)
11. [Known Limitations and Maintenance Notes](#11-known-limitations-and-maintenance-notes)
12. [Appendices](#12-appendices)

---

# 1. Project Overview

## 1.1 What this project is

A personal portfolio website for **Ronald John S. Serrano**, an aspiring Generative AI engineer based in the Philippines. The public site is a static, monochrome, editorial-style site built with plain HTML, CSS, and JavaScript. It presents:

- who he is and what he is learning,
- a small set of projects,
- a "Research Radar" of signals worth tracking,
- a blog of notes and experiments,
- his technology stack and learning timeline,
- contact links.

The blog and the Projects section are the dynamic parts of the site. Both are backed by a **separate private API** (Express + Supabase) that also hosts a private admin dashboard. Everything else is static markup.

## 1.2 Purpose

The site exists to:

1. **Establish a professional identity** around Generative AI and Agentic Engineering.
2. **Document the learning process in public** — the blog and Radar exist to show thinking, not just finished output.
3. **Provide a credible, fast, low-maintenance home** for projects and writing.
4. **Demonstrate the owner's working method** — the site itself is a small, deliberate system: planned, built, verified, documented.

## 1.3 Vision and concept

The concept is a **technical editorial portfolio**: restrained, typographic, mostly black and white, with small instrumentation-like details (index labels, crosshairs, orbit rings, monospace metadata). It reads more like a design/engineering journal than a marketing landing page.

The site deliberately avoids:

- colour accents (the palette is monochrome),
- stock photography (only the profile image and article covers use imagery),
- heavy animation,
- a JavaScript framework,
- a page builder or CMS for sections other than the blog and projects.

The guiding principle is **depth over volume**: a small set of well-understood projects, a few honest notes, and a system that is understood end to end.

## 1.4 Live deployment (verified 7 December 2026)

| Layer | URL | Host |
| --- | --- | --- |
| Public portfolio | `https://ronjserrano.github.io/Personal-Website/` | GitHub Pages |
| Blog API | `https://personal-website-api-2cfd.onrender.com` | Render (free web service) |
| Admin dashboard (Blog + Projects) | `https://personal-website-api-2cfd.onrender.com/admin/` | Render, served by the API |
| Health check | `https://personal-website-api-2cfd.onrender.com/api/health` | Render |
| Example article | `https://ronjserrano.github.io/Personal-Website/post.html?slug=ai-advancement` | GitHub Pages |
| Example project | `https://ronjserrano.github.io/Personal-Website/project.html?slug=<slug>` | GitHub Pages |

There is **no custom domain**. The site lives on the GitHub Pages project URL.

## 1.5 Repositories

| Repository | Visibility | Role |
| --- | --- | --- |
| `ronjserrano/Personal-Website` | Public | Static site, source templates, build script, public blog and project rendering |
| `ronjserrano/Personal-Website-API` | Private | Express API, Supabase schema and project migrations, admin dashboard, tests, Render blueprint |

Local layout:

```
C++ Game Development/            (outer workspace; its own Git repo)
  portfolio/                     standalone Git repo — the public site
  Personal-Website-API/          standalone Git repo — the private backend
  myfirstexpress/                unrelated scratch project; not part of this system
```

The outer workspace repo excludes both project directories via `.git/info/exclude`. Work on the site or API always happens inside the respective repository.

## 1.6 Decisions of record

These are established decisions, not suggestions. Changing any of them requires an explicit new decision.

| Area | Decision |
| --- | --- |
| Public site architecture | Plain HTML/CSS/JS, no framework, no runtime build step |
| Article URL | `post.html?slug=<slug>` (query parameter, not path routing) |
| Content scope | Blog and Projects only. No CMS for About, Tech Stack, or other sections |
| Project statuses | `draft`, `in_progress`, `completed`; only the last two are public |
| Project URL | `project.html?slug=<slug>` (query parameter, not path routing) |
| Project detail | Purpose, Function, and Stack, followed by live/repository links |
| Project ordering | In-progress first, then completed; newest first within each group |
| Project list | First four cards visible; the rest behind "See more projects" |
| Project fields | Title, summary, purpose, and function are plain text; stack is a string array |
| Project links | Live and repository URLs are optional and must be `http(s)` |
| Project video | Optional embedded video URL (YouTube, Vimeo, or a direct `.mp4`/`.webm` file); no file uploads |
| Editor | Quill, pinned to `2.0.2` |
| Validation | Zod `4.6.7`, strict object schemas |
| Sanitization | `sanitize-html`, applied server-side before storage |
| Reading time | Computed server-side at 200 words per minute, minimum 1 |
| Admin session | Access token in `sessionStorage` only; no persistent cookie |
| Public blog UX | No filters, no search; typographic list; covers appear only on article pages |
| Radar eligibility | Published + featured + category `Research` or `AI / Improvisation` |
| API repository | Private, separate from the public site repository |
| API hosting | Render free web service via `render.yaml` |
| Site hosting | GitHub Pages, branch `main`, folder `/ (root)` |
| Documentation | Authored in the Obsidian vault (`Project Web/`) and mirrored to GitHub at the site repository root |
| Secrets | Environment variables only; `service_role` is never used or exposed |

**Explicitly excluded** (do not add without a new decision): an AI assistant, GitHub API integration, search/filtering on the blog or projects, a CMS for About, Tech Stack, or other non-blog/project sections, and a rebuild of the public site as a framework application.

---

# 2. Personal Branding

## 2.1 Identity

The site presents **Ronald John S. Serrano** as an **aspiring Generative AI engineer** working in the space where language models become systems: retrieval, agents, evaluation, and AI-based integrations.

Primary identity statements, taken verbatim from the implementation:

- Hero: "Aspiring **Generative AI** Engineer."
- Hero intro: "I build small, deliberate systems with language models, retrieval, and agents — and document the process as I learn. Based in the Philippines, focused on what comes next."
- Profile badge: "Agentic engineering"
- Orbit caption: "GENERATIVE AI ENGINEER · ASPIRING ·"
- About: "Curious about how language models think, retrieve, and act."
- About body: focuses on Agentic Engineering and AI-based integrations, directing AI agents through the heavy lifting, catching flaws, and shipping projects understood end to end.

## 2.2 Professional direction

The brand is built around **Agentic Engineering** — system design with AI agents rather than line-by-line authorship — supported by practical fundamentals (C++, Python, JavaScript, Node.js, Express, SQL).

The site positions the owner as:

- **learning in public**, not claiming seniority,
- **systems-oriented**, interested in retrieval, agent loops, evaluation, and human-in-the-loop work,
- **methodical**, with an explicit approach: **Plan → Build → Verify → Document**,
- **available for collaboration** and open to learning opportunities.

Focus listed on the site: `AI Integration · AI-Powered Development`. Interests: `HITL`, `Agentic Workflows`, `AI Research`.

## 2.3 How the portfolio expresses the brand

| Element | What it communicates |
| --- | --- |
| Hero headline | Clear role: aspiring Generative AI engineer |
| Eyebrow "Portfolio 2026" + status dot | Current, active, maintained |
| Profile card ("Profile / 001") | A technical identity card: location, focus, status, core technologies (Python, LLMs, RAG, AI Agents) |
| Profile facts | "Based in Philippines", "Focus: Generative AI", "Status: Currently Learning" |
| GitHub and Email buttons | Immediately contactable; no funnel |
| About section | Explains the shift from chatbots to systems and the agentic working method |
| Projects section | An API-backed grid of projects, each with a status and stack; the first four show by default and the rest expand behind "See more projects" |
| Research Radar | Shows awareness of the field; curated signals, not a link dump |
| Blog | Evidence of thinking and building |
| Tech Stack | Honest, current toolset rather than a logo wall |
| Learning Journey | A timeline from curiosity to LLM systems, 2023 → now |
| Contact | Direct email, GitHub, location, collaboration intent |

## 2.4 Voice and tone

- First person, calm, precise.
- No hype, no "revolutionising", no sales language.
- Technical vocabulary used correctly and sparingly.
- Short declarative sentences; em dashes for asides.
- Metadata labels are uppercase monospace (e.g. `ABOUT / 002`, `RESEARCH RADAR / 004`), which reinforces the engineering-journal feel.

Any new copy should match this register: specific, modest, and oriented toward process and understanding.

---

# 3. Design Philosophy

## 3.1 Core principles

1. **Monochrome first.** The interface uses near-black and warm off-white, with grayscale surfaces and lines. There is no chromatic accent anywhere in the public site.
2. **Typography does the work.** Hierarchy comes from size, weight, spacing, and case — not colour, shadows, or decoration.
3. **Editorial layout.** Generous section spacing, ruled lists, two-column section headers, and a strong left metadata column.
4. **Technical instrumentation as ornament.** Crosshairs, dashed rings, an orbit dot, tiny indexed pills, and monospace labels make the hero feel like an instrument panel without becoming a gimmick.
5. **Quiet interaction.** Hover states are small: an arrow nudges, an underline draws in, a background lifts one step.
6. **Content over chrome.** No carousels, no hero video, no modal pop-ups on the public site.

No external visual reference is recorded in the repository. The implemented language reads as a blend of Swiss/editorial grid structure and technical-documentation instrumentation; that description is observational, not a stated influence.

## 3.2 Colour system

All colour is defined once in `css/tokens.css`. Dark theme is the default; light theme is an override via `[data-theme="light"]`.

| Token | Dark | Light | Use |
| --- | --- | --- | --- |
| `--bg` | `#080808` | `#f4f2ed` | Page background |
| `--surface` | `#0d0d0d` | `#fbfaf7` | Cards, panels |
| `--surface-2` | `#131313` | `#ffffff` | Hover surface, code blocks |
| `--surface-3` | `#181818` | `#efede7` | Reserved step |
| `--header-bg` | `rgba(8,8,8,.84)` | `rgba(244,242,237,.86)` | Sticky header with blur |
| `--text` | `#f2f0ea` | `#0a0a0a` | Primary text |
| `--text-soft` | `#c9c7c0` | `#2f2f2b` | Body copy |
| `--muted` | `#9c9a94` | `#5d5c57` | Secondary copy |
| `--faint` | `#8a8882` | `#6e6c66` | Metadata |
| `--line` | `rgba(242,240,234,.12)` | `rgba(10,10,10,.14)` | Borders and rules |
| `--line-strong` | `rgba(242,240,234,.24)` | `rgba(10,10,10,.26)` | Emphasised borders |
| `--grid-line` | `rgba(242,240,234,.055)` | `rgba(10,10,10,.07)` | Hero grid pattern |
| `--dot-halo` | `rgba(242,240,234,.14)` | `rgba(10,10,10,.12)` | Status dot halo |
| `--invert-bg` / `--invert-text` | `#f2f0ea` / `#080808` | `#0a0a0a` / `#f4f2ed` | Inverted buttons, badges |

`color-scheme` is set per theme so native form controls and scrollbars follow it. Selection colours are inverted.

**Rule:** new components use these tokens. Raw hex values belong only in `tokens.css` (the admin dashboard has its own separate stylesheet and palette).

## 3.3 Typography

| Role | Typeface | Details |
| --- | --- | --- |
| Primary | **Geist** (300/400/500/600) | Body, headings, UI. Loaded from Google Fonts with `preconnect`. |
| Technical | **Geist Mono** (300/400/500) | Labels, metadata, tags, buttons, code, footer |
| Fallbacks | Inter, system UI, Segoe UI | Sans fallback chain |
| Mono fallback | JetBrains Mono, ui-monospace, Consolas | Mono fallback chain |

Scale and treatment (implemented values):

- Hero: `clamp(2.75rem, 6.4vw, 5.25rem)`, line-height `0.98`, letter-spacing `-0.055em`, balanced wrapping.
- Section titles: `clamp(1.8rem, 3.2vw, 2.8rem)`, line-height `1.06`, letter-spacing `-0.045em`.
- Contact title: `clamp(2.6rem, 7vw, 6rem)`, line-height `0.94`, letter-spacing `-0.06em`.
- Article title: `clamp(2rem, 5.2vw, 3.4rem)`.
- Body: 16px base, line-height 1.6; article body 16.5px / 1.75.
- Mono micro-labels: 8–10px, uppercase, tracking `0.10em`–`0.18em`.
- Numerals in `<time>` use tabular figures.

Negative tracking on large type and modest weights (500) keep headings precise rather than heavy.

## 3.4 Layout, grid, and spacing

| Token / rule | Value |
| --- | --- |
| Container | `max-width: 1200px` plus gutters |
| Gutter | `clamp(20px, 4vw, 48px)` |
| Section spacing | `clamp(72px, 9vw, 128px)` |
| Header height | `72px` (`64px` at ≤920px) |
| Radii | `24px` large, `16px` medium, `8px` small |
| Easing | `cubic-bezier(0.22, 1, 0.36, 1)` |

Recurring layout patterns:

- **Section frame:** `220px` index column + flexible content column, collapsing to one column at ≤920px (`css/sections.css`).
- **Editorial rows:** `180px` metadata + flexible body + `32px` arrow; blog rows use `150px` metadata (`css/editorial.css`). At ≤700px, metadata moves to its own full-width row.
- **Hero:** two columns at roughly `1.02fr / 0.98fr`, collapsing at ≤920px.
- **About:** `1.15fr / 0.85fr` copy and spec list.
- **Projects:** two equal card columns; four cards are visible by default and the rest sit behind a "See more projects" toggle. A lone card spans the full row.
- **Tech stack:** three columns → two → one.
- **Article:** single column capped at `760px` plus gutters.
- **Project detail:** single column capped at `820px` plus gutters, with a `150px` label column for Purpose/Function/Stack that stacks at ≤700px.

Vertical rhythm is driven by `margin-top` scales on article content (`1.15em` between blocks, larger before headings), not by fixed pixel margins.

## 3.5 Visual motifs

- **Indexed labels:** `About / 002`, `Projects / 003`, … `Contact / 008`; nav items number themselves `01`–`06` in the mobile drawer.
- **Status dot:** a small filled circle with a soft halo, used in the eyebrow, profile card, and project tags.
- **Profile instrument:** a square stage with a masked 40px grid, three concentric rings (dashed/solid/dashed), four `+` crosshairs, an orbit dot, a circular portrait, curved SVG text around it, four floating tech pills, a three-cell facts strip, and a rotated "Agentic engineering" badge.
- **Rules instead of boxes:** most sections use 1px top/bottom borders rather than card containers. Cards are reserved for the project and the profile.
- **Arrows:** `↗` for outbound/engagement, `↑` for back to top and collapsing a list, `↓` for expanding a list, `←` on article and project back links.

## 3.6 Motion and interaction

- Nav underline scales in from the left on hover/active.
- Arrow glyphs translate `(2–3px, -2–3px)` on hover.
- Project card border and background lift one surface step.
- The "See more projects" control is a quiet mono text link (no pill or border) that brightens on hover; its arrow flips from ↓ to ↑ when expanded.
- Mobile nav slides/fades in; body scroll locks while open.
- `prefers-reduced-motion: reduce` collapses scroll behaviour, animations, and transitions to near-zero duration.

## 3.7 Theme handling

- `data-theme` is set on `<html>`.
- An inline script in each page `<head>` runs before paint: it reads `localStorage.theme`, otherwise follows `prefers-color-scheme`, and updates `<meta name="theme-color">`. This prevents a theme flash.
- `js/theme.js` synchronises the toggle's `aria-label` and `aria-pressed` (pressed means dark) and persists the choice.
- If storage is unavailable, the site still works; the error is swallowed.

## 3.8 Responsive behaviour

Breakpoints are centralised in `css/responsive.css`:

| Width | Change |
| --- | --- |
| ≤1120px | Tighter nav gaps, smaller hero gap, profile card capped at 470px |
| ≤920px | Header 64px; brand text hidden; hamburger menu; nav becomes a full-screen drawer; hero, section heads, about, projects, contact collapse to one column; stack 3→2 |
| ≤700px | Editorial/blog rows reflow; hero and contact titles step down; timeline and project-detail label columns stack |
| ≤560px | Profile instrument scales down; stack 1 column; email wraps; footer stacks |
| ≤400px | Further title and profile reductions |

`prefers-reduced-motion` is handled at the end of the same file.

## 3.9 Accessibility principles

Implemented:

- Skip link to `#main`.
- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`, `article`).
- Every section is labelled with `aria-labelledby`.
- Visible `:focus-visible` outline with offset.
- Async states use `aria-live="polite"`.
- Decorative glyphs and motifs are `aria-hidden`.
- Icon-only buttons have labels; the mobile toggle updates `aria-expanded` and its label.
- Escape closes the mobile nav and returns focus to the toggle.
- Reduced-motion support.
- Cover images in articles use empty `alt` (decorative) and lazy loading.
- Contrast is carried by the token palette (light text on dark, dark text on light).

The last Lighthouse audits (4 December 2026) reported **1.0** for accessibility, best practices, and SEO on both the home page and an article page.

---

# 4. Technology Stack

## 4.1 Public site

| Technology | Version / form | Purpose |
| --- | --- | --- |
| HTML5 | Static generated files | Page structure |
| CSS3 | Custom properties, Grid, Flexbox, `clamp()`, `text-wrap` | Visual system and responsive layout |
| JavaScript | Browser-native, ES5-style IIFEs | Theme, nav, year, blog, radar, article, project list, and project detail rendering |
| Node.js | Build-time only | Runs `build.mjs` |
| `build.mjs` | Zero-dependency ESM script | Expands includes and tokens into `index.html`, `post.html`, and `project.html` |
| Geist / Geist Mono | Google Fonts | Typography |
| GitHub Pages | Branch `main`, root folder | Static hosting |
| GitHub | Public repository | Source control |

There is **no package manager, bundler, transpiler, or framework** in the site repo. `js/*.js` files are served as written.

## 4.2 Blog, Projects, and admin API

| Technology | Version | Purpose |
| --- | --- | --- |
| Node.js | `>=20` | Runtime |
| Express | `^4.21.1` | HTTP server and routing |
| `@supabase/supabase-js` | `^2.45.4` | Postgres, Auth, Storage client |
| Supabase | Hosted | PostgreSQL database (`posts`, `projects`), authentication, object storage |
| Zod | `4.6.7` (pinned) | Request validation |
| `sanitize-html` | `^2.13.1` | Server-side rich-text sanitization |
| Quill | `2.0.2` (pinned) | Admin rich-text editor |
| `multer` | `^2.5.0` | Cover image upload (memory storage) |
| `helmet` | `^8.0.0` | Security headers and CSP |
| `cors` | `^2.8.5` | Origin allowlist |
| `express-rate-limit` | `^7.4.1` | API and login throttling |
| `dotenv` | `^16.4.5` | Local environment loading |
| `supertest` + `node:test` | dev | API tests (59 passing) |

Quill is pinned because `2.0.3` carries an unpatched advisory in an HTML-export API this project does not use; pinning keeps `npm audit` clean.

## 4.3 Infrastructure

| Service | Plan | Purpose |
| --- | --- | --- |
| GitHub Pages | Free | Serves the static site from `main` |
| Render | Free web service, Singapore | Runs the API and admin dashboard |
| Supabase | Hosted project | Database, Auth users, `covers` storage bucket |

Render free instances sleep after roughly 15 minutes of inactivity. The first request then takes 30–60 seconds; the client shows a "Waking the blog service…" message.

## 4.4 Deliberate non-dependencies

- No React/Vue/Svelte.
- No CSS framework or preprocessor.
- No third-party static-site generator (the custom `build.mjs` is intentionally tiny).
- No ORM (Supabase client + SQL schema).
- No CI pipeline (tests run manually; Render auto-deploys on commit).
- No analytics, cookie banners, or third-party scripts beyond Google Fonts on the public site.

---

# 5. Website Structure

## 5.1 Site repository tree

```
portfolio/
  index.html              Generated home page — do not edit by hand
  post.html               Generated article page — do not edit by hand
  project.html            Generated project detail page — do not edit by hand
  build.mjs               Expands src/ into the three pages
  README.md               Short contributor guide
  PORTFOLIO_DOCUMENTATION.md  This document
  assets/
    profile.jpg           Hero portrait
  css/
    tokens.css            Design tokens, dark/light palettes
    base.css              Reset, typography, utilities, skip link, container
    header.css            Sticky header, nav, theme toggle, hamburger
    hero.css              Hero copy, buttons, profile instrument
    sections.css          Shared section framing, About, Projects
    editorial.css         Radar/blog rows, Tech Stack, Learning Journey
    contact.css           Contact section and footer
    post.css              Article page
    project.css           Project detail page
    responsive.css        All breakpoints and reduced-motion handling
  js/
    config.js             Chooses API base URL by host
    theme.js              Theme toggle and persistence
    nav.js                Mobile navigation
    year.js               Dynamic footer year
    blog.js               Home blog list rendering and states
    radar.js              Merges API posts into Research Radar
    post.js               Article page rendering and states
    projects.js           Home project grid rendering, four-card cap, and toggle
    project.js            Project detail rendering, metadata, and link actions
  src/
    layout.html           Home page shell
    pages/
      post.html           Article page shell
      project.html        Project detail page shell
    partials/
      header.html         Shared header/nav (tokenised links)
      footer.html         Shared footer
    sections/
      hero.html           Section 001 / Home
      about.html          Section 002
      projects.html       Section 003
      research.html       Section 004 / Research Radar
      blog.html           Section 005
      stack.html          Section 006 / Tech Stack
      journey.html        Section 007 / Learning Journey
      contact.html        Section 008 / Contact
```

## 5.2 File responsibilities

| File | Responsibility |
| --- | --- |
| `build.mjs` | Resolves `<!-- include: ... -->` directives, applies `{{token}}` replacements, writes a generated banner plus the page. Detects circular includes. Normalises CRLF to LF internally. |
| `src/layout.html` | Home `<head>`, theme bootstrap script, CSS order, header/footer includes, all eight section includes, script order. |
| `src/pages/post.html` | Article `<head>` (article OG tags, empty canonical), article skeleton, state panel, header/footer includes, article script. |
| `src/pages/project.html` | Project detail `<head>` (project OG tags, empty canonical), detail skeleton (Purpose, Function, Stack, actions), state panel, header/footer includes, project script. |
| `src/partials/header.html` | Brand, primary nav (six links), theme toggle, mobile toggle. Uses `{{base}}` and `{{home-active}}`. |
| `src/partials/footer.html` | Copyright with `#year`, location line, back-to-top link. |
| `src/sections/*.html` | One section each, with stable `id`s used by the nav. |
| `css/tokens.css` | The only place raw colours live; also fonts, spacing, radii, easing. |
| `css/base.css` | Box-sizing reset, body type, link/button resets, `::selection`, focus ring, skip link, `.container`, `.visually-hidden`. |
| `css/header.css` | Sticky translucent header, brand mark, nav underline, theme/nav buttons, hamburger transforms. |
| `css/hero.css` | Hero grid, title, intro, buttons, meta, and the entire profile card instrument. |
| `css/sections.css` | `.section`, `.section-head`, index/title/note, `.tag`, About grid, project cards and grid, status dots, and the "See more projects" toggle. |
| `css/editorial.css` | Radar and blog row grids, list states, retry button, Tech Stack grid, timeline. |
| `css/contact.css` | Contact layout and footer. (The article page loads this file for footer styles.) |
| `css/post.css` | Article state panel, head, cover, body typography, Quill list/code/alignment output, footer. |
| `css/project.css` | Project detail layout, Purpose/Function/Stack blocks, action buttons, and the ≤700px stack. |
| `css/responsive.css` | Breakpoints 1120/920/700/560/400 and reduced motion. Loaded last. |
| `js/config.js` | Sets `window.PORTFOLIO_CONFIG.apiBaseUrl`: local hosts/file → `http://localhost:3000`, everything else → the Render URL. |
| `js/theme.js` | Toggle handler, aria state, `localStorage` persistence, theme-color meta. |
| `js/nav.js` | Open/close drawer, close on link click, Escape, close when crossing to desktop. |
| `js/year.js` | Writes the current year into `#year`. |
| `js/blog.js` | Fetches `/api/posts`, renders rows, handles loading/waking/empty/error+retry. |
| `js/radar.js` | Fetches `/api/radar`, renders rows, handles loading/empty/error+retry. |
| `js/post.js` | Reads `?slug=`, fetches the article, updates title/meta/canonical/OG, renders metadata, cover, and sanitized HTML; handles missing/error states. |
| `js/projects.js` | Fetches `/api/projects`, renders the project cards, caps the list at four, and drives the "See more projects" toggle; handles loading/waking/empty/error+retry. |
| `js/project.js` | Reads `?slug=`, fetches the project, updates title/meta/canonical/OG, renders status, Purpose, Function, Stack, and safe live/repository links; handles missing/error states. |

## 5.3 Generated versus source files

`index.html`, `post.html`, and `project.html` are **build artifacts committed to the repository**, because GitHub Pages serves static files from the repo root. They begin with:

```html
<!-- Generated by build.mjs from src/. Edit src/ and run: node build.mjs -->
```

**Never edit them by hand.** Any change will be overwritten by the next build.

## 5.4 Build pipeline

`build.mjs`:

1. Defines three pages:

   | Output | Template | Tokens |
   | --- | --- | --- |
   | `index.html` | `src/layout.html` | `base: ""`, `home-active: " is-active"` |
   | `post.html` | `src/pages/post.html` | `base: "index.html"`, `home-active: ""` |
   | `project.html` | `src/pages/project.html` | `base: "index.html"`, `home-active: ""` |

2. Expands full-line include comments:

   ```html
   <!-- include: sections/about.html -->
   ```

   Includes are line-based and recursive; a circular include throws an error.

3. Replaces `{{base}}` and `{{home-active}}`:
   - On the home page, `{{base}}` is empty, so links are `#about`, `#blog`, etc.
   - On the article page, `{{base}}` is `index.html`, so the brand and nav return to the home page.
   - `{{home-active}}` adds the active class only on the home page.

4. Writes the banner and both files.

There is no minification, hashing, or asset pipeline. What you read in `css/` and `js/` is what ships.

## 5.5 CSS cascade order

The order in both page heads is significant:

```
tokens.css → base.css → header.css → hero.css → sections.css
→ editorial.css → contact.css → post.css (article only) → project.css (project only)
→ responsive.css
```

`responsive.css` must remain last so breakpoint overrides win. If a new stylesheet is added, include it in `src/layout.html` and the relevant page shell (`src/pages/post.html`, `src/pages/project.html`) before `responsive.css`, then rebuild.

## 5.6 API repository tree

```
Personal-Website-API/
  package.json
  render.yaml
  .env.example
  README.md                  (setup/deployment guide; see maintenance note)
  admin/
    index.html               Login view; Blog/Projects tabs, lists, editors, preview
    admin.css                Admin-only styling
    admin.js                 Login, tab state, post/project CRUD, upload, preview, toasts
  src/
    server.js                Config load, Supabase repository, listen, graceful shutdown
    app.js                   Express app: helmet CSP, CORS, JSON, rate limits,
                             static admin + Quill vendor, routes, error handling
    config.js                Env parsing and validation
    lib/
      constants.js           Categories, radar categories, post statuses, project statuses
      errors.js              AppError + asyncHandler
      sanitize.js            Allowed tags/attributes, link hardening
      slug.js                Slugify + unique suffixing
      validate.js            Zod schemas + UUID check + validateBody
      repository-supabase.js All database/storage operations and row mapping
    middleware/
      auth.js                Bearer token verification
      errors.js              404 and error response shape
      upload.js              Multer MIME/size limits
    routes/
      public.js              /posts, /posts/:slug, /radar, /projects, /projects/:slug
      admin.js               Login, session, post/project CRUD, status, uploads
  supabase/
    schema.sql               Tables, indexes, RLS, trigger, storage bucket, admin seed
    migrations/
      001_projects.sql       Projects table, indexes, RLS policies, timestamp trigger
      002_project_video.sql  Adds the optional projects.video_url column
  tests/
    api.test.js
    config-cors.test.js
    lib.test.js
    projects.test.js
    radar.test.js
    support/                 Memory repository, test context
```

## 5.7 Joining the two repositories

The site has no build-time dependency on the API. They meet only at runtime:

```
Browser (GitHub Pages)
  → js/config.js chooses the API base
  → fetch /api/posts, /api/radar, /api/posts/:slug
  → fetch /api/projects, /api/projects/:slug
  → Render (Express) validates/CORS-checks
  → Supabase (RLS-scoped anon or user JWT)
```

The admin dashboard is served by the API itself, not by GitHub Pages, and calls `/api/admin/*` on its own origin.

---

# 6. Features and Functionality

## 6.1 Global shell

**Implemented.**

- Sticky translucent header with backdrop blur and a 1px bottom rule.
- Brand: `RJ` monogram + full name; on mobile only the monogram remains.
- Primary navigation: Home, About, Projects, Research Radar, Blog, Contact. Tech Stack and Learning Journey are sections without nav links.
- Theme toggle (dark/light), persisted in `localStorage["theme"]`, initialised before paint.
- Mobile drawer below 920px with numbered items, scroll lock, Escape handling, and auto-close on navigation.
- Skip link, focus rings, smooth scrolling with header offset (`scroll-padding-top`).
- Footer: dynamic year, "Designed & built in the Philippines", back-to-top link.

## 6.2 Home page sections

| # | Section | Behaviour |
| --- | --- | --- |
| 001 | Hero / Profile | Static. Headline, intro, GitHub and email buttons, location/availability meta, and the profile instrument card. Profile facts: Philippines, Generative AI, Currently Learning. Tech pills: Python, LLMs, RAG, AI Agents. |
| 002 | About | Static two-column: narrative copy and a spec list (Focus, Interests, Approach, Location). |
| 003 | Projects | Empty container filled at runtime from the API. Renders in-progress and completed projects as cards, four at a time, with a "See more projects" toggle. Shows loading, waking, empty, and error states. Each card links to `project.html?slug=…`. |
| 004 | Research Radar | Empty container filled at runtime from the API. Shows loading, empty, and error states. |
| 005 | Blog | Empty container filled at runtime from the API. Shows loading, waking, empty, and error states. |
| 006 | Tech Stack | Static three-group list: Languages (JavaScript, HTML, CSS, SQL), Web (Node.js, Express, Supabase, Git), Tools (VS Code, OpenCode, Claude). |
| 007 | Learning Journey | Static ordered timeline, 2023 → 2026. |
| 008 | Contact | Static. Large closing statement, email link, GitHub/email aside, location. |

## 6.3 Projects section

**Implemented** in `js/projects.js` and `src/sections/projects.html`.

- Fetches `GET {apiBase}/api/projects` with `Accept: application/json`.
- Renders one anchor card per project: index label (`Project / 001`), status badge, title, optional summary, stack tags, and a "View project ↗" text link.
- Cards link to `project.html?slug=<encoded slug>`.
- Only `in_progress` and `completed` projects are returned; the API never exposes drafts.
- Ordering comes from the API: in-progress first, then completed, newest first within each group.
- The first **four** cards are visible; if more exist, a quiet mono **See more projects** link expands the rest and flips to **Show fewer projects**. The control uses the same text-link treatment as the notes links.
- A lone project spans the full grid width.
- States: "Loading projects…" initially, "Waking the project service…" after 6 seconds, "No projects published yet." for an empty array, and "Couldn't load projects right now." plus a working **Retry** button on failure.
- Rendering uses `createElement` + `textContent`; project text cannot inject markup.

### Project detail page

**Implemented** in `js/project.js` and `src/pages/project.html`.

- URL: `project.html?slug=<slug>`.
- On load shows "Loading project…"; after 6 seconds "Waking the project service…".
- Fetches `GET {apiBase}/api/projects/:slug`.
- On success updates `document.title`, meta description, `og:title`/`og:description`, and a canonical URL (http/https only), then renders the status pill, title, optional summary, and the blocks in order: **Purpose**, **Function**, **Stack**, **Video**.
- The **Video** block appears only when `videoUrl` is set:
  - YouTube links (including `youtu.be`, Shorts, live, and embed URLs) render a lazy 16:9 `iframe` via `youtube-nocookie.com`.
  - Vimeo links render a lazy `iframe` via `player.vimeo.com`.
  - Direct `.mp4` and `.webm` links render a native `<video controls playsinline preload="metadata">`.
  - Any other valid `http(s)` URL renders a **Watch video ↗** link instead of an arbitrary iframe.
  - No autoplay; the iframe has a title and a minimal `allow` list.
- **Visit project ↗** appears when `liveUrl` is set; **View source ↗** appears when `repoUrl` is set. Both open in a new tab with `rel="noopener noreferrer"` and are rejected unless they parse as `http:` or `https:`.
- If neither link exists, the page shows "No public links for this project yet."
- On 404: "That project doesn't exist, or it isn't published." plus a back link. Network/server failures offer **Retry**.
- Missing `slug`: "No project was specified."
- Rendering uses `createElement` + `textContent`.

## 6.4 Blog list

**Implemented** in `js/blog.js`.

- Fetches `GET {apiBase}/api/posts` with `Accept: application/json`.
- Renders one anchor row per post:
  - category tag,
  - date (for example `Dec 3, 2026`; falls back to `publishedAt`, then `createdAt`, then `updatedAt`),
  - reading time (`N min`) when present,
  - title,
  - optional description,
  - decorative arrow.
- Rows link to `post.html?slug=<encoded slug>`.
- States:
  - initial: "Loading posts…" (visible in markup),
  - after 6 seconds without a response: "Waking the blog service…",
  - empty array: "No posts published yet.",
  - failure: "Couldn't load posts right now." plus a working **Retry** button.
- Rendering uses `createElement` + `textContent`, so post text cannot inject markup.
- The `.blog-list:empty` rule removes the top rule when there is nothing to show.

## 6.5 Article page

**Implemented** in `js/post.js` and `src/pages/post.html`.

- URL: `post.html?slug=<slug>`.
- On load, shows "Loading article…"; after 6 seconds shows "Waking the blog service…" if still pending.
- Fetches `GET {apiBase}/api/posts/:slug`.
- On success:
  - sets `document.title` to `"<title> — Ronald John S. Serrano"`,
  - updates meta description and `og:title` / `og:description`,
  - sets a canonical URL (`origin + pathname + ?slug=`) for http/https only,
  - renders category, full date, and reading time,
  - shows the description if present,
  - shows the cover image if `coverImageUrl` exists (`alt=""`),
  - injects `contentHtml` into the body (the API-sanitized trusted copy),
  - marks body images `loading="lazy"` and `decoding="async"`.
- On 404: "That article doesn't exist, or it isn't published." plus a back link. This is also what drafts produce.
- On network/server failure: "Couldn't load this article. Check that the blog API is running." plus **Retry** and a back link.
- Missing `slug`: "No article was specified."
- Back links return to `index.html#blog`.
- Article typography supports headings, paragraphs, lists, blockquotes, links, images, figures/captions, inline code, fenced code, rules, Quill indentation, Quill alignment classes, and Quill list markup (`data-list`, `ql-ui`, `ql-code-block`).

## 6.6 Research Radar

**Implemented** in `js/radar.js`.

- Fetches `GET {apiBase}/api/radar`.
- Renders one anchor row per included post using the shared editorial row component.
- Each API row is tagged `data-radar-post` for clean re-rendering.
- Dates use month + year (e.g. "Dec 2026").
- States: "Loading signals…" on first load, "No signals yet." when the API returns no posts, and "Couldn't load signals right now." plus a working **Retry** button on failure.
- Rendering uses `createElement` + `textContent`, so post text cannot inject markup.

A post appears in Radar only when **all** of these are true:

1. `status = 'published'`
2. `feature_in_radar = true`
3. `category` is `Research` or `AI / Improvisation`

Edits, category changes, unpublishing, and deletion appear on the next page load because the Radar reads live data.

## 6.7 Theme

**Implemented.**

- Dark by default; follows the OS preference on first visit.
- Toggle in the header on every page.
- Persisted across pages via `localStorage`.
- Pre-paint inline script avoids a flash of the wrong theme.
- `theme-color` meta matches the active theme.
- Article page uses the same mechanism.

## 6.8 Admin dashboard

**Implemented**, served at `/admin/` by the API.

### Authentication

- Email + password sign-in through `POST /api/admin/login`, which calls Supabase Auth.
- The access token is stored in `sessionStorage["pw_admin_token"]` only. Closing the tab ends the session.
- On boot, a stored token is validated with `GET /api/admin/session`; invalid tokens fall back to the login view.
- Any 401 during use signs the user out.
- Login is rate-limited to 10 attempts per 15 minutes, counting failures only.
- There is no sign-up route or UI; the Supabase setup instructions disable public registration.
- The page is `noindex, nofollow`.

### Tabs

- One dashboard with two tabs: **Blog** and **Projects**. The selected tab is tracked in `sessionStorage["pw_admin_tab"]` and restored on reload.
- Each tab owns its own list, editor, and actions; switching tabs does not discard unsaved edits in the other tab.

### Project management

- The Projects tab lists **all** projects, drafts included, newest-updated first. Each item shows title, status badge, and last-updated date.
- Create, edit, save, delete (with confirmation), and set status to Draft, In progress, or Completed.
- Slug is generated on creation from the title using the same rules as posts, displayed as `project.html?slug=…`, and is immutable after creation.
- Fields:
  - Title (required, ≤200),
  - Short summary (≤400),
  - Status (`draft`, `in_progress`, `completed`),
  - Stack as comma-separated tags (max 20; trimmed, de-duplicated, ≤40 chars each),
  - Live URL (optional, must be `http(s)`),
  - Repository URL (optional, must be `http(s)`),
  - Video URL (optional, must be `http(s)`; YouTube, Vimeo, or a direct `.mp4`/`.webm` link),
  - Purpose (plain text, ≤4000),
  - Function (plain text, ≤4000).
- Only the API decides what is public: drafts never leave the admin, and the public detail page 404s for drafts.
- Deleting a project is permanent; there is no archive state.

### Post management

- Sidebar lists **all** posts, drafts included, newest-updated first (limit 200). Each item shows title, status badge, category, and date.
- Create, edit, save, delete (with confirmation), publish, and unpublish.
- Status badge and action label switch between Draft/Publish and Published/Unpublish.
- Slug is generated on creation from the title (`-2`, `-3`, … on collision, max 80 chars) and displayed as `post.html?slug=…`. **Editing a title later does not change the slug.**
- Fields:
  - Title (required, ≤200),
  - Description (≤500),
  - Category (`Research`, `Thoughts`, `Notes`, `AI / Improvisation`),
  - Publication date (`datetime-local` → ISO),
  - Cover image upload,
  - "Feature in Research Radar" checkbox (enabled only for Radar-eligible categories),
  - rich-text body.
- Saving a new post creates a **draft**; the separate Publish action flips status.
- Unpublishing does not clear the original publication timestamp; re-publishing keeps the earlier date.

### Editor

- Quill 2.0.2, served locally from `node_modules/quill/dist` under `/admin/vendor/quill`.
- Toolbar: H2/H3, bold, italic, underline, strike, ordered list, bullet list, blockquote, code block, link, image, clear formatting.
- If Quill fails to load, the dashboard falls back to a plain textarea for raw HTML.

### Preview

- "Preview" builds a standalone light-themed HTML document from the current, unsaved form values and displays it in a sandboxed iframe inside a `<dialog>`.
- Preview content is escaped (title, description, category, date, cover URL); the body is the editor HTML.
- Closes via button, Escape, or backdrop click.

### Cover images

- JPEG, PNG, WebP, or GIF, maximum 5 MB.
- Uploaded immediately on file selection to the `covers` bucket via `POST /api/admin/uploads` (multipart field `file`).
- Stored as `<timestamp>-<uuid>.<ext>` with a one-year cache header; a public URL is returned and saved with the post.
- There is no explicit "remove cover" control in the current UI.

### UX details

- Toast notifications for save, publish, delete, upload, and errors.
- Save button disables while saving; delete is disabled for unsaved posts.
- The layout is a sidebar + editor; it is styled separately from the public site.

## 6.9 Public API

Base: `{API}/api`. No authentication. Published content only.

| Method | Path | Response |
| --- | --- | --- |
| `GET` | `/health` | `{ "ok": true }` |
| `GET` | `/posts` | `{ posts: [...] }` — published, newest first, limit 100, no `contentHtml` in the JSON |
| `GET` | `/posts/:slug` | `{ post: {...} }` with `contentHtml`; 404 for drafts/unknown |
| `GET` | `/radar` | `{ posts: [...] }` — published + featured + eligible category, newest first, limit 20 |
| `GET` | `/projects` | `{ projects: [...] }` — `in_progress` and `completed` only, in-progress first then completed, newest first within each group, limit 100 |
| `GET` | `/projects/:slug` | `{ project: {...} }` with Purpose and Function text; 404 for drafts/unknown |

Post objects expose: `id`, `slug`, `title`, `description`, `coverImageUrl`, `category`, `status`, `featureInRadar`, `publishedAt`, `createdAt`, `updatedAt`, `readingMinutes`, and — only for the single-post endpoint — `contentHtml`.

Project objects expose: `id`, `slug`, `title`, `summary`, `purpose`, `functionText`, `stack` (string array), `status`, `liveUrl`, `repoUrl`, `videoUrl`, `createdAt`, and `updatedAt`. `status` is never `draft` on the public endpoints.

## 6.10 Admin API

Base: `{API}/api/admin`. All routes except login require `Authorization: Bearer <access_token>`.

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/login` | Email + password → access token, refresh token, expiry, user |
| `GET` | `/session` | Current user |
| `GET` | `/posts` | All posts, drafts included, limit 200 |
| `GET` | `/posts/:id` | One post with content |
| `POST` | `/posts` | Create (server generates the unique slug) |
| `PUT` | `/posts/:id` | Update any subset of fields |
| `PATCH` | `/posts/:id/status` | Publish/unpublish |
| `DELETE` | `/posts/:id` | Delete (204) |
| `GET` | `/projects` | All projects, drafts included |
| `GET` | `/projects/:id` | One project |
| `POST` | `/projects` | Create (server generates the unique slug) |
| `PUT` | `/projects/:id` | Update any subset of fields |
| `PATCH` | `/projects/:id/status` | Set `draft`, `in_progress`, or `completed` |
| `DELETE` | `/projects/:id` | Delete (204) |
| `POST` | `/uploads` | Cover upload (multipart, field `file`) |

Errors use one shape:

```json
{ "error": { "message": "…", "code": "…", "details": {} } }
```

Common codes: `validation_error` (422), `invalid_credentials` / `unauthorized` (401), `forbidden` / `cors_denied` (403), `not_found` (404), `slug_taken` (409), `unsupported_media_type` (415), `rate_limited` (429), `database_error` / `upload_failed` (502).

## 6.11 Data model

`public.posts`:

| Column | Type | Rules |
| --- | --- | --- |
| `id` | uuid | Primary key, `gen_random_uuid()` |
| `slug` | text | Unique; `^[a-z0-9]+(?:-[a-z0-9]+)*$` |
| `title` | text | 1–200 characters |
| `description` | text | Default `''`, ≤500 |
| `content_html` | text | Default `''` |
| `cover_image_url` | text | Nullable |
| `category` | text | One of the four categories |
| `status` | text | `draft` or `published` |
| `feature_in_radar` | boolean | Default false |
| `published_at` | timestamptz | Set automatically on first publish if empty |
| `created_by` | uuid | References `auth.users` |
| `created_at` / `updated_at` | timestamptz | Trigger maintains `updated_at`; sets `published_at` on publish |

Indexes: `(status, published_at desc)`, `(category)`, and a partial index on `feature_in_radar` for published rows.

`public.projects`:

| Column | Type | Rules |
| --- | --- | --- |
| `id` | uuid | Primary key, `gen_random_uuid()` |
| `slug` | text | Unique; `^[a-z0-9]+(?:-[a-z0-9]+)*$` |
| `title` | text | 1–200 characters |
| `summary` | text | Default `''`, ≤400 |
| `purpose` | text | Default `''`, ≤4000 |
| `function_text` | text | Default `''`, ≤4000 |
| `stack` | text[] | Default `{}`, ≤20 items |
| `status` | text | `draft`, `in_progress`, or `completed`; default `draft` |
| `live_url` / `repo_url` | text | Nullable; must be `http(s)` when present |
| `video_url` | text | Nullable; must be `http(s)` when present |
| `created_by` | uuid | References `auth.users`, defaults to `auth.uid()` |
| `created_at` / `updated_at` | timestamptz | Trigger maintains `updated_at` |

Indexes: `(status, created_at desc)` and `(updated_at desc)`.

RLS: anonymous and authenticated visitors can select rows whose status is `in_progress` or `completed`, or any row when `is_admin()`; insert/update/delete require an admin from `public.admins`.

Related tables: `public.admins` (user id allowlist) and the `covers` storage bucket (public read, admin write, 5 MB, JPEG/PNG/WebP/GIF).

## 6.12 Reading time

Computed in `repository-supabase.js` for every returned post:

1. Strip HTML tags and entities.
2. Collapse whitespace.
3. Count words.
4. `max(1, round(words / 200))`.

The site never computes this itself; it trusts `readingMinutes` from the API.

## 6.13 Validation, sanitization, and slugs

- **Validation:** Zod `.strict()` schemas reject unknown fields. Title 1–200, description ≤500, HTML ≤512 KB, category/status enums, `publishedAt` ISO datetime with offset (or null), cover URL must be a URL, `''`, or null. Empty updates are rejected.
- **Sanitization:** before storage, `sanitize-html` allows a fixed tag list (`h1–h4`, `p`, `br`, `hr`, strong/em/underline/strike, `blockquote`, lists, `a`, `img`, `pre`, `code`, `span`, `div`, `figure`, `figcaption`), a fixed attribute allowlist, and `ql-*` classes. Scripts, event handlers, and unsafe schemes are removed. Links are forced to `rel="noopener noreferrer"` and `target="_blank"` unless explicitly `_self`.
- **Slugs:** NFKD normalisation, accents stripped, lowercased, apostrophes removed, non-alphanumerics collapsed to hyphens, trimmed to 80 characters, fallback `post`, then suffixed `-2`, `-3`, … until unique.
- **Project validation:** title 1–200, summary ≤400, purpose and function ≤4000 characters, stack is at most 20 tags (1–40 characters each), status is one of `PROJECT_STATUSES`, and live/repository/video URLs must parse as `http:` or `https:`. `''` and `null` are accepted for any URL and normalized to `null`. Empty updates are rejected.
- **Project sanitization:** project fields are stored and rendered as plain text. The admin and API never accept HTML for `purpose` or `functionText`, so the public page uses `textContent` with nothing to sanitize.

## 6.14 Loading, empty, and error states

| Surface | Loading | Slow / cold start | Empty | Failure |
| --- | --- | --- | --- | --- |
| Blog list | "Loading posts…" | "Waking the blog service…" after 6s | "No posts published yet." | "Couldn't load posts right now." + Retry (visible) |
| Article | "Loading article…" | "Waking the blog service…" after 6s | — | 404 message + back link; other errors + Retry + back link |
| Radar | "Loading signals…" | — | "No signals yet." | "Couldn't load signals right now." + Retry |
| Projects | "Loading projects…" | "Waking the project service…" after 6s | "No projects published yet." | "Couldn't load projects right now." + Retry |
| Project detail | "Loading project…" | "Waking the project service…" after 6s | — | 404 message + back link; other errors + Retry + back link |
| Admin | "Loading…" in list; button states | — | "No posts yet." / "No projects yet." | Toast with API message |

## 6.15 Security model

**Implemented.**

- **RLS on every table.** Anonymous visitors can select published posts only; admins can see drafts. Writes require a signed-in user present in `public.admins`.
- **`is_admin()`** is a `security definer` SQL function with a fixed `search_path`, executable by `anon` and `authenticated`.
- **JWT verification** on every admin request via Supabase `auth.getUser(token)`.
- **Database work runs under the user's token**, so RLS applies to the backend as well as the browser.
- **No `service_role` key** is used anywhere. Only the anon/publishable key reaches the server (and is public by design).
- **CORS allowlist:** `PUBLIC_ORIGIN` entries (comma-separated), both `localhost`/`127.0.0.1` variants, the API's own origin (for the hosted admin), requests with no Origin, and `Origin: null`. Everything else gets `403 cors_denied`.
- **Helmet CSP:** `default-src 'self'`, scripts self only, styles self plus inline (Quill), images self/data/https, `connect-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`.
- **Rate limits:** 300 requests / 15 min across `/api`; 10 failed logins / 15 min.
- **Upload limits:** MIME allowlist, 5 MB, one file, memory storage, randomised object names.
- **Admin hardening:** `noindex, nofollow`, no sign-up, token in `sessionStorage`, immediate sign-out on 401.
- **Secrets:** `.env` is gitignored; only variable names are documented. Render stores values as environment variables.

## 6.16 Feature status summary

| Feature | Status |
| --- | --- |
| Static home page and all eight sections | Implemented |
| Dark/light theme with persistence | Implemented |
| Responsive layout down to 400px | Implemented |
| Mobile navigation drawer | Implemented |
| Blog list from API | Implemented |
| Article page with shareable slug URL | Implemented |
| Research Radar merge | Implemented |
| Admin login, draft/published lists | Implemented |
| Admin create/edit/delete/publish/unpublish | Implemented |
| Rich-text editor + preview | Implemented |
| Cover upload | Implemented |
| Server-side validation, sanitization, RLS | Implemented |
| Hosted API + admin on Render | Implemented |
| GitHub Pages deployment | Implemented |
| Projects section from API | Implemented |
| Project detail page with shareable slug URL | Implemented |
| Admin projects tab and project CRUD | Implemented |
| Project statuses and draft privacy | Implemented |
| Four-card project list with "See more projects" toggle | Implemented |
| Optional embedded project video (YouTube, Vimeo, direct file) | Implemented |
| Blog search/filtering | Not in scope |
| CMS for non-blog/project sections | Not in scope |
| AI assistant / GitHub API integration | Not in scope |
| Custom domain | Proposal |
| Sitemap / robots.txt / RSS | Proposal |

---

# 7. Development Roadmap

Phase labels are not centrally tracked. One is visible in the repository: `css/tokens.css` says "Phase 1: structure, visual system, responsive layout". The blog work was tracked as a separate phase (referred to as Phase 3 in project planning), and the Projects expansion shipped as a follow-on to that. The roadmap below reconstructs what actually happened, in order.

## 7.1 Phase 1 — Foundation (complete)

**Goal:** a complete, responsive, monochrome portfolio with a distinct visual system.

Delivered in `ac1372c` ("Build monochrome developer portfolio", 2 December 2026):

- design tokens and dark/light palettes,
- base typography and reset,
- sticky header, navigation, theme toggle,
- hero with the profile instrument card,
- About, Projects, Research Radar, Blog shell, Tech Stack, Learning Journey, Contact,
- footer,
- responsive breakpoints and reduced-motion handling,
- an empty Research Radar section shell (API-driven).

## 7.2 Phase 1.x — Refinements and modularisation (complete)

| Commit | Change |
| --- | --- |
| `7d1f5a7` | Replaced the profile image |
| `8d0dd77` | Updated the About "approach" copy |
| `d876545` | Finalised "Plan → Build → Verify → Document" |
| `d78e8e2` | Removed the "Currently Exploring" section |
| `4c9a946` | Renumbered sections after removal |
| `300cad4` | Split the single-file site into modular `src/` files and added `build.mjs` |
| `6fc0535` | Merged the modular refactor into `main` |

After this phase, the site was still fully static, and `index.html` was generated from `src/`.

## 7.3 Phase 2 — Projects expansion (complete)

The original static section held one card and a dashed "More / Soon" note. The expansion replaced it with an API-backed system:

- `public.projects` table, migration `supabase/migrations/001_projects.sql`, RLS, and timestamp trigger.
- Public `GET /api/projects` and `GET /api/projects/:slug`; admin CRUD and status routes.
- Zod project schemas, slug generation, and an in-memory test repository.
- Admin **Projects** tab with list, editor, delete, and draft/in-progress/completed status.
- Public project cards with four-at-a-time visibility and a "See more projects" toggle.
- Dedicated `project.html?slug=…` page showing Purpose, Function, Stack, then live/repository links.
- Optional embedded project video via `002_project_video.sql` (YouTube, Vimeo, or a direct video file), with no file uploads.

Delivered on the `feature/projects-cms` branches and merged into both `main` branches with `--no-ff` (`42d5d7c` site, `d1ba957` API). The optional video field followed as a small extension on the same project model.

## 7.4 Phase 3 — Blog platform (complete)

**Goal:** a private, secure blog system with a public reading experience, wired into the existing static site without rebuilding it.

### Backend (private repo)

| Commit | Change |
| --- | --- |
| `c795ce5` | Supabase schema and setup docs |
| `e8d86de` | Admin account auto-seed in schema |
| `d10f373` | Express API, admin dashboard, tests |
| `9056aba` | Pinned secure dependency versions (Quill 2.0.2) |
| `f6b8583` | Reading time; server bound to loopback |
| `622152a` | Both loopback origins; reading-time docs |
| `5744f44` | Hosted deployment support: `HOST`, `TRUST_PROXY`, multi-origin `PUBLIC_ORIGIN`, `render.yaml`, deployment docs |
| `eea82cf` | Current Render auto-deploy field |

### Public site

| Commit | Change |
| --- | --- |
| `1451a7d` | Connected the public blog and Research Radar to the API |
| `d25cd9e` | Reused the date helper in the blog list |
| `bb784a5` | "Waking the blog service…" cold-start message |
| `07f6c6d` | Switched API base by host (local vs Render) |
| `706f582` | Merged the blog integration into `main` |

### Deployment outcome

- API deployed on Render (free, Singapore) from the private repo via blueprint.
- `PUBLIC_ORIGIN` set to the Pages origin plus local development.
- `js/config.js` points non-local hosts at the Render URL.
- GitHub Pages enabled on `main`, root folder.

## 7.5 Phase 3.x — Post-deployment hardening (complete)

| Commit | Change |
| --- | --- |
| `4bead78` (API) | Allow the API's own origin so the hosted admin can sign in |
| `d740870` (site) | Keep the blog error message visible when the API fails |

These were real production bugs found during live verification and fixed with regression tests (self-origin login returns 401 instead of 403; other origins still rejected).

## 7.6 Current position

| Area | State |
| --- | --- |
| Static portfolio | Complete and live |
| Blog backend and admin | Complete, deployed, 59/59 tests passing |
| Public blog and Radar | Complete and live |
| Projects API, admin tab, and public pages | Complete, deployed; 59/59 tests passing |
| Content | One published test post exists; the Projects table is empty until the owner adds projects |
| Operations | No CI; manual tests; Render free-tier cold starts |

## 7.7 Next milestones

No phase is formally scheduled. The Projects expansion and the blog platform are both complete. Recommended next steps are listed as proposals in Section 8; none of them is agreed until the owner decides. The immediate operational task is adding real projects through the admin, since the public list is currently empty.

---

# 8. Future Improvements

Everything in this section is a **proposal**. Nothing here is implemented, scheduled, or implied by the current code.

## 8.1 Content and editorial

| Idea | Why it fits | Notes / dependencies |
| --- | --- | --- |
| Replace the test post with a real first article | The blog currently shows placeholder content publicly | No code changes; use the admin |
| Fill the Projects list with real case studies | The Projects system is live but the table is empty | No code changes; use the admin Projects tab |
| Add an RSS/Atom feed | Readers and aggregators can follow the blog without a platform | Generate a static `feed.xml` at build time from an API snapshot, or serve it from the API |
| Series or related posts | Helps longer technical writing | Requires a taxonomy decision (series field or tags) and schema changes |
| Draft preview links | Share a private preview before publishing | Needs signed, expiring URLs or an authenticated preview route |

## 8.2 Discoverability

| Idea | Why it fits | Notes |
| --- | --- | --- |
| `robots.txt` and `sitemap.xml` | The site currently has neither; search engines have no map | Static files at the repo root; article and project URLs use a query string, so include them explicitly |
| Per-article Open Graph images | Articles currently have OG title/description but no image | Could generate static cards at publish time or use a simple branded default |
| Structured data (JSON-LD) | Improves article rich results | Must be injected client-side today, which limits crawler support |
| Custom domain | More professional than a GitHub Pages project URL | Requires purchase, DNS, and a Pages custom-domain setting; also update `PUBLIC_ORIGIN` |
| Pre-rendered article or project HTML, or edge rendering | Social scrapers and non-JS crawlers currently see generic meta tags | The largest architectural change in this list; would replace or supplement the query-param pages |

## 8.3 Performance and resilience

| Idea | Why it fits | Notes |
| --- | --- | --- |
| Remove Render cold starts | First visit after idle takes 30–60 s | Upgrade the Render plan, add a periodic ping, or move the API to an always-on host |
| Self-host fonts | Removes a third-party dependency and a render-blocking request | Adds font files to the repo; needs licensing review |
| Responsive image pipeline | Covers can be large | Generate multiple widths and `srcset`; currently uploads are stored as-is |
| Static caching strategy for API responses | Reduces database reads and cold-start impact | Add cache headers or a small CDN in front of the API |
| CI for tests | Prevent regressions before deploy | GitHub Actions running `npm test` in the API repo; Render already auto-deploys on commit |

## 8.4 Operations and insight

| Idea | Why it fits | Notes |
| --- | --- | --- |
| Privacy-friendly analytics | Understand which writing is read | Avoid third-party trackers if possible; could be a self-hosted counter |
| Automated link/health checks | Detect a broken API before visitors do | Scheduled request to `/api/health` and a few article URLs |
| Backup/export routine | Blog content is the only irreplaceable data | Periodic Supabase export or a small JSON export route |
| Dependency update cadence | Keep the private API patched | Re-check the Quill pin and `npm audit` each cycle |

## 8.5 Explicitly deferred or excluded

Do **not** treat these as backlog items without a new decision:

- Blog search or category filters (the typographic list is intentional).
- A CMS for About, Tech Stack, or any section other than Blog and Projects.
- An AI assistant or chat interface on the portfolio.
- GitHub API integration (repositories are linked manually).
- Rebuilding the public site as a React/Next/Vue application.
- Exposing the admin dashboard through the public site.

---

# 9. Development Guidelines

## 9.1 Golden rules

1. **Edit `src/`, never the generated pages.** `index.html`, `post.html`, and `project.html` are outputs.
2. **Keep the public site framework-free.** Plain HTML, CSS, and browser JavaScript only.
3. **Stay monochrome.** No new accent colours; use tokens.
4. **The API is the only dynamic data source.** Do not hardcode posts into the site.
5. **Sanitize on the server, render the trusted copy.** The only `innerHTML` in the public site is the article body returned by the API.
6. **Never expose `service_role`.** The anon/publishable key is the only Supabase key allowed in the API and browser.
7. **Do not silently widen scope.** Search, AI assistants, CMS beyond Blog/Projects, and GitHub integration are excluded by decision.
8. **Verify before declaring done.** Build, run, test the states, and check both themes and mobile width.

## 9.2 Standard editing workflow

```sh
# 1. Edit source
#    src/sections/*.html, src/pages/*.html, src/partials/*.html
#    css/*.css
#    js/*.js

# 2. Rebuild the pages
node build.mjs

# 3. Serve over HTTP (do not rely on file://)
python -m http.server 8000

# 4. Open http://localhost:8000/
```

For API work:

```sh
cd Personal-Website-API
npm install
npm run dev        # http://localhost:3000
npm test
```

Run both servers to exercise blog/Radar/admin locally. The site uses `http://localhost:3000` on loopback; the API allows `http://localhost:8000` by default.

## 9.3 Adding or changing a section

1. Create `src/sections/<name>.html` with this shape:

   ```html
   <section class="section container" id="<name>" aria-labelledby="<name>-title">
     <div class="section-head">
       <p class="section-index">Name / 00X</p>
       <div>
         <h2 class="section-title" id="<name>-title">…</h2>
         <p class="section-note">…</p>
       </div>
     </div>
     …
   </section>
   ```

2. Add `<!-- include: sections/<name>.html -->` to `src/layout.html` in the intended order.
3. Add a nav link in `src/partials/header.html` if it belongs in the primary nav.
4. Use the next free index number (currently 009) and renumber later sections if inserted in the middle.
5. Put styles in the most relevant CSS file, or create one and add it before `responsive.css` in both page heads.
6. Run `node build.mjs` and commit the regenerated pages.

Removing a section means deleting its include, its file, its nav entry, and renumbering the remaining indexes (this was done when the "Currently Exploring" section was removed).

## 9.4 CSS conventions

- **Tokens first.** Colours, fonts, spacing, radii, easing, and header height come from `tokens.css`.
- **No raw colours outside `tokens.css`** in the public site.
- **Grayscale only.** Use `--text`, `--text-soft`, `--muted`, `--faint`.
- **Fluid values** use `clamp()` for type and major spacing.
- **Rules, not boxes.** Prefer 1px borders to card containers, except where the design intentionally uses a card (profile, project).
- **One concern per file**, with the known exceptions:
  - `sections.css` holds shared framing plus About and Projects;
  - `editorial.css` holds Radar/Blog plus Tech Stack and Journey;
  - `contact.css` holds Contact plus the footer.
- **Breakpoints live only in `responsive.css`.** Do not scatter media queries.
- **No `!important`** except the reduced-motion block.
- **Focus is never removed.** Keep visible `:focus-visible` styles.
- **Accessibility:** keep `aria-labelledby`, `aria-hidden` on decoration, and `aria-live` on async messages.

## 9.5 JavaScript conventions

- Each file is a self-contained IIFE:

  ```js
  (function () {
    'use strict';
    // …
  })();
  ```

- Use the existing ES5-flavoured style (`var`, `function`) rather than mixing module syntax; there is no transpiler.
- Query the DOM through stable hooks: `data-blog-list`, `data-radar-list`, `data-post-*`, `data-theme-toggle`, `data-nav-toggle`.
- Build DOM with `createElement` and `textContent`. Do **not** assign `innerHTML` from API or user data. The single exception is `post.js` writing the server-sanitized `contentHtml`.
- Always read the API base from `window.PORTFOLIO_CONFIG.apiBaseUrl`; do not hardcode hosts in feature scripts.
- Preserve graceful degradation:
  - Blog: visible loading, 6-second wake message, empty state, error + retry.
  - Article: loading, wake, 404, error + retry.
  - Radar: visible loading, empty state, error + retry.
- Leave no console noise in production paths.
- Keep `config.js` first in the script order on any page that fetches.

## 9.6 API conventions

- Validate every request body with a **strict** Zod schema (`validateBody`).
- Sanitize rich text with `preparePostInput` **before** it reaches the repository.
- Generate slugs only on create; do not silently change a slug on update.
- Perform admin database work with the caller's JWT (`clientFor(token)`), never with elevated credentials.
- Return the standard error envelope via `AppError`.
- Keep categories, post statuses, and project statuses in sync across four places:
  1. the Supabase schema/migration check constraints,
  2. `src/lib/constants.js` (`CATEGORIES`, `STATUSES`, `PROJECT_STATUSES`, `PUBLIC_PROJECT_STATUSES`),
  3. the admin `<select>` elements in `admin/index.html`,
  4. this documentation.
- Radar categories live only in `RADAR_CATEGORIES`; changing them changes the public Radar.
- Public project visibility lives only in `PUBLIC_PROJECT_STATUSES` (`in_progress`, `completed`); never widen it to include `draft`.
- Generate project slugs with the same helper as posts, and only on create.
- Project text fields are plain text, not HTML; do not start sanitizing or rendering them as markup without a new decision.
- Project video is an external URL only. Do not add file uploads without a storage, size-limit, and bandwidth decision.
- Add or update tests for any behavioural change. Tests use an in-memory repository and need no Supabase credentials.
- Never log secrets or full tokens.

## 9.7 Changing the content model

Adding a field or category requires, at minimum:

1. schema change (column/constraint or a new migration),
2. Zod schema (`validate.js`),
3. `INPUT_TO_COLUMN`/`PROJECT_INPUT_TO_COLUMN` mapping and the `mapRow`/`mapProjectRow` output,
4. admin form field and payload,
5. public renderer (if displayed),
6. tests,
7. this document.

Removing a category is a breaking change for existing rows; migrate data first.

## 9.8 Security rules

- `.env` never leaves the machine and is never committed.
- Only `SUPABASE_URL` and the **anon/publishable** key go into Render.
- `PUBLIC_ORIGIN` must list exact origins, comma-separated, no trailing slash.
- The admin dashboard must remain on the API origin; do not copy it into the public site.
- Do not weaken the CSP, CORS allowlist, rate limits, upload MIME checks, or sanitizer allowlist without a documented reason.
- Do not render unsanitized HTML anywhere.
- Treat the API response as the trust boundary; the public site does not re-sanitize.

## 9.9 Deployment order

When API and site changes are coupled:

1. Deploy the API (push to its private `main`; Render auto-deploys).
2. Update `PUBLIC_ORIGIN` if the site origin changed.
3. Update `js/config.js` if the API URL changed.
4. Rebuild the site (`node build.mjs`).
5. Commit and push the site to `main`; GitHub Pages publishes.
6. Verify `/api/health`, `/api/posts`, `/api/radar`, `/api/projects`, an article, a project detail page, and the admin login.

Never publish a site build that points at an API which is not live; visitors would see the error state.

If the Projects migration has not run, `/api/projects` returns a 502 `database_error` (`PGRST205`); apply `supabase/migrations/001_projects.sql` before deploying API code that queries it.

## 9.10 Pre-commit checklist

- [ ] `node build.mjs` run and generated pages committed.
- [ ] No edits to `index.html` / `post.html` / `project.html` outside the build output.
- [ ] Light and dark themes checked.
- [ ] 390px mobile width checked for overflow.
- [ ] Keyboard: skip link, focus rings, mobile menu, Escape.
- [ ] Blog/Radar/Article/Projects/Project-detail states checked (success, empty, failure).
- [ ] Project drafts confirmed absent from `/api/projects` and returning 404 at `/api/projects/:slug`.
- [ ] `npm test` passes in the API repo for backend changes.
- [ ] No secrets, tokens, or `.env` content staged.
- [ ] If documentation changed: the vault note was updated and mirrored to the site repository root in the same change.
- [ ] Commit message is imperative and descriptive (e.g. "Keep the blog error message visible when the API fails").

## 9.11 Commit style

The history uses short imperative subjects, sometimes with a colon for detail:

```
Add blog integration: API-backed posts, article pages, Radar merge
Support hosted deployment: configurable host, origins, and Render blueprint
Allow the API's own origin so the hosted admin can sign in
```

Follow that pattern. Keep commits scoped to one change.

## 9.12 Documentation workflow

Documentation is a deliverable with two homes:

| Copy | Location | Purpose |
| --- | --- | --- |
| Authoring copy | Obsidian vault, `Project Web/<Document>.md` | Writing, linking, and the owner's personal knowledge base |
| Published copy | Site repository root, `PORTFOLIO_DOCUMENTATION.md` (local workspace path `portfolio/PORTFOLIO_DOCUMENTATION.md`) | Rendered on GitHub and versioned with the code |

The vault root is:

```
C:\Users\Administrator\Desktop\OpenCode\Obsidian's Note\Micmikhai's Expedition
```

The current pairing is `Project Web/Portfolio Documentation.md` in the vault ↔ `PORTFOLIO_DOCUMENTATION.md` at the local site-repo root (`portfolio/PORTFOLIO_DOCUMENTATION.md` in the workspace).

### New document

1. Create the note in `Project Web/` with a title-case filename, e.g. `Deployment Runbook.md`.
2. Create the mirror at the site repo root as `DEPLOYMENT_RUNBOOK.md` (workspace path `portfolio/DEPLOYMENT_RUNBOOK.md`) with identical content.
3. Commit and push the mirror to `main`.
4. Confirm the GitHub-rendered page opens and that tables and code blocks are intact.

### Updating a document

1. Edit the vault note first; it is the authoring copy.
2. Copy the finished content to the repository mirror.
3. Diff or hash the two files to confirm they match.
4. Commit and push the mirror.

If a change was accidentally made to the repository copy first, port it back to the vault in the same session. Do not let the copies diverge.

### Portability rules

- Use GitHub-flavoured Markdown that Obsidian also renders: headings, tables, fenced code blocks, blockquotes, and relative links.
- No `[[wikilinks]]`, Obsidian callouts (`> [!note]`), Dataview, or other plugin syntax in mirrored documents.
- GitHub `#anchor` links may not resolve in Obsidian; that is acceptable. Use Obsidian's Outline panel locally.
- Never put secrets, passwords, tokens, `.env` values, or private keys in either copy.

### Sync command (Windows PowerShell)

From the site repository root (`portfolio/`):

```powershell
$vault = "C:\Users\Administrator\Desktop\OpenCode\Obsidian's Note\Micmikhai's Expedition"
$note  = Join-Path $vault "Project Web\Portfolio Documentation.md"

Copy-Item -LiteralPath $note -Destination ".\PORTFOLIO_DOCUMENTATION.md" -Force

git add PORTFOLIO_DOCUMENTATION.md
git commit -m "Update portfolio documentation"
git push origin main
```

Change the source and destination filenames for other documents. Verify with:

```powershell
(Get-FileHash -LiteralPath $note -Algorithm SHA256).Hash
(Get-FileHash -LiteralPath ".\PORTFOLIO_DOCUMENTATION.md" -Algorithm SHA256).Hash
```

Matching hashes mean the mirror is exact.

---

# 10. Operational Reference

## 10.1 Local development

Terminal 1 — API:

```sh
cd Personal-Website-API
npm install
npm run dev
```

Terminal 2 — site:

```sh
cd portfolio
python -m http.server 8000
```

Open `http://localhost:8000/`. The site detects the loopback host and calls `http://localhost:3000`. The API allows `http://localhost:8000` by default and mirrors it to `127.0.0.1`.

Admin locally: `http://localhost:3000/admin/`.

Health locally: `http://localhost:3000/api/health`.

> On Windows PowerShell, use `npm.cmd` if script execution policy blocks `npm.ps1`.

## 10.2 Environment variables (API)

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `SUPABASE_URL` | Yes | — | `https://<project>.supabase.co` |
| `SUPABASE_ANON_KEY` | Yes | — | Anon/publishable key only |
| `PORT` | No | `3000` | HTTP port |
| `HOST` | No | `127.0.0.1` | Bind address; hosting needs `0.0.0.0` |
| `TRUST_PROXY` | No | off | Set `1` behind a proxy so rate limits see real IPs |
| `PUBLIC_ORIGIN` | No | `http://localhost:8000` | Comma-separated CORS allowlist |

The site has no environment file; its only configuration is `js/config.js`.

Render currently sets:

```
HOST=0.0.0.0
TRUST_PROXY=1
SUPABASE_URL=<secret>
SUPABASE_ANON_KEY=<publishable key>
PUBLIC_ORIGIN=https://ronjserrano.github.io,http://localhost:8000
```

## 10.3 Supabase setup

1. Create the admin user in **Authentication → Users** (auto-confirm).
2. Run `supabase/schema.sql` in the SQL editor. It creates tables, indexes, RLS, the timestamp trigger, the `covers` bucket, and seeds the admin by email.
3. Run `supabase/migrations/001_projects.sql`. It creates `public.projects`, its indexes, RLS policies, and the timestamp trigger. The migration is idempotent and can be re-run.
4. Run `supabase/migrations/002_project_video.sql`. It adds the optional `projects.video_url` column and an `http(s)` check. Run it **before** deploying API code that selects `video_url`.
5. Disable public sign-ups (**Authentication → Providers → Email**).
6. Confirm `select * from public.admins;` returns the user id.
7. Confirm `select video_url from public.projects limit 1;` runs without a missing-column error.

The base schema is idempotent and can be re-run.

## 10.4 Render deployment

1. Push the API repo to its private GitHub `main`.
2. In Render: **New → Blueprint**, select the repo, apply `render.yaml`.
3. Fill `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and `PUBLIC_ORIGIN`.
4. Wait for **Live**; check `/api/health`.
5. Copy the service URL into `portfolio/js/config.js` (the non-local branch).
6. Rebuild and push the site.

`render.yaml` summary: Node runtime, free plan, Singapore, `npm ci`, `npm start`, health check `/api/health`, auto-deploy on commit, `HOST=0.0.0.0`, `TRUST_PROXY=1`.

## 10.5 GitHub Pages

- Repo: `ronjserrano/Personal-Website`
- Settings → Pages → Deploy from a branch → `main` → `/ (root)`
- Published at `https://ronjserrano.github.io/Personal-Website/`
- Any push to `main` republishes within roughly a minute.

## 10.6 Admin usage

1. Open `/admin/` and sign in with the Supabase admin account.
2. Choose the **Blog** or **Projects** tab.

Blog:

1. **New post** → fill title, description, category, optional publication date, optional cover.
2. Write the body; preview with **Preview**.
3. **Save** creates/updates a draft.
4. **Publish** makes it public; **Unpublish** returns it to drafts.
5. To feature a `Research` or `AI / Improvisation` post in Radar, tick **Feature in Research Radar** before saving/publishing.
6. **Delete** removes the post after confirmation.

Projects:

1. **New project** → fill title, short summary, status, comma-separated stack, optional live/repository URLs, optional video URL, Purpose, and Function.
2. **Save** persists the project. Draft status keeps it out of the public site.
3. Set status to **In progress** or **Completed** to publish it; ordering on the public site is in-progress first, then completed, newest first within each group.
4. **Delete** removes the project after confirmation.

Both lists show drafts and published content together, with badges.

## 10.7 Verification commands

```sh
# API health
curl https://personal-website-api-2cfd.onrender.com/api/health

# Published posts (JSON)
curl https://personal-website-api-2cfd.onrender.com/api/posts

# Radar
curl https://personal-website-api-2cfd.onrender.com/api/radar

# Projects
curl https://personal-website-api-2cfd.onrender.com/api/projects

# One project (use a real slug)
curl "https://personal-website-api-2cfd.onrender.com/api/projects/example-project"

# One article
curl "https://personal-website-api-2cfd.onrender.com/api/posts/ai-advancement"

# API tests
cd Personal-Website-API && npm test
```

## 10.8 Troubleshooting

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| "Waking the blog service…" for up to a minute | Render free instance is asleep | Wait; it wakes on request. Consider a paid instance or ping if unacceptable |
| "Couldn't load posts right now." | API down, wrong URL, or CORS rejection | Check `/api/health`; confirm `js/config.js` and `PUBLIC_ORIGIN` |
| "Couldn't load projects right now." or `/api/projects` returns 502 | Projects table missing or API predates the migration | Run `supabase/migrations/001_projects.sql`; redeploy the API. A Supabase `PGRST205` ("table not found") means the migration never ran |
| Project detail 404s but the project exists in the admin | Status is still `draft` | Set it to In progress or Completed |
| Project links are hidden | `live_url`/`repo_url` empty or not `http(s)` | Set a full `https://…` URL in the admin |
| Project video is missing | `video_url` empty, unsupported, or the API predates `002_project_video.sql` | Set a YouTube/Vimeo/direct `.mp4`/`.webm` URL; apply the migration and redeploy. Other `http(s)` URLs render as a **Watch video** link |
| Project video 404s or is blocked by the provider | The remote video was removed, made private, or disallows embedding | Replace the URL or use a direct file link |
| Project card text shows raw characters | Fields are long or contain symbols | Fields are plain text by design; shorten or edit the copy |
| Admin shows "Origin not allowed" | `PUBLIC_ORIGIN` missing the admin origin and API predates the self-origin fix | Deploy the current API; the admin's own origin is allowed automatically |
| Admin shows "Invalid email or password" | Wrong credentials or user missing from `public.admins` | Re-check Supabase Auth and the `admins` row |
| Article says it doesn't exist | Draft, deleted, or slug typo | Check status in the admin; verify the slug |
| Render returns `404 … x-render-routing: no-server` | Wrong service hostname or service not live | Use the exact URL from the Render dashboard |
| `Invalid configuration: … is missing` on boot | Env vars not set | Fill them in the dashboard and redeploy |
| Local changes do not appear | Forgot to rebuild, or browser cache | Run `node build.mjs`, hard refresh |
| CORS works for Pages but not localhost | `PUBLIC_ORIGIN` lacks the local origin | Include `http://localhost:8000` |
| `npm.ps1` blocked in PowerShell | Execution policy | Use `npm.cmd` |

---

# 11. Known Limitations and Maintenance Notes

These are current, factual limitations — not bugs that are being hidden.

1. **Article and project metadata are client-rendered.** Title, description, OG tags, and canonical are set by JavaScript after the API responds. Crawlers and social scrapers that do not execute JavaScript see the generic `Article — Ronald John S. Serrano` or `Project — Ronald John S. Serrano` tags. Fixing this requires pre-rendering or server-side rendering.
2. **Render cold starts.** Free instances sleep after inactivity; the first request can take 30–60 seconds. The UI handles it with a waking message but cannot remove the delay.
3. **No custom domain.** The canonical site URL is the GitHub Pages project path.
4. **No `robots.txt`, `sitemap.xml`, or RSS feed.** The site has no discovery aids beyond page metadata.
5. **The Projects table is live but empty.** The API, admin tab, and public pages are deployed, but no projects exist until the owner adds them. Until then the public section shows the empty state.
6. **Production currently contains a test post.** At the time of writing: slug `ai-advancement`, title "AI ADVANCEMENT", description "nothing", body `<p>hello</p>`, category `AI / Improvisation`, featured in Radar. It is publicly visible and should be replaced or deleted.
7. **The admin cannot remove a cover image.** Uploading replaces it; there is no clear/remove control.
8. **Cover uploads are immediate and not garbage-collected.** Selecting a file uploads it before the post is saved; deleting a post does not delete its stored cover object. Unused objects can accumulate in the `covers` bucket.
9. **No automatic token refresh in the admin.** The dashboard stores only the access token; when it expires, the next request signs the user out. Signing in again recovers.
10. **Slugs are immutable after creation.** Renaming a title does not change an existing URL; old links stay valid, but the URL no longer matches the title.
11. **Static Radar discoveries are not links.** The four default rows are informational articles with no `href`.
12. **The API README's Status section is stale.** It still says the API runs locally only and that there are 35 tests. The deployed reality is: Render-hosted, 59 passing tests, admin live with Blog and Projects tabs. Treat this document and the code as authoritative.
13. **Merged feature branches remain locally.** `feature/blog-cms`, `refactor/modular-sections`, and `feature/projects-cms` (in both repos) are fully merged into `main`; they can be deleted without loss.
14. **No CI.** Tests are manual; Render deploys on every push to the API `main`.
15. **Google Fonts is a third-party dependency.** If it is unavailable, the fallback stack still renders acceptably.
16. **Documentation sync is manual.** The Obsidian authoring copy and the repository mirror are kept in step by hand, so an edit made in one place can leave the other stale until it is copied. Check both copies before trusting either.
17. **Project video is embedded, not hosted.** The site stores only a URL. Playback depends on YouTube, Vimeo, or the direct file host staying available and allowing embeds; there is no upload, transcoding, or offline copy.

---

# 12. Appendices

## Appendix A — Commit history

### Site (`Personal-Website`), oldest to newest

| Commit | Date | Subject |
| --- | --- | --- |
| `ac1372c` | 2026-12-02 | Build monochrome developer portfolio |
| `7d1f5a7` | 2026-12-02 | Replace profile image |
| `300cad4` | 2026-12-03 | Split site into modular source files |
| `8d0dd77` | 2026-12-03 | Update approach description in about.html |
| `d876545` | 2026-12-03 | Update approach to plan, build, verify, document |
| `d78e8e2` | 2026-12-03 | Remove currently exploring section |
| `4c9a946` | 2026-12-03 | Renumber sections after removing exploring |
| `6fc0535` | 2026-12-03 | Merge modular site refactor |
| `1451a7d` | 2026-12-03 | Connect public blog and Research Radar to the API |
| `d25cd9e` | 2026-12-03 | Reuse date helper in blog list |
| `bb784a5` | 2026-12-03 | Show a waking message while the API cold-starts |
| `07f6c6d` | 2026-12-04 | Point the site at the deployed API outside localhost |
| `706f582` | 2026-12-04 | Add blog integration: API-backed posts, article pages, Radar merge |
| `d740870` | 2026-12-04 | Keep the blog error message visible when the API fails |
| `2679dd9` | 2026-12-06 | Add portfolio documentation |
| `07d6aa5` | 2026-12-07 | Add API-backed projects and refresh site content |
| `42d5d7c` | 2026-12-07 | Merge branch 'feature/projects-cms' into main |

### API (`Personal-Website-API`), oldest to newest

| Commit | Date | Subject |
| --- | --- | --- |
| `c795ce5` | 2026-12-03 | Add Supabase schema and setup docs |
| `e8d86de` | 2026-12-03 | Auto-add admin account in schema |
| `d10f373` | 2026-12-03 | Add Express API, admin dashboard, and tests |
| `9056aba` | 2026-12-03 | Pin secure dependency versions |
| `f6b8583` | 2026-12-03 | Add reading time and bind server to loopback |
| `622152a` | 2026-12-03 | Allow both loopback dev origins and document reading time |
| `5744f44` | 2026-12-04 | Support hosted deployment: configurable host, origins, and Render blueprint |
| `eea82cf` | 2026-12-04 | Use current auto-deploy field in Render blueprint |
| `4bead78` | 2026-12-04 | Allow the API's own origin so the hosted admin can sign in |
| `5e99109` | 2026-12-07 | Add projects CMS |
| `d1ba957` | 2026-12-07 | Merge branch 'feature/projects-cms' into main |

## Appendix B — Glossary

| Term | Meaning |
| --- | --- |
| **RLS** | Row Level Security in PostgreSQL/Supabase; policies decide which rows a role can read or write |
| **Anon / publishable key** | Public Supabase key that acts as an anonymous user, subject to RLS |
| **`service_role` key** | Supabase key that bypasses RLS; never used in this project |
| **JWT** | Signed access token issued by Supabase Auth; the API verifies it on admin requests |
| **Slug** | URL-safe identifier for a post, e.g. `ai-advancement` |
| **Radar** | The Research Radar section; a curated list of signals, partly fed by the blog |
| **Cold start** | Delay when a sleeping free Render instance wakes on the first request |
| **Generated artifact** | `index.html`, `post.html`, `project.html`, produced by `build.mjs` and committed for Pages |
| **Phase 2** | The projects expansion: API-backed project cards, admin tab, and `project.html` detail page; complete |
| **Project status** | One of `draft`, `in_progress`, `completed`; only the last two are public |
| **Embedded video** | A project `videoUrl` rendered as a YouTube/Vimeo iframe, a native `<video>`, or a link; the file is not hosted by this project |

## Appendix C — Document scope and sources

This document was produced by inspecting:

- every file in the site repository (source templates, generated pages, CSS, JS, build script, README, Git history and branches),
- the API repository (server, config, routes, middleware, library modules, admin dashboard, schema, projects migrations, tests, blueprint, README, Git history),
- the live deployments (site, project detail, admin, and API health/posts/projects),
- the established project decisions recorded during the build.

It intentionally does not restate secret values (Supabase keys, passwords) or transient data beyond the currently published test post.

When the code and this document disagree, the code and the Git history win. Update this document in the same commit as any change to architecture, features, categories, hosting, or workflow.

This document is maintained in the owner's Obsidian vault at `Project Web/Portfolio Documentation.md` and mirrored to the repository root as `PORTFOLIO_DOCUMENTATION.md` (`portfolio/PORTFOLIO_DOCUMENTATION.md` in the local workspace). Future sessions must update both copies and push the repository copy to `main`; the procedure is in Section 9.12.

---

*End of document.*
