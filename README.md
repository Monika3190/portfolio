# Monika Uke — Portfolio

A premium, motion-led developer portfolio built with **React + Vite + Tailwind CSS + Framer Motion + GSAP ScrollTrigger + Lenis**.

---

## 1. Creative direction — "Editorial Orbit"

| | |
|---|---|
| **Mood** | A dark, editorial magazine that happens to be interactive. Quiet surfaces, loud typography, one electric accent. |
| **Palette** | Near-black `#0c0c0c` · off-white `#f2efe9` · electric lime `#d4ff3a` (primary accent). Orange `#ff6a2b` and violet `#9b8cff` appear only as per-project accents. |
| **Type** | *Inter Tight* (heavy, tight-tracked uppercase display), *Instrument Serif* italic for emotional accents ("React.", "shipped."), *JetBrains Mono* for labels/metadata — the "code" voice. |
| **Signature visual** | An orbital "component tree" in the hero — three tilted orbits around a lime core, tilting with the cursor, surrounded by floating tech labels at different parallax depths. |
| **Texture** | Subtle film grain + faint engineering grid. No heavy gradients, no generic glass cards. |

## 2. Structure

`/` (single long page) and `/work/:slug` (case studies). React Router is used because each case study has its own shareable URL.

1. **Hero** — masked text reveal, orbital visual, floating tech labels, magnetic CTAs, animated scroll indicator, scroll-driven type shift.
2. **Marquee** — velocity-reactive ticker.
3. **About** — paragraph that lights up word-by-word on scroll, stats, philosophy, layered parallax composition.
4. **Expertise** — giant outlined type accordion (Frontend / State / Tooling / Testing) with staggered skill chips + angled lime marquee.
5. **Selected Work** — pinned **horizontal scroll** on desktop (GSAP), alternating vertical layouts on mobile/tablet or reduced motion. Each project links to a full case study.
6. **How I Work** — sticky, stacking cards that recede as you scroll.
7. **Experience** — timeline with a lime line that draws as you scroll.
8. **Contact** — oversized type, email (mailto + copy), LinkedIn, GitHub, resume download, giant outlined name.

**Case study pages:** overview, role/company/timeline/team, illustrative mockup, contribution, challenges, solution steps, stack, outcome, next-project link. The Document Locking case study includes a **live interactive simulation** of the lock workflow (reducer + fake API).

## 3. Animation strategy

| Tool | Used for |
|---|---|
| **Framer Motion** | Text reveals, section reveals, staggering, page transitions (lime curtain), menu overlay, hover states, scroll-linked transforms (`useScroll`/`useTransform`), magnetic buttons, cursor. |
| **GSAP + ScrollTrigger** | Only the horizontal project showcase (pinning + `containerAnimation` for layered parallax inside panels). This is where GSAP is genuinely better than Framer. |
| **Lenis** | Smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync. |

**Performance & accessibility:** pointer-driven effects use motion values (no React re-renders); clock isolated in a memo'd component; case study + 404 routes are lazy-loaded; vendor code split into chunks; fonts self-hosted. `prefers-reduced-motion` disables Lenis, the horizontal pin, parallax, the cursor follower and CSS animations. Semantic landmarks, skip link, focus-visible styles, `aria-expanded` on accordions/menu, screen-reader text for split-text animations.

## 4. Component architecture

```
src/
  data/            ← ALL editable content (profile, skills, experience, projects)
  hooks/           SmoothScroll (Lenis provider), useMediaQuery helpers
  components/      Nav, Cursor, Magnetic, Reveal/RevealText, Marquee, PageTransition,
                   SectionHeading, LockDemo, Ph (placeholder marker), Icons, Clock
  mockups/         Code-built UI mockups (scale-to-fit wrapper in index.jsx)
  sections/        Hero, About, Expertise, Work, Process, Experience, Contact
  pages/           Home, CaseStudy, NotFound
```

---

## Before you publish — fill the placeholders

Open `src/data/projects.js` and `src/data/profile.js`. Any text that starts with `[` is a placeholder and is shown on the site with a **dashed lime outline** so you can't miss it:

- Projects 2 & 3 intentionally show no company name (Project 2 is marked as a proof of concept). Add `year`, `team` or `outcome` in `projects.js` if you want them shown — empty fields are hidden.
- `profile.github` — add your GitHub URL (the GitHub link stays hidden while it's empty).
- Review all case-study text so every sentence is something you can explain in an interview.
- `index.html` — replace `YOUR-DOMAIN` in the canonical/OG URLs after deploying.
- `public/Monika_Uke_Resume.pdf` — this is your current resume. **It includes your phone numbers and email and will be publicly downloadable.** Replace it with a version without phone numbers if you prefer.

## Run locally

Requires Node.js 18+ (20+ recommended).

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve the production build at http://localhost:4173
```

## Put it on GitHub

1. Create an empty repository on github.com (e.g. `portfolio`) — no README.
2. In this folder:

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/portfolio.git
git push -u origin main
```

## Deploy free — Vercel (recommended)

1. Sign in at vercel.com with GitHub (Hobby plan is free).
2. **Add New → Project → Import** your repository.
3. Framework preset: **Vite** (auto-detected). Build command `npm run build`, output `dist`.
4. Click **Deploy**. You get a free URL like `https://portfolio-<name>.vercel.app`.
5. Every push to `main` redeploys automatically.

`vercel.json` already rewrites all routes to `index.html`, so `/work/...` links work on refresh.

## Deploy free — Netlify (alternative)

1. Sign in at netlify.com with GitHub (free Starter plan).
2. **Add new site → Import an existing project →** pick the repo.
3. Build settings are read from `netlify.toml` (`npm run build`, publish `dist`).
4. Deploy → free URL like `https://<name>.netlify.app` (rename under *Site settings*).

## Custom domain (optional — domains cost money, hosting stays free)

- **Vercel:** Project → Settings → Domains → add `yourname.dev` → add the DNS records Vercel shows (an `A` record to `76.76.21.21` for the root, `CNAME` to `cname.vercel-dns.com` for `www`) at your registrar. HTTPS is automatic.
- **Netlify:** Site → Domain management → Add domain → either use Netlify DNS (change nameservers) or add the `A`/`CNAME` records it shows.
- Then update `YOUR-DOMAIN` in `index.html`.

## Environment variables

None are needed. The site is fully static; no API keys or paid services.
