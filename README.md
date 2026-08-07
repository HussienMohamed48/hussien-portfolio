# Hussien Mohamed Said — Portfolio

A premium, animated personal portfolio built with React, Vite, Tailwind CSS, and Framer Motion.

## Stack

- React 19 + Vite
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- Framer Motion — page and scroll animations (respects `prefers-reduced-motion`)
- Lucide React — icons

## Getting started

```bash
npm install
npm run dev       # start local dev server (http://localhost:5173)
npm run build      # production build → dist/
npm run preview    # preview the production build locally
```

## Project structure

```
src/
  animations/     shared Framer Motion variants
  components/
    layout/       Navbar, Footer
    sections/     Hero, About, Skills, Projects, Experience,
                   Certifications, Goals, Contact
    ui/           reusable primitives (Button, Card, Reveal,
                   ThemeToggle, CustomCursor, GeometricIllustration, ...)
  constants/       site-wide copy (name, nav links, contact info)
  data/            structured content (skills, projects, experience, certs)
  hooks/           useTheme, useScrollProgress, useActiveSection, useMediaQuery
public/
  favicon.svg, og-image.png, robots.txt, sitemap.xml
scripts/
  generate-og-image.py   regenerates public/og-image.png if you ever
                          want to tweak the branding graphic (requires
                          Python + Pillow; not needed to build the site)
```

## ⚠️ Before you deploy — action items

1. **Add your real CV.** Place the PDF at:
   ```
   public/Hussien-Mohammed-CV.pdf
   ```
   The "Download CV" button already points to `/Hussien-Mohammed-CV.pdf` —
   it will 404 until this file exists. This file was **not** included
   automatically; the CV you uploaded to this conversation came through as
   an empty file, so no content could be extracted from it.

2. **Verify the phone link.** The "Download CV"/contact phone button links
   to `tel:+201201603504` (Egypt country code `+20` prepended to the number
   you gave). Double-check this is correct for you — update
   `phoneHref` in `src/constants/info.js` if not.

3. **Update the sitemap/robots domain.** `public/sitemap.xml` and
   `public/robots.txt` contain a placeholder domain
   (`REPLACE_WITH_YOUR_DOMAIN`) since your final deployed URL isn't known
   yet. Update both once you have your Vercel URL (or custom domain).

4. **Project links.** All three projects currently render with no
   "Code"/"Live Demo" buttons because no real GitHub repo or live URL was
   provided. Add them in `src/data/projects.js` (`github` / `liveDemo`
   fields) whenever they exist — the buttons appear automatically and stay
   hidden otherwise.

## What's already done

- All personal info (name, title, email, phone, GitHub, LinkedIn, MSA
  University) reflects what you provided — nothing was invented.
- SEO: title, meta description, keywords, Open Graph, and Twitter Card tags
  all use your real name/title. A branded `og-image.png` (1200×630) was
  generated to match the site's visual identity.
- Dark mode is the default, persists via `localStorage`, and respects the
  visitor's OS preference on first visit; the toggle has accessible
  `aria-label`/`aria-pressed` states.
- The custom cursor only activates on desktop pointers (`pointer: fine`)
  and is disabled for touch devices and for `prefers-reduced-motion`.
- All infinite/looping animations (hero illustration, loading screen) are
  disabled when the visitor has `prefers-reduced-motion` enabled.
- No horizontal scroll at any breakpoint (320px and up); mobile menu closes
  automatically after a link is tapped.
- No fake contact form — the Contact section links directly via `mailto:`,
  `tel:`, GitHub, and LinkedIn. Nothing claims to send email through a
  backend that doesn't exist.

## Deploying

### Push to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/HussienMohamed48/<your-repo-name>.git
git push -u origin main
```

### Deploy to Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import the GitHub
   repository you just pushed.
2. Vercel auto-detects Vite — framework preset **Vite**, build command
   `npm run build`, output directory `dist`. No changes needed.
3. No environment variables are required for this project.
4. Deploy. Once live, come back and update the domain in
   `public/sitemap.xml` / `public/robots.txt`, and redeploy.
