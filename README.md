# Kutitap Collective — Website

> *Sa Kutitap, ikaw ang bida.* Talent development for live streamers and creators.

A complete front-end redesign of [kutitap.org](https://kutitap.org), built with **React 19, Vite 6, Tailwind CSS 4, React Router 7 and Lucide icons**.

---

## 1. Quick start

**Requirements:** [Node.js 18.18+](https://nodejs.org) (20 or 22 LTS recommended) and npm.

```bash
npm install        # install dependencies
npm run dev        # start the dev server → http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve the production build → http://localhost:4173
```

In VS Code: open the folder, accept the recommended extensions (Tailwind CSS IntelliSense, Prettier, ESLint), then run `npm run dev` in the integrated terminal.

> **Windows note:** `package.json` overrides Rollup with `@rollup/wasm-node`. On PCs with **Windows Smart App Control**, the normal Rollup native binary is blocked (`An Application Control policy has blocked this file`), which breaks `npm run build`. The WebAssembly build gives identical output on every OS. You can remove the `overrides` block if your machines don't have this restriction.

---

## 2. Project structure

```
kutitap/
├─ index.html                 # HTML shell, SEO + Open Graph meta, JSON-LD, fonts
├─ vite.config.js             # Vite + React + Tailwind plugins
├─ vercel.json                # SPA rewrites for Vercel
├─ .env.example               # Form endpoint variables (backend hook-up)
├─ public/
│  ├─ favicon.svg             # Twinkle-star favicon
│  ├─ _redirects              # SPA rewrites for Netlify
│  ├─ robots.txt
│  └─ sitemap.xml
└─ src/
   ├─ main.jsx                # App entry (BrowserRouter)
   ├─ App.jsx                 # Routes (inner pages lazy-loaded)
   ├─ index.css               # Design tokens (@theme), base styles, animations
   ├─ data/                   # ← ALL CONTENT LIVES HERE
   │  ├─ site.js              # Org info, contact, socials, registrations, nav
   │  ├─ services.js          # Six services
   │  ├─ programmes.js        # Six programmes
   │  └─ updates.js           # Events + announcements
   ├─ hooks/
   │  ├─ usePageMeta.js       # Per-page <title>, description, OG tags
   │  └─ useInView.js         # IntersectionObserver for scroll reveals
   ├─ lib/
   │  ├─ forms.js             # Form submission service (backend hook)
   │  └─ validation.js        # Newsletter + contact validation rules
   ├─ components/
   │  ├─ layout/              # Header (with mobile menu), Footer, Layout, ScrollManager
   │  ├─ ui/                  # Button, Logo, Twinkle, Eyebrow, Reveal, Marquee,
   │  │                       # Starfield, PageHero, Placeholder, PendingNote
   │  ├─ sections/            # ServicesIndex, ProgrammesExplorer, EventsList,
   │  │                       # UpdateItem, NewsletterSignup, CtaBand, RegistrationStrip
   │  └─ forms/               # ContactForm, Field
   └─ pages/                  # Home, About, Services, Programmes, ProgrammeDetail,
                              # Updates, Contact, Privacy, NotFound
```

### Routes

| Path | Page |
|---|---|
| `/` | Home |
| `/about` | About us |
| `/services` | Services (anchor per service, e.g. `/services#creator-training`) |
| `/programmes` | All programmes |
| `/programmes/:slug` | Programme detail (6 pages) |
| `/updates` | Events & updates |
| `/contact` | Contact & partnerships (`?topic=partnership` pre-selects the topic) |
| `/privacy` | Privacy notice (placeholder) |

---

## 3. Updating content

Copy is kept out of the components. Edit `src/data/*.js`:

- **Add social media:** `site.socials = [{ label: 'Facebook', href: 'https://…' }]`. These appear in the footer and on Contact automatically.
- **Add an event:** add an object to `events` in `updates.js` (format documented in the file). Past dates are hidden automatically, and the "Abangan!" empty state disappears.
- **Programme descriptions:** fill in `description` / `focus` in `programmes.js`. The "Content to be supplied" notes disappear once a description exists.
- **Images:** replace a `<Placeholder … />` with `<img src="/images/…" alt="…" loading="lazy" className="h-full w-full object-cover" />` and put the file in `public/images/`.
- **Logo:** if an official logo file exists, swap it into `src/components/ui/Logo.jsx`.

### Content placeholders (clearly labelled on the site)

The current website doesn't publish the items below, so they are **not invented**. Each shows a dashed "Content to be supplied" note or an "Image placeholder" panel:

- Vision statement and values
- Verified impact figures and stories
- Team names, roles, photos and bios
- Descriptions for Alliance de GTK, Homing Heroes Mission, Elite Media Mentors Guild and Mother Tony Initiative
- Formats, schedules, eligibility and fees for each service
- Social media links, phone and address
- Dated events
- Privacy notice text (carry over from the current kutitap.org/privacy)
- All photography, plus an Open Graph share image (`/og-image.jpg`, 1200×630)

---

## 4. Features that need a backend

| Feature | Current state | What's needed |
|---|---|---|
| **Newsletter sign-up** | Validates and shows success, labelled **demo mode** | A mailing-list service (Mailchimp, Brevo, ConvertKit…) behind an endpoint. Set `VITE_NEWSLETTER_ENDPOINT` |
| **Contact / partnership form** | Validates and shows success, labelled **demo mode** | An endpoint that emails hello@kutitap.org and/or stores enquiries (Formspree, Netlify Forms/Functions, a serverless function). Set `VITE_CONTACT_ENDPOINT` |
| **Spam protection** | Honeypot field only | Add server-side checks, rate limiting or Turnstile/reCAPTCHA |
| **Events & announcements** | Static data in `updates.js` | A headless CMS (Sanity, Contentful, Decap, Strapi) so staff can post without code |
| **Programme / service / team content** | Static data files | Same CMS |
| **Creator applications** | Routed to the contact form | A dedicated application form with file uploads (portfolio, consent for minors) and storage |
| **Event registration** | Not built | Ticketing or RSVP (Eventbrite link-out, or a custom form plus database) |
| **Analytics** | None | A privacy-friendly analytics tool (Plausible, GA4 with consent banner) |

Both forms POST JSON (`Content-Type: application/json`), so any endpoint that accepts JSON works. See `src/lib/forms.js`.

---

## 5. Deployment & GitHub

```bash
git init && git add . && git commit -m "Kutitap Collective website"
git branch -M main
git remote add origin https://github.com/<org>/<repo>.git
git push -u origin main
```

- **Netlify:** build command `npm run build`, publish directory `dist`. `public/_redirects` handles client-side routes.
- **Vercel:** framework preset *Vite*. `vercel.json` handles client-side routes.
- **Cloudflare Pages / others:** same build settings. Configure an SPA fallback to `index.html`.

Add the `VITE_*` environment variables in the host's dashboard once endpoints exist.

**SEO next step:** each page sets its own title, description and Open Graph tags at runtime, and `sitemap.xml`, `robots.txt` and JSON-LD are in place. For best results with social-media link previews, add pre-rendering later (for example `vite-plugin-prerender` or a move to a static-generation framework).

---

## 6. Design system at a glance

| Token | Value | Use |
|---|---|---|
| `ink` | `#16182B` | Primary dark, "night sky" surfaces, text (from the existing brand) |
| `sun` | `#F6C94C` | Primary accent, CTAs, highlights |
| `gold` | `#E0A82E` | Brand gold (from the existing site), star motif |
| `gold-deep` | `#85600F` | Small accent text on light backgrounds (WCAG AA) |
| `cream` / `paper` / `stone` | `#FBF6EA` / `#FFFDF8` / `#EFE8D8` | Warm neutrals |
| `muted` | `#585B70` | Body copy on light (AA) |

Fonts: **Fraunces** (display serif, editorial) and **Plus Jakarta Sans** (UI/body, carried over from the current site). Motion respects `prefers-reduced-motion`.
