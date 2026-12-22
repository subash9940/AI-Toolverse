# Design System: AI ToolVerse

> Optimized for Google Stitch (`labs.google/stitch`) screen generation.
> Feed this file as design context alongside any screen prompt below to keep every screen cohesive, sharp, and non-generic.

---

## 1. Visual Theme & Atmosphere

**AI ToolVerse** is a free, open, zero-login public directory for discovering, filtering, and bookmarking real AI software (61 curated tools across 12 categories).

- **Mood:** Calm, precision-engineered developer & creator directory inspired by **Linear**, **Raycast**, and **Vercel** — crisp dark-tech surfaces with generous structure, zero marketing clutter, and fast scannability.
- **Density:** Daily App Balanced (`5 / 10`) — compact enough to browse many tools efficiently, airy enough to scan comfortably without card crowding.
- **Layout Variance:** Offset Asymmetric (`7 / 10`) — asymmetric split hero, varied section rhythms (editorial list rows, bento highlights, sidebar directory), never identical stacked 3-column card walls.
- **Motion:** Restrained Fluid (`5 / 10`) — subtle GPU-composited hover elevation, tactile button press feedback, smooth drawer slides, skeletal shimmer loading states.
- **Theme:** Dark mode by default, with a clean, high-contrast Light mode toggle. Never mix light sections inside a dark page (or vice versa).

---

## 2. Color Palette & Roles

### Dark Mode (Default)
- **Obsidian Canvas** (`#09090D`) — Primary page background (never pure `#000000`).
- **Carbon Surface** (`#111117`) — Primary card, sidebar, and container surface.
- **Slate Elevated** (`#171720`) — Secondary chips, pills, icon wells, and hover panels.
- **Hairline Border** (`rgba(255, 255, 255, 0.08)`) — Crisp 1px structural card and divider borders.
- **Strong Border** (`rgba(255, 255, 255, 0.14)`) — Focused inputs, dropdowns, and secondary buttons.
- **Crisp Chalk** (`#F4F4F7`) — Primary headings and tool titles.
- **Cool Ash** (`#A1A1B0`) — Body copy and short tool descriptions (WCAG AA compliant).
- **Muted Pewter** (`#787889`) — Category metadata, dates, keyboard hints, and disclaimers.
- **Controlled Violet-Indigo Accent** (`#7C6CF8`, hover `#6D5CFA`) — Primary CTA fill, active nav/filter highlights, focus rings, and subtle top ambient glow (`rgba(109, 92, 250, 0.15)` fading to transparent). No neon outer button glows.

### Light Mode (Switcher)
- **Soft Cloud Canvas** (`#F8F9FB`) — Primary background surface.
- **Pure Surface** (`#FFFFFF`) — Card, input, and navbar surface.
- **Muted Mist** (`#F1F3F7`) — Elevated chips, icon tiles, and secondary fills.
- **Whisper Border** (`rgba(15, 23, 42, 0.08)`) — Structural 1px dividers and card outlines.
- **Charcoal Ink** (`#0F1115`) — Primary headings and high-contrast labels.
- **Slate Body** (`#475061`) — Descriptions and body prose.
- **Indigo Accent** (`#6366F1`) — Single cohesive accent matching dark mode.

### Semantic Pricing Labels (Desaturated & Crisp)
- **Free:** Emerald tint (`#10B981` text/border at 12% background fill).
- **Freemium:** Indigo tint (`#6366F1` text/border at 12% background fill).
- **Paid:** Amber tint (`#F59E0B` text/border at 12% background fill).

---

## 3. Typography Rules

- **Display / Headings:** `Geist` or `Plus Jakarta Sans` — Weight-driven hierarchy (`600`–`700`), tight tracking (`-0.025em`), controlled scale (Hero H1 `48px–56px` desktop, max 2 lines; Section H2 `28px–32px`).
- **Body / UI Text:** `Geist` or `Satoshi` — Regular/Medium (`400`–`500`), relaxed line height (`1.6`), max `65ch` width for paragraphs. Minimum `14px` body copy.
- **Metadata / Keyboard Hints / Counts:** `Geist Mono` or `JetBrains Mono` — Used sparingly for shortcut hints (`/` or `⌘K`), tool counts, dates, and static editorial order labels.
- **Banned:** Generic serifs (`Times New Roman`, `Georgia`), oversized all-caps eyebrows above every section, decorative mixed-font emphasis words inside headlines.

---

## 4. Component Stylings

- **Navigation Bar:** Single-line sticky top header (`64px` height) with subtle frosted backdrop. Left: AI ToolVerse sparkle mark + wordmark. Center: `Home`, `Explore Tools`, `Categories`, `About`. Right: `Bookmarks` button with numeric pill badge + Light/Dark theme icon toggle. Collapses to a full-screen slide menu on mobile.
- **Buttons:** Rounded corners (`12px`). Tactile press feedback (`scale(0.98)`). Primary uses solid Indigo-Violet (`#7C6CF8` / `#6366F1`) with crisp white text and **no neon outer glow**. Secondary uses elevated surface + 1px strong border. External website links always include an external-link arrow icon.
- **Search Bar:** Prominent pill-rounded input (`16px` radius, `56px` hero height / `44px` directory height) with left search icon, right `/` keyboard shortcut badge, clear (`×`) button, and instant dropdown panel displaying matching tools, suggested search pills, and popular category shortcuts.
- **Tool Card:** Rounded `16px`, subtle `1px` border, `20px` padding. Top row: `44px` square brand-tinted monogram logo (`12px` radius) + tool title + category subtitle + bookmark toggle button. Middle: 2-line concise description. Lower tags: pricing badge (`Free` / `Freemium` / `Paid`) and optional `Editor's Pick` pill. Footer divider row: `Details ↗` link on left, `Visit Website ↗` compact button on right.
- **Filter Sidebar (Explore Page):** Sticky `256px` left panel on desktop; slides in as an overlay drawer on mobile. Contains Clear All action, Sort dropdown (`Most Popular`, `Recently Added`, `A–Z`, `Z–A`), 2×2 Pricing toggle buttons, and 12-category vertical list with live counts.
- **Loading States:** Card-shaped skeletal shimmer placeholders matching exact ToolCard geometry (never generic circular spinners).
- **Empty States:** Centered, composed card with muted icon well, clear heading, 1-sentence guidance, and a single recovery button (e.g., `Clear all filters` or `Explore AI Tools`).
- **Toast Notifications:** Compact bottom-right floating dark pill confirming bookmark add/remove actions with dismiss button.

---

## 5. Layout Principles

- **Max Width:** Contained inside `1280px` (`max-w-7xl`) centered with `16px–32px` responsive horizontal padding.
- **Hero Section:** Asymmetric split on desktop (`7 cols` left content: compact pill count, headline, concise 1-sentence description, prominent search bar, primary `Explore Tools` + secondary `Browse Categories` buttons; `5 cols` right: dark smoked-glass refractive geometric monolith visual blending seamlessly into `#09090D`). Fits cleanly above the fold with no filler scroll cues.
- **Section Rhythm (No Repeated Layouts):**
  1. Split Hero with Search
  2. Featured AI Tools (3-column card grid, 6 items)
  3. Popular Categories (3-column soft gradient-header tiles, 6 items)
  4. Recently Added (2-column compact bordered editorial list rows, 6 items)
  5. Editor's Picks (2-column horizontal spotlight cards with large `64px` logos, 4 items)
  6. Why AI ToolVerse (1 contained showcase card with metric strip + 4 calm value pillars)
  7. Compact 4-column Footer with links, all 12 categories, and third-party disclaimer.
- **No Overlapping Text:** Every headline, image, badge, and action sits in its own clean spatial zone.

---

## 6. Responsive Rules

- **Mobile (`< 768px`):** All multi-column grids collapse cleanly to `1` column. Zero horizontal overflow (`scrollWidth <= innerWidth`). Minimum `40px–44px` tap targets on icon buttons and nav links.
- **Tablet (`768px–1023px`):** Tool cards and category cards render in `2` columns; Filter sidebar collapses into a `Filters` drawer trigger beside the search bar.
- **Desktop (`>= 1024px`):** Single-line header, split hero, sticky left Filter sidebar + `2–3` column card grid.

---

## 7. Motion & Interaction

- **GPU-Only Transitions:** Animate strictly `transform` and `opacity` (180ms–220ms ease-out).
- **Hover Physics:** Subtle border brightening and tinted surface lift on Tool Cards — no bouncy gimmicks.
- **Reduced Motion:** Strictly honors `prefers-reduced-motion`.

---

## 8. Anti-Patterns (Strictly Banned)

- No pure black (`#000000`) backgrounds
- No rainbow gradients, glowing neon button halos, or overused glassmorphism
- No fake live visitor counters, fake reviews, or login/signup modals
- No emojis in UI labels, headers, or buttons (use crisp Lucide line icons exclusively)
- No uppercase mono eyebrows stacked above every single section
- No broken external image logos (use consistent tinted monogram emblems)
- No "Scroll to explore" arrows or bouncing chevrons
- No decorative dead buttons — every button maps to real client-side state
- No AI copywriting clichés ("Unleash", "Revolutionize", "Next-Gen", "Supercharge")

---

## 9. Pages & Screen Inventory (For Stitch Generation)

1. **Home (`/`)** — Asymmetric split hero + search, Featured Tools, Popular Categories, Recently Added list rows, Editor's Picks horizontal cards, Why AI ToolVerse pillar container, Footer.
2. **Explore Tools (`/explore`)** — Sticky left Filter Sidebar (Sort, Pricing, 12 Categories with counts), top instant Search bar + Sort select + active removable filter chips + results count, 3-column Tool Card grid, Empty state.
3. **Tool Details (`/tools/:id`)** — Breadcrumb trail, hero overview header (64px logo, title, pricing badge, official domain, added date, `Visit Official Website`, `Bookmark`, `Copy Link`), overview description, pricing transparency callout box, 2-column Main Features + Best Use Cases lists, 3-card Related Tools row.
4. **Categories Hub (`/categories`)** — 3-column grid of all 12 category cards with accent wash, icon tile, count pill, short description, and `Explore category →` footer link.
5. **Single Category View (`/categories/:slug`)** — Category banner card with long description & tool count, horizontal category switcher pill bar, pricing filter pills + sort dropdown, matching Tool Card grid.
6. **Bookmarks (`/bookmarks`)** — Header with saved count & inline `Clear all` confirmation, saved Tool Card grid, LocalStorage privacy tip bar, composed empty state when none saved.
7. **About (`/about`)** — Mission & free-discovery 2-column cards, 4-step usage guide grid, pricing/curation metadata explanation card, amber-bordered Third-Party Disclaimer box, CTAs.
8. **404 Not Found (`*`)** — Minimal centered compass icon, clear message, live Search bar, `Back to Home` + `Explore Tools` buttons.

### Site Content Summary (Real Data)
- **Brand:** AI ToolVerse
- **Tagline:** Discover the Best AI Tools for Everything.
- **Total Dataset:** 61 real AI tools (ChatGPT, Claude, Google Gemini, Perplexity, Cursor, GitHub Copilot, Windsurf, v0 by Vercel, NotebookLM, Elicit, Consensus, Semantic Scholar, Runway, Kling AI, Ideogram, Recraft, ElevenLabs, Suno, n8n, Zapier, Make, Gumloop, etc.)
- **Pricing Breakdown:** 3 Free · 52 Freemium · 6 Paid
- **12 Categories:** AI Chatbots, AI Writing, AI Image Generation, AI Video Generation, AI Coding, AI Productivity, AI Research, AI Design, AI Audio & Music, AI Education, AI Marketing, AI Automation.
- **Architecture:** 100% static client-side React + Vite + Tailwind CSS v4 + Lucide React + LocalStorage. No backend, no login, no database. Deployed on **Cloudflare Pages** via Git.
