# Samuel Xanda Portfolio — Project Report

Generated: June 20, 2026

---

## 1. Overview

A dark-mode personal portfolio website for **Samuel Xanda (NIYOMUGABO Samuel)** — CEO & Founder of Youth Innovators Hub, UI/UX Designer & Web Developer. The site showcases featured projects, service tiers (for businesses/founders/startups), a project lifecycle process section, and a project inquiry form. It is a single-page React app with scroll-based navigation.

**Deployment target:** Netlify (confirmed via `public/_redirects` SPA rule). No `netlify.toml` found — deployment config is likely set in the Netlify UI panel.

---

## 2. Folder Structure

```
.
├── App.tsx                          # Main app: routing + scroll spy + layout
├── index.tsx                        # React entry point (ReactDOM.createRoot)
├── index.html                       # HTML shell + Tailwind CDN + importmap
├── index.css                        # Tailwind imports
├── constants.ts                     # Projects, service tiers, process steps data
├── types.ts                         # TypeScript interfaces
├── images.d.ts                      # Image type declarations
├── StartProject.tsx                  # Project inquiry form page
├── vite.config.ts                    # Vite config + env var definitions
├── package.json
├── components.json                   # shadcn/ui config
├── metadata.json
├── tsconfig.json
├── README.md
├── lib/
│   └── utils.ts                      # cn() helper (clsx + tailwind-merge)
├── components/
│   ├── Hero.tsx                      # Landing section
│   ├── About.tsx                     # About me + role timeline
│   ├── Projects.tsx                  # Project cards grid
│   ├── ServiceCard.tsx               # Individual service tier card
│   ├── ProcessSection.tsx            # 4-phase project lifecycle
│   ├── Contact.tsx                   # Contact CTA + social links
│   ├── Navbar.tsx                    # Fixed top nav + mobile menu
│   ├── PhoneInput.tsx                # Phone input component (custom)
│   └── ui/                           # shadcn/ui primitives
│       ├── button.tsx
│       ├── input.tsx
│       ├── dialog.tsx
│       ├── popover.tsx
│       ├── command.tsx
│       ├── scroll-area.tsx
│       └── PhoneInput.tsx            # Alt phone input (Radix-based)
├── public/
│   ├── _redirects                    # Netlify SPA redirect: /* → /index.html 200
│   ├── site.webmanifest              # PWA manifest
│   ├── googleb1b0799dde360d71.html   # Google Search Console verification
│   ├── favicon.ico, favicon-16x16.png, favicon-32x32.png
│   ├── apple-touch-icon.png
│   ├── android-chrome-192x192.png, android-chrome-512x512.png
│   ├── Hero.jpeg, bookchef.jpg, enoben.jpg, flamestop.jpg
│   ├── vfr.jpg, vr.jpg, payroll.jpg
│   └── 1756720829328.jfif
```

**Key observations:**
- No `hooks/` or `api/` or `netlify/functions/` directories exist.
- No `utils/` folder — just `lib/utils.ts`.
- Two `PhoneInput.tsx` files exist: `components/PhoneInput.tsx` (used by StartProject) and `components/ui/PhoneInput.tsx` (an alternate Radix-based version not imported anywhere).

---

## 3. Routing

| Route | Component | Description |
|---|---|---|
| `/start-project` | `StartProject` (from `./StartProject`) | Project inquiry form, pre-fills `tier` from query param |
| `/*` (catch-all) | Inline layout in `App.tsx` | Main single-page layout with all sections |

Routing is centralized in `App.tsx` using `react-router-dom` v7 (`<BrowserRouter>`, `<Routes>`, `<Route>`).

The catch-all route renders a single scrollable page with sections: Navbar → Hero → About → Projects → Services → Process → Contact.

---

## 4. Components

### Page-level / Layout

| Component | File | Renders |
|---|---|---|
| `App` | `App.tsx` | Scroll spy, section refs, dark mode setup, all sections |
| `Navbar` | `components/Navbar.tsx` | Fixed top nav with desktop pills + mobile slide-down menu |
| `Hero` | `components/Hero.tsx` | Landing section with name, title, CTA buttons, hero image with mask |
| `About` | `components/About.tsx` | Bio text + 3 role cards (Founder, Designer, Developer) with timeline layout |
| `Projects` | `components/Projects.tsx` | 3-column grid of project cards from `PROJECTS` constant |
| `ServiceCard` | `components/ServiceCard.tsx` | Individual pricing card with deliverables list, price, CTA link |
| `ProcessSection` | `components/ProcessSection.tsx` | 4-column grid showing project lifecycle phases |
| `Contact` | `components/Contact.tsx` | CTA text + social icon links (LinkedIn, GitHub, Instagram, email) + copyright |
| `StartProject` | `StartProject.tsx` | Full project inquiry form (see Section 7) |

### Reusable UI (shadcn/ui wrappers)

| Component | File | Wraps |
|---|---|---|
| `Button` | `components/ui/button.tsx` | `@radix-ui/react-slot` + `class-variance-authority` |
| `Input` | `components/ui/input.tsx` | Native `<input>` with shadcn styling |
| `Dialog` | `components/ui/dialog.tsx` | `@radix-ui/react-dialog` |
| `Popover` | `components/ui/popover.tsx` | `@radix-ui/react-popover` |
| `Command` | `components/ui/command.tsx` | `cmdk` |
| `ScrollArea` | `components/ui/scroll-area.tsx` | `@radix-ui/react-scroll-area` |
| `PhoneInput` | `components/PhoneInput.tsx` | `react-phone-number-input` with country picker (used in StartProject) |

### Animations (framer-motion)

Used in: `Hero.tsx`, `About.tsx`, `Projects.tsx`, `App.tsx` (section enter animations), `Navbar.tsx` (mobile menu).

Pattern: `whileInView` with `viewport: { once: true }` and `variants` for fade+slide-up transitions.

---

## 5. Styling System

### Tailwind Setup

- **Not a standard v4 CSS-first setup.** The project uses Tailwind v4 via the `@tailwindcss/postcss` plugin, but `index.css` uses v3-compatible syntax:
  ```css
  @import "tailwindcss/preflight";
  @tailwind utilities;
  ```
  And `index.html` also loads Tailwind from CDN (`cdn.tailwindcss.com`) with an inline `tailwind.config` block. This means the site has *two* Tailwind instances — the CDN script handles runtime styling, while the PostCSS pipeline handles build-time.

### Design Tokens (from index.html CDN config)

```js
colors: {
  primary: '#1E90FF',        // Dodger Blue
  secondary: '#222222',
  neutral: '#F9F9F9',
  'neutral-dark': '#EEEEEE',
  dark: {
    bg: '#121212',
    card: '#1E1E1E',
    text: '#E0E0E0',
    muted: '#A0A0A0'
  }
}
```

### Fonts
- **Body:** Open Sans (via Google Fonts)
- **Headings:** Montserrat (via Google Fonts)
- Applied via Tailwind config:
  ```js
  fontFamily: { sans: ['Open Sans', 'sans-serif'], heading: ['Montserrat', 'sans-serif'] }
  ```

### Dark Mode
- Enabled via `darkMode: 'class'` — the `<html>` element has `.dark` added on mount in `App.tsx`.
- All components use `dark:` variants for dark-mode colors.

### Custom CSS
- `index.html` has inline `<style>` for `html, body` overflow control and `.panel-scroll` custom scrollbar.
- No CSS variables or `@theme` directive found (expected in Tailwind v4 CSS-first setup).

---

## 6. Content & Data

All page content is **hardcoded directly in JSX or in `constants.ts`**. There are no CMS, Markdown, or JSON data files.

### Data Structures (from `constants.ts`)

**`PROJECTS: Project[]`** — 6 projects with fields:
```ts
interface Project {
  id: string; title: string; description: string;
  imageUrl: string; category: string;
  tags?: string[]; link?: string;
}
```

**`PROCESS_STEPS: ProcessStep[]`** — 4 phases:
```ts
interface ProcessStep { title: string; description: string; }
```

**`SERVICE_CATEGORIES: ServiceCategory[]`** — 3 categories (Businesses, Founders, Startups):
```ts
interface ServiceCategory { id: string; label: string; subLabel?: string; tiers: ServiceTier[]; }
interface ServiceTier {
  id: string; name: string; description: string;
  deliverables: string[]; timeline: string; price: string;
  priceNote?: string; isPopular?: boolean; ctaText: string;
}
```

**`NAV_ITEMS: NavItem[]`** — 4 items (Home, About, Projects, Contact) — **defined but not imported anywhere.**

### Image Sources
- 5 projects use local paths (`/bookchef.jpg`, `/flamestop.jpg`, etc.)
- 1 project uses a Cloudinary URL
- Hero section uses `Hero.jpeg` from public/

---

## 7. Existing Forms & Interactive Elements

### Project Inquiry Form (`StartProject.tsx`)

**File:** `StartProject.tsx`, lines 121–272

- **Fields:** fullName, email, phone (with PhoneInput), company, role (select), projectType (select), goal (select), stage (select), budget (select), timeline (select), notes (textarea)
- **Hidden fields:** `form-name`, `tier`, `bot-field` (honeypot)
- **Submission:** `fetch('/')` POST with `application/x-www-form-urlencoded` to Netlify Forms
  - On success: shows thank-you message for 2 seconds
  - On error: browser `alert()`
- **Validation:** Custom `validate()` function checks required fields, email regex, and phone number formatting (Rwandan numbers: +250 + 9 digits)
- **Phone formatting:** Converts to E.164 before submission
- **Tier tracking:** Pre-selects tier from URL query param (`?tier=biz-1`), sends `tierLabel` as hidden field
- **Netlify hidden form** also exists in `index.html` to register form name with Netlify's bot

### Hero CTA Buttons
- **"View Projects"** — calls `setActiveSection(2)` to scroll to Projects
- **"Contact Me"** — calls `setActiveSection(3)` to scroll to Contact

### Social / External Links (Contact.tsx)
- LinkedIn, GitHub, Instagram — icon links opening in new tabs
- Email — Gmail compose link (`mail.google.com/mail/?view=cm&fs=1&to=samuelxanda752@gmail.com`)
- WhatsApp — `https://wa.me/250791845268` ("Say Hello" button)

### Service Card CTAs
- Each tier card links to `/start-project?tier={tier.id}` — a full-page navigation (not scroll).

---

## 8. Backend / Serverless Functions

**None.** No `netlify/functions/` or `api/` directory exists. The form submission uses Netlify Forms (a managed service, not a function).

---

## 9. Environment Variables

Defined in `vite.config.ts`:

| Variable | Referenced in |
|---|---|
| `process.env.API_KEY` | `vite.config.ts:14` — replaced with `env.GEMINI_API_KEY` at build time |
| `process.env.GEMINI_API_KEY` | `vite.config.ts:15` — read from `.env` file via `loadEnv()` |

Only `GEMINI_API_KEY` needs to be set in a `.env` file at the project root. Neither variable is directly referenced in any application code — they are only defined in the Vite config, presumably for future use.

No `import.meta.env.*` references found.

---

## 10. Build & Deploy Config

### Vite Config (`vite.config.ts`)
- **Plugin:** `@vitejs/plugin-react`
- **Server:** port 3000, host `0.0.0.0`
- **Resolve alias:** `@` → project root
- **Define:** replaces `process.env.API_KEY` and `process.env.GEMINI_API_KEY` at build time from `.env`

### Build commands (from `package.json`)
```json
{
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview"
}
```

### Deployment (Netlify)
- No `netlify.toml` file — config is likely set via Netlify UI:
  - **Build command:** `npm run build`
  - **Publish directory:** `dist/`
  - **Redirects:** `public/_redirects` handles SPA routing (`/* → /index.html 200`)
- Google Search Console verification file present at `/googleb1b0799dde360d71.html`

### PostCSS
Tailwind v4 is wired via PostCSS (has `@tailwindcss/postcss` in devDependencies). No `postcss.config.js` found in the tree — likely at the root level or may have been omitted from the listing.

---

## 11. Notable TODOs or Incomplete Areas

No `TODO`, `FIXME`, or `XXX` comments were found in the codebase. The "TODO" comments in `StartProject.tsx` lines 66 and 190 are actually Rwandan phone number validation comments that happen to contain the string "TODO" coincidentally (they are `// Rwanda: +250XXXXXXXXX (12 digits total)` — these contain no actual TODO marker).

### Other observations

| Issue | Location | Details |
|---|---|---|
| Duplicate PhoneInput | `components/PhoneInput.tsx` and `components/ui/PhoneInput.tsx` | Two implementations of phone input exist. Only `components/PhoneInput.tsx` is imported (by `StartProject.tsx`). The `ui/PhoneInput.tsx` is a custom Radix-based version that appears unused. |
| Unused export | `constants.ts` — `NAV_ITEMS` | Defined but never imported anywhere. The Navbar receives `sections` as a prop array instead. |
| Tailwind dual-loading | `index.html` CDN + PostCSS build | The CDN script enables runtime class resolution, while the PostCSS pipeline also processes Tailwind. This works but is redundant. |
| `components/Here.jpeg` | Root of `components/` dir | Duplicate or renamed version of `public/Hero.jpeg` — may be leftover. |
| No postcss.config.js | — | Required for `@tailwindcss/postcss` plugin but not found in the file tree. |
| OG image URL | `index.html` line 12 | `content="/social-preview.png"` — this file does not exist in `public/`. |
