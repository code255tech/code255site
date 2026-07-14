# Code255 — Build Handoff

**New session: read this file first, plus the auto-loaded memory (`MEMORY.md`).**
Then run the app and continue from "Pending work" below.

Code255.tech = the purchased **Mortar** ThemeForest theme (egenslab, "digital-agency" /
home3 design) converted to **Next.js 15 App Router + TypeScript**, statically generated.

---

## Run / build / verify (commands)

```bash
cd /Users/allyabdallah/code255.tech
npm run dev            # dev server (usually http://localhost:3000)
```
- **Never** run `npm run build` while `npm run dev` is running — it corrupts the dev
  server's `.next` chunks ("Cannot find module './NNN.js'"). To build cleanly:
  ```bash
  pkill -f "next dev"; sleep 2; rm -rf .next; npm run build
  ```
- **Clean-code gate** (must stay empty): `npx tsc --noEmit --noUnusedLocals --noUnusedParameters`
- Screenshots of **scrolled** content come back blank (GSAP/magic-cursor keep the
  compositor busy). Only top-of-page captures render; for lower sections, use a tall
  viewport from the top, or hide the sections above the target, or measure via
  `javascript_tool` (getBoundingClientRect) instead of screenshotting.

## The core design rule (what the client wants)

> Match the Mortar inspiration **layout/UI exactly**, but with **Code255's content and
> the Code255 purple palette** (no green/blue/yellow). Inspiration lives locally in
> `theme-source/*.html` (same file the assets in `public/assets` came from). You can also
> view a page live at `https://demo.egenslab.com/html/mortar/preview/<page>.html`.

## Key conventions & gotchas

- **Palette**: brand is purple. `globals.css` overrides the theme's colour vars (incl. its
  green `--primary-color4`) on `body.digital-agency`/`:root`. Tokens: `--c255-purple
  #6c2bd9`, `--c255-violet #9d4edd`, `--c255-lilac #b07bf5`, `--c255-ink #17082e`. When a
  theme section has **baked-in** blue/green (process cards, single-service cards, the
  hero "Through" highlighter #8ADF99), override the specific rule to a purple tint. Never
  reintroduce green.
- **Data-driven**: all content lives in `lib/site.ts` (`services`, `projects`,
  `industries`, `products`, `testimonials`, `articles`, `nav`, `founder`, `site`). Pages
  map over it; enrich the data, not the markup.
- **Detail-page recipe** (already applied to services + projects — repeat for products/
  industries): open `theme-source/<x>-details.html`, copy the content section's markup,
  convert to JSX (className, self-close, `fill-rule`→`fillRule`, etc.), keep the **theme
  class names** so the theme CSS + Swiper JS style it for free, swap in our data, then
  recolour any baked pastel accents to purple. Inner-page images live in
  `public/assets/img/innerpages/`; client project images in
  `public/assets/img/code255/projects/`.
- **Header**: 5 top-level items — Home / Solutions (mega-menu: services+industries) /
  Company (dropdown incl. Products flyout) / Our Work (link → /portfolio) / Resources
  (mega-menu). A transparent `::after` hover-bridge under each `.menu-item-has-children >
  a` fixes the dropdown dead-zone — don't remove it.
- **Nav uses plain `<a>`** (full page loads) so the theme's one-time init JS re-runs per
  page. Header is the only client component that matters; keep it lean/secure (internal
  links only, no `dangerouslySetInnerHTML`).
- **Perf cleanup (done):** `Scripts.tsx` loads only the 10 vendor JS actually used
  (jquery, bootstrap, popper, swiper, wow, gsap+ScrollTrigger/ScrollSmoother/DrawSVG,
  custom.js). Removed as unused: slick, jquery-ui, fancybox, counterup, waypoints,
  jquery.marquee, nice-select, chart(+custom), confetti, throwable — files deleted, and
  their CSS pulled from `layout.tsx` (now 6 stylesheets). `custom.js`'s fancybox/counterUp
  inits are `if ($.fn.x)`-guarded so missing plugins can't crash it. `/careers` route
  deleted (was unlinked). ~286 unused theme-demo images pruned (img/ 49MB→28MB); brand
  assets (`img/code255/`) and every CSS-referenced bg kept. Verify after any asset change:
  every `/assets/img/...` in the rendered HTML must exist on disk (all routes checked green).

## Done (matches inspiration, brand palette, ~44 static pages)

- Home (hero with scroll-expand media, marquee, about, featured projects, services,
  process, testimonial, why-us, products, insights, scroll-text), Header, Footer,
  RightSidebar.
- **Services index** `/services` — rebuilt to match `service.html` (breadcrumb + the
  `service-page-banner-section` with two purple counter cards + intro). The service listing
  is the **it-consulting (`home5-service-section`) "We Provide Smart Solution"** design —
  sticky-stacking cards — re-titled **"A Multidisciplinary Approach."** and recoloured to
  purple. CSS scoped via an extra `.c255-solutions` class on the section: nth-child(4n+k)
  cycles 4 purple tints + the bg1–4 blob image masks so all 11 services work; card text is
  forced dark ink + purple checks with `!important` so the light cards stay readable in dark
  mode. Card imagery = theme `home5/service-img1–4.jpg` placeholders (swap later).
- **Service detail** `/services/[slug]` (11) — rebuilt to match `service-details.html`.
- **Project detail** `/projects/[slug]` (7) — rebuilt to match `portfolio-details.html`,
  using real client assets in the slider/closing image.
- Index pages: /services, /projects, /industries.
- **Insights** `/insights` — matched to `news-insight-grid3.html` (`blog-card2 three` list with
  Read-More buttons). **`/insights/[slug]`** article pages match `news-insight-details.html`
  (post-thumb, block-based body: h2/p/quote/list/imgGrid, tags/share, live-link CTA, prev/next).
  Two **real SEO articles** (SoulMeats×SKANI, Havana Properties×255 Virtual Tours) with full
  `generateMetadata` (title/description/keywords/OG/Twitter/canonical) + **JSON-LD BlogPosting**.
  `Article` in site.ts now carries `slug/isoDate/author/excerpt/keywords/liveUrl/body[]`; homepage
  blog slider links to real articles. Hero images are theme stock placeholders (swap; one is
  green-ish — replace with food/property shots).
- **Products** `/products` — premium showcase: two alternating feature blocks with
  hand-built **device mockups** (`.c255-phone` = a SKANI business profile, `.c255-tour` = a
  360° tour viewer with hotspots/social/thumbnails — all in globals, purple palette),
  "How It Works" steps, use-case grid, a deep-purple **#1F0A2A "One Ecosystem"** band
  (`.c255-eco`), CTA + scroll-text. Each product links to its **real live demo** via
  `product.liveUrl` (`skani.space/soulmeats`, the Havana 360 tour). Mockups are illustrative
  (swap for real screenshots later); tour scene reuses a theme interior photo.
- **Contact** `/contact` — matched to `contact.html`: 3 location cards (`single-contact`
  green/blue/grey → **3 purple shades** in globals) = **Dar es Salaam / Arusha / Zanzibar**
  (made-up TZ addresses; real `site.phone`/`site.email`); "Collaborate with Us!" form
  (`ContactForm.tsx`, restyled to theme with service **checkbox grid**, still `mailto:`);
  full-width **Dar es Salaam** Google-maps iframe; purple scroll-text. Placeholder addresses
  to confirm.
- **Team** `/team` — matched to `team.html` (purple): banner image + 4 purple counter cards
  (honest numbers from `services`/`industries`/`projects` counts, yellow/green→lilac in
  globals); "Team Philosophy" block ("Join Our Team"→**/contact**); "What Drives Us" Bootstrap
  accordion; "Our Team" (theme's "Our Leadership", renamed) = 4 `team-card two` cards = founder
  (Ally Abdallah) + 3 discipline cards (Instagram/WhatsApp = real `site` links). The theme's
  **Development** and **Master of Design** grids are intentionally omitted; team photos are
  `home4/team-img*` placeholders. Then the **"Candid Frame"** gallery (`team-page-gallery-section`,
  bg → deep purple **#1F0A2A** per client, tan triangle→lilac), a **"Join Our Team!"** CTA
  (`team-join-section`, button→/contact), and the purple **scroll-text**. **Careers removed** from
  the header Company dropdown (route `/careers` still exists but is unlinked).
- **About** `/about` — full composite page (purple), sections top→bottom: (1) `about.html`
  **banner** (`about-page-banner-section` Swiper image slider + intro); (2) **Core Values** =
  home1 "Challenge We Tackle" (`home1-feature-section` dark banner + 6 `feature-card`s, purple
  icon badges; overlap neutralised + equal-height fix in globals so 6 cards sit in a clean 3×2
  grid); (3) **Vision & Mission** = it-consulting `home5-feature-section` (promo "View Our
  Projects"→/portfolio + counter; `feature-card3 five`=Vision, `six`=Mission); (4) **Philosophy**
  = home1 "Solution in Four Step" (`home1-process-slider`, 4 steps Simplify→Grow; cream→**lilac**);
  (5) `about.html` **feature** section reworked as **"What Sets Us Apart"** (`about-page-feature-
  section`, 3 cards; tan shape→lilac); (6) `about.html` **team** (`about-page-team-section` Swiper)
  as **"One Multidisciplinary Team"** — 6 discipline cards (no fabricated names), Instagram/WhatsApp
  = real `site` links; (7) `about.html` **gallery** "Collective of Creative Thinkers"
  (`about-page-gallery-section`; tan vector shapes→lilac, green-dot title gif hidden); (8)
  `about.html` **testimonials** "They Love Us" (`home1-testimonial-slider`) using real
  `testimonials` + floating avatars (Clutch/Google rating badges dropped); the slider's
  `effect:'fade'` was removed in `custom.js` (only used here) → clean slide, since our
  variable-length quotes cross-faded messily. Page closes with the purple **"Contact"
  scroll-text** bar (`home3-scroll-text-area`) before the footer, matching about.html.
  Achievement/counter/award sections intentionally omitted. **Placeholder imagery** (flag to swap): banner slider
  photos, team photos (`home4/team-img*`), gallery office photos, testimonial avatars — all theme
  stock. All light cards verified readable in dark mode.
- **Portfolio** `/portfolio` — matched to `portfolio-creative.html` (alternating
  `col-lg-6`/`col-lg-5` `portfolio-card two magnetic-item` cards, hover "View Details" +
  magnetic cursor). Uses real client project images; CarTech (no image) → branded tile.
- **FAQ** `/faq` — matched to `faq.html`: the `industries-page-banner two` "Don't Hesitate
  Enquiry." banner (green → **lilac** override in globals, dark mode kept neutral) + the
  `faq-wrap two` Bootstrap `accordion-flush`. Accent colours already map to purple via the
  global `--primary-color3` override.
- **Product detail** `/products/[slug]` (2) — rebuilt to match `product-details.html`
  (gallery pills, Details/Reviews tabs, Explore-More slider). E-commerce bits adapted
  honestly for B2B digital products (see note below).
- **Industry detail** `/industries/[slug]` (9) — rebuilt to match `industry-details.html`
  (post-thumb, intro + solutions `listing`, founder blockquote, 3-image grid, "Our Goal,
  Your Growth", tag/share row, prev/next pagination). Solutions mega-menu banner has a
  **"View All Industries"** button (`/industries`) beside "Let's Talk".

## Pending work (priority order)

1. **Other inner pages** the client may want matched: about (`about.html`), team, careers,
   insights/blog (`news-insight-grid.html` / `news-insight-details.html`), contact
   (`contact.html`) — currently custom, not theme-matched.
2. **Contact form backend** — `ContactForm.tsx` only composes a `mailto:`; wire to a form
   service/API route to capture submissions.

## Placeholders to confirm with the client (all in `lib/site.ts`)

- `founder.name` = **"Ally Abdallah"** (inferred) — confirm/change.
- `testimonials` + each project's `testimonial` = realistic **sample** quotes.
- `articles` = two real SEO case-study posts (SoulMeats, Havana); hero images are theme stock placeholders.
- Secondary detail-page images (image grids, some slider slides) reuse the theme's generic
  inner-page photos as placeholders — swap for real Code255 imagery when available.
- **Product detail pages** (`app/products/[slug]/page.tsx`): the theme page is e-commerce
  (price / Add-to-Cart / Buy-Now / SKU / reviews / related products). SKANI & 255 Virtual
  Tours are B2B digital products, so those bits were adapted rather than faked: the
  `price-tag` slot shows the product **tagline** (no price); the cart/buy buttons become
  **CTAs to /contact** (`cta` + `secondaryCta`, quantity spinner dropped); "additional info"
  shows real **Category + Tags**; "Customer Reviews" render real **testimonials** (no fake
  dates/reply threads); "Related Product" → **"Explore More"** = the other product + real
  client projects. Product **gallery images are theme stock placeholders** (no real SKANI /
  Virtual-Tour screenshots yet — swap when available). New `Product` fields in site.ts:
  `category`, `tags`, `gallery`, `detailParagraphs`, `secondaryCta`.
