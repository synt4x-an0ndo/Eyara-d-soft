# EYARA D-SOFT — Corporate Website

**Design direction:** bright editorial studio — warm paper surfaces, deep green typography,
fresh lime accents, generous spacing, and motion that respects reduced-motion preferences.
Friendly business-focused copy; authentic project assets; no fabricated stats, testimonials, or contacts.

Premium single-page corporate website for **EYARA D-SOFT** — *Digital Transformation & Software Development*
("Transforming Businesses Through Technology").
Semantic HTML5 + modern CSS3 (custom properties, Grid/Flexbox) + vanilla JS. **Zero runtime dependencies, zero backend.**

## Structure

```
├── index.html            # Page markup (all sections)
├── css/style.css         # Design system + all styles
├── js/main.js            # Interactions (menu, sticky nav, reveals, preview motion, form validation)
├── assets/
│   ├── logo.webp         # 512 emblem · logo-192.webp (nav/footer/og) · logo.png master
│   ├── og-image.jpg      # Social share image (1200×630, forest + official logo)
│   ├── fonts/            # Self-hosted variable fonts: Manrope (body) + Plus Jakarta Sans ExtraBold (display)
│   ├── partner/          # The Raw Bros logo (collaboration section)
│   ├── projects/         # Zuberee & Tazzy BD visuals (real site assets)
│   ├── team/             # Leadership portraits (founder EYARA D-SOFT · owner The Raw Bros)
│   └── icons/            # PWA/manifest icons (any + maskable) cut from the logo emblem
├── favicon.ico / favicon-16x16.png / favicon-32x32.png · site.webmanifest
│    (theme/background #F5F4EE — matches the warm paper canvas; install icons carry the circular emblem)
```

## Preview locally

```bash
python3 -m http.server 8080   # → http://localhost:8080
```

## Site map & section order

`#home` (hero) → `#services` → `#projects` ("Selected Projects") → `#about` → `#collaboration` ("Strategic Collaboration — The Raw Bros") → `#why` (Why EYARA D-SOFT) → `#contact` → footer.
Nav: **Home · Services · Our Work · About Us · Collaboration · Contact** + CTA **Discuss Your Project**.
Anchor ids double as scroll targets (`scroll-padding-top` accounts for the sticky nav).
The capabilities ticker moves automatically. Project screenshots scroll vertically inside fixed browser frames, pause when offscreen or hovered, and can be paused site-wide; reduced-motion preferences disable autoplay.

## How to update the site (the practical way)

The site is fully static — edit the code directly and push. There is **no CMS to keep in sync**. Everything client-facing lives in exactly two files:

| What you want to change | Where (file → search for) |
|---|---|
| Hero headline / lead / CTAs | `index.html` → `class="hero-title"`, `.hero-lead`, `.hero-ctas` |
| Official email / phone / address | `index.html` → contact panel `.office-list` and footer `.footer-contact` (email, phone, Capital Market address) |
| Social media links | `index.html` → `office-social-btn` (contact panel) **and** `.social-btn` (footer) — remove `aria-disabled="true"`, `title="…coming soon"` and add the real URL/`href` in both places |
| Services (eight) | `index.html` → `<article class="feature-card">` blocks (copy lives here) |
| Projects | `index.html` → `<article class="project-card">` (name, copy, stack chips, link) |
| Collaboration section (The Raw Bros) | `index.html` → `#collaboration` — keep TRB framed as Technology & Development Partner |
| Why-choose points | `index.html` → `.why-item` blocks |
| Footer columns | `index.html` → `.footer-grid` (Explore / Services / Featured Work / Collaboration Partner / Follow) |
| Brand colors | `css/style.css` → `:root` custom properties (`--bg`, `--emerald`, `--gold`, …) |
| Fonts | `assets/fonts/` — **Archivo** (display, SIL OFL, self-hosted variable TTF: wdth + wght axes) + **Manrope** (body, self-hosted variable woff2) + **IBM Plex Mono** (annotations, 400/500/600 woff2) + `@font-face` at the top of `css/style.css` |
| Meta/OG/social tags | `index.html` → `<head>` (title, description, Open Graph) |

**Deploy:** push to `main` → serve with any static host (all free):
- **GitHub Pages** — Settings ▸ Pages ▸ branch `main` / root. Done.
- **Netlify / Vercel** — import the repo, framework preset "None", publish directory `/`.
- **cPanel/FTP** — upload the folder as-is to `public_html`.

**Working with the AI assistant:** say "pull" to sync, then ask for the change, then say "push". It will never push without being asked.

## Strategic Collaboration (The Raw Bros)

The `#collaboration` section features **The Raw Bros (TRB)** — *Technology & Development Partner*
(therawbros.tech) — credited as a collaboration partner, **not** a client, subsidiary, or the same company.
Both logos appear in a balanced lockup with a divider; branding stays separate.
Remove the section (and the footer "Collaboration Partner" block + `.collab-*` CSS) if the collaboration ends.
Facts sourced from their live site; the Zuberee (zuberee.com) and Tazzy BD (tazzybd.com) builds are
the two public project references shown under "Selected Projects".

## Contact form

Wired to **FormSubmit** (formsubmit.co), a free static-site form relay — no server. `#contactForm` POSTs to `https://formsubmit.co/eyaradsoft2026@gmail.com` with a captcha human check (`_captcha` default), a honeypot (`_honey`), `_template=table`, and `_next` back to `/?sent=1#contact`; `js/main.js` reveals a success notice there and strips the param. The sender address travels as `_replyto`.

**One-time activation:** the first ever submission triggers a confirmation email to that inbox — click the activation link inside it, after which all submissions deliver normally. Until then, no email arrives.

## SEO

`<head>` carries title, meta description, Open Graph/Twitter tags, manifest, and theme-color.
Swap the relative `og:image` for an absolute URL once the production domain exists.
The contact section shows a self-contained, stylised inline-SVG map card for the office (Capital Market, 1st Floor, Shop No. 03, Mirpur-1, Dhaka-1216) — no external requests, so it renders anywhere including sandboxed previews. The whole card links to a Google Maps search for the address; swap in a Place embed or Google Business Profile pin once one is registered.

## QC checklist before shipping

All nav/anchor links resolve · mobile hamburger works · CTA buttons scroll correctly ·
external links (zuberee.com, tazzybd.com, therawbros.tech) open in new tabs ·
no console errors · no horizontal overflow at 360/390/430/768/1024/1440/1920 ·
official email/phone present and correct in contact panel + footer ·
`prefers-reduced-motion` respected · logos unmodified.
