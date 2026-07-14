# Code255 — code255.tech

The Code255 website, built with **Next.js (App Router)** by converting the purchased
**Mortar** HTML theme (egenslab) to React and populating it with Code255's own content
from the company profile.

## Stack

- Next.js 15 (App Router, TypeScript), statically prerendered
- The Mortar theme's original CSS/JS is reused as-is from `public/assets` (Bootstrap,
  Swiper, Slick, GSAP, WOW.js, jQuery, Fancybox, niceSelect) so the visual design and
  animations are preserved.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Structure

```
app/
  layout.tsx            Root shell: theme CSS <link>s, no-flash dark script,
                        magic cursor, dark/light switch, Header, Footer, Scripts
  page.tsx              Home (digital-agency / "home3" design, Code255 content)
  about/  services/  industries/  products/  projects/  contact/
  components/
    Header.tsx          Simplified 7-item nav + text logo
    Footer.tsx          Contact + link columns
    Scripts.tsx         Loads the theme's vendor JS in dependency order
    ContactForm.tsx     Client form (currently composes a mailto: — see below)
    Breadcrumb.tsx  ui.tsx
  globals.css           Code255 overrides (text logo, feature/product cards, etc.)
lib/site.ts             Central content: name, contact, nav
public/assets/          The Mortar theme assets (css, js, img, fonts)
theme-source/           The original purchased theme HTML (kept for reference)
```

## Brand assets & projects

- **Logo** — the real Code255 SVG logos live in `public/assets/img/code255/`
  (`logo-purple.svg` for light backgrounds, `logo-light.svg` for dark, `icon.svg`
  favicon). Used by `Header.tsx` / `Footer.tsx`.
- **Projects** — the 7 real client projects (First Pace, Milamark, EduBridge, Elite
  Auto, CarTech, Lang Towing, ASMA) are defined in `lib/site.ts` (`projects`) with live
  URLs and images in `public/assets/img/code255/projects/`. The home page features the
  first four; `/projects` shows all seven. CarTech has no image yet and renders a branded
  gradient tile — drop a `cartech.jpg` into the projects folder and set its `image` in
  `lib/site.ts` to swap it in.
- Original client source images (laptop mockups, composites, business card) are in the
  `Code255 Assets/` folder; the web-optimized versions are what the site serves.

## Things to customize

- **Contact form** — `ContactForm.tsx` opens the visitor's email client via `mailto:`.
  To capture submissions, wire it to an API route or a form service
  (e.g. Formspree, Resend, or a Next.js route handler).
- **Site details** — edit `lib/site.ts` (email, phone/WhatsApp, Instagram, location).
- **Service card photos** — the Services section on the home page still reuses the
  theme's stock photos (`public/assets/img/home3/service-img*.jpg`), revealed on hover.

## Notes

- Light/dark is the theme's built-in switch (top-right). The choice persists in
  `localStorage` (`mortar_theme`) and is applied before paint to avoid a flash.
- Navigation uses full-page loads so the theme's one-time init JS re-runs per page.
