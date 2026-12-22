# Muhammad Shaban Aftab — Portfolio

A single-page portfolio for **Muhammad Shaban Aftab**, AI Engineer.
Hand-written HTML, CSS and a small amount of vanilla JavaScript — no frameworks, no
build step, no dependencies. Deployable to GitHub Pages, Vercel or Netlify as-is.

**Live URL (GitHub Pages):** https://shaban-aftab.github.io/portfolio/

## Design at a glance

The direction is an editorial engineering document with a dark, photographic hero: a
deep slate opening that carries a full-bleed studio portrait feathered into the
background, then a cool paper page with near-black ink, hairline rules and one
oxblood accent (echoing the tie in the portrait). IBM Plex for type (Serif for
display, Sans for UI, Mono for dates and stack lists). No gradients as decoration, no
pills, no marquees, no typing effects, no fake screenshots.

| Token | Value | Used for |
| --- | --- | --- |
| `--paper` | `#F1F3F2` | Page background and scrolled header |
| `--ink` | `#101413` | Headings, primary buttons, body text |
| `--ink-2` | `#3B423F` | Body copy |
| `--muted` | `#59615D` | Dates, labels, stack lines (AA on paper) |
| `--rule` | `#D3D8D5` | Hairlines |
| `--accent` | `#7B2D2D` | One accent: links on hover, focus ring, small marks |
| `--dark` | `#111923` | Hero, contact and footer |
| `--accent-light` | `#E0B4AD` | Accent on dark sections |

Type: **IBM Plex Serif** (name and headings), **IBM Plex Sans** (body and UI),
**IBM Plex Mono** (dates, labels, tech stacks). All three come from Google Fonts with
`display=swap`, and the stylesheet has full system fallbacks.

Tokens live at the top of `css/styles.css`. Changing the accent everywhere is a
one-line change to `--accent` / `--accent-light` / `--accent-ink`.

## Files

```
portfolio/
├── index.html                  All page content and structure
├── css/styles.css              All styling, responsive rules, motion
├── js/main.js                  Nav, header state, active link, copy email
├── Shaban_Aftab_Resume.pdf     Resume (linked from header, hero and About)
├── certificates/               Certificate PDFs, linked from the Certificates section
│   ├── ibm-rag-and-agentic-ai.pdf
│   ├── foundations-of-coding-full-stack.pdf
│   ├── introduction-to-web-development.pdf
│   └── introduction-to-programming-with-csharp.pdf
├── images/
│   ├── profile-photo.png       Original headshot (source, not loaded by the page)
│   ├── profile-photo-600.webp / -900.webp     Optimised 4:5 hero portrait (blended into the dark hero)
│   ├── profile-photo-600.jpg / -900.jpg       Fallbacks for older browsers
│   ├── og-image.jpg            1200×630 social share card
│   └── apple-touch-icon.png    180×180 home-screen icon
└── scripts/build-images.py     Regenerates the image derivatives from the original
```

## Preview locally

From the `portfolio/` folder:

```bash
python3 -m http.server 8765
# then open http://localhost:8765/
```

Any static server works. Opening `index.html` directly from disk also renders fine.

## How to update content

Everything you normally edit is in `index.html`, and each block is marked with an
HTML comment (`<!-- Hero -->`, `<!-- About -->`, `<!-- Selected work -->`,
`<!-- Skills -->`, `<!-- Certificates -->`, `<!-- Contact -->`). Nothing is
generated or compiled, so save the file and refresh.

### Projects (Selected work)

Each featured project is one `<li class="project">` inside `<ol class="project-list">`:

```html
<li class="project">
  <div class="project-meta"><span>2026</span><span>Full stack · Blazor</span></div>
  <div class="project-main">
    <h3><a href="https://github.com/Shaban-Aftab/InventoryHub" target="_blank" rel="noopener noreferrer">Project name
      <svg class="icon" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span class="sr-only">(opens in a new tab)</span>
    </a></h3>
    <p>One or two sentences: what it does, what you built, one measurable result.</p>
    <p class="project-stack">C#, Blazor WebAssembly, ASP.NET Core Minimal API, REST</p>
  </div>
</li>
```

- Keep the year and the short category in `.project-meta`.
- Wrap the project title in a link to its public repo (or live demo) when one exists;
  the arrow is drawn with the inline SVG above.
- For a project with a live demo, add a `.project-links` row under
  `.project-stack` with `.btn.btn-solid.btn-small` for "Live demo" and
  `.btn.btn-outline.btn-small` for "GitHub repo" (see the Nexus SaaS entry).
- The "More on GitHub" links below are in `.more-list`; update the URL and the
  `strong` / `em` text for each. The whole row is one link, and the list wraps into
  two columns on desktop and one on mobile.
- CovGraph currently has no public live demo or repository link, so its title is plain
  text and the card omits `.project-links`; add the buttons once the deploy is live.
- To add or remove a project, copy or delete the whole `<li>` block. No CSS changes
  are needed.

### Skills

Under `<!-- Skills -->`, each `.skill-col` is one column. A skill row is:

```html
<li><span>RAG systems</span><span class="level">Advanced</span></li>
```

The three level words used on the site are **Advanced**, **Proficient** and
**Working**. Keep the note under the grid in sync if you change that vocabulary.
At narrow widths the four columns become two, then one.

### Experience and education

In the About section, roles live in `<ol class="role-list">` and Education uses a
matching `.role.role--plain` block. Each role has a `.role-date`, `.role-title`,
`.role-org` and (optional) `.role-desc`. To add a role, copy an existing `<li>`.

### Certificates

Each certificate is one `<li class="cert">` with the issuer, title, note, date and
two actions: **Verify** (the public Coursera URL) and **PDF** (file in
`certificates/`). When you add a certificate:

1. Drop the PDF into `certificates/` and give it a short, lowercase, hyphenated name.
2. Copy an existing `<li class="cert">` block and update the text, the verify URL and
   the PDF path.
3. Update the `sr-only` spans inside the links so screen readers hear the full
   certificate name.

### Resume

Replace `Shaban_Aftab_Resume.pdf` with the new export (keep the same file name) and,
if the size changes noticeably, update the `PDF, 132 KB` text in the About section.
The resume is linked from the header button, the hero button and the About button.

### Portrait and social image

1. Replace `images/profile-photo.png` with a new square, 1254×1254 (or larger) headshot.
2. Regenerate the derivatives (needs Pillow: `pip install pillow`):

   ```bash
   python3 scripts/build-images.py
   ```

   This rewrites `profile-photo-600/900` in WebP and JPEG, the apple-touch icon and
   `og-image.jpg`. The hero uses a 4:5 crop taken from the full height of the source,
   centred horizontally, with CSS masks feathering it into the dark hero — keep the
   subject centred in the frame.
3. If the layout or file names change, update the `<img>` / `<source>` tags in the
   hero `<picture>` and the preload hint in `<head>`.

### Contact details

Contact details appear in three places: the hero **Email me** button, the Contact
section (big email link, copy button, LinkedIn, GitHub, phone) and the JSON-LD block
in `<head>`.

When any of these change:

- `index.html` → Contact section: email text, `href="mailto:..."`, the
  `data-copy="..."` attribute on the copy button, and the LinkedIn / GitHub / phone
  links.
- `index.html` → the JSON-LD `<script type="application/ld+json">` at the bottom of
  `<head>`: `email`, `telephone`, `sameAs`.
- Anything in the meta tags (`og:description`, etc.) you want to refresh.

There is intentionally **no contact form** — email is the primary action.

### Search and social metadata

In `<head>`:

- `<title>` and `<meta name="description">`.
- `rel="canonical"`, `og:url`, `og:image` and `twitter:image` use
  `https://shaban-aftab.github.io/portfolio/`. If you move to a custom domain or a
  different host, update all four to the new absolute URLs.
- The JSON-LD `Person` block lists job title, school, location and skills.

## Interaction and accessibility notes

`js/main.js` is deliberately small and optional — with JavaScript disabled every
section is still readable, the hero entrance is skipped and the mobile menu
falls back to a visible wrapped row of links instead of collapsing.

- **Header** — fixed and transparent over the dark hero, switching to a solid paper
  bar with ink text once the hero scrolls past.
- **Mobile menu** — the Menu button toggles `aria-expanded`; Escape closes it and
  returns focus to the button; choosing a link or clicking outside closes it.
- **Motion** — one orchestrated hero entrance on page load (staggered fade-and-rise)
  plus hover, focus and scroll-state transitions. Content sections do not animate on
  scroll. Under `prefers-reduced-motion: reduce` the entrance is skipped and smooth
  scrolling is disabled.
- **Active nav link** — the section crossing the middle of the viewport gets
  `aria-current="true"`, which also draws the oxblood underline.
- **Copy email** — copies `data-copy` using the Clipboard API with a fallback for
  non-secure contexts, and announces the result in a `role="status"` live region.
- **Keyboard** — skip link, visible 2px focus rings, logical tab order through the
  header, content and footer.
- **Images** — descriptive `alt` text, explicit dimensions to avoid layout shift,
  WebP with JPEG fallback and a preload hint for the LCP portrait.

Contrast was checked against WCAG AA for all text (4.5:1 for body, 3:1 for large
text); no text relies on colour alone.

## Performance

- One HTML file, one CSS file (≈22 KB), one JS file (≈6 KB), no libraries.
- Hero portrait: 51 KB at 600px (WebP) or 115 KB at 900px for high-density screens.
- Fonts load from Google Fonts with `display=swap`; add `&text=` to the font URL if
  you want to subset further.
- Total page weight is under ~250 KB on a first desktop visit, excluding the font
  files themselves.

## Deploying

### GitHub Pages (current setup)

```bash
cd portfolio
git add -A
git commit -m "Redesign portfolio"
git push origin main
```

Then in the GitHub repo (`Shaban-Aftab/portfolio`): **Settings → Pages → Build and
deployment → Source: Deploy from a branch → Branch: `main`, folder `/ (root)` → Save**.
The site publishes at https://shaban-aftab.github.io/portfolio/. No build step or
workflow is required.

If you deploy the contents of `portfolio/` as its own repository, the root becomes
the site root and all relative paths keep working. Only the canonical/OG URLs in
`<head>` would need updating.

### Vercel

1. Import the repository at vercel.com/new.
2. Set **Root Directory** to `portfolio/`.
3. Framework preset: **Other**. Build command: empty. Output directory: `.` (or
   `portfolio` if the root directory is the repo root).
4. Deploy. No environment variables or functions are needed.

### Netlify

1. **Add new site → Import an existing project**, pick the repository.
2. **Base directory:** `portfolio/`. **Build command:** empty. **Publish directory:**
   `portfolio` (or `.` when the base directory is already `portfolio/`).
3. Deploy. `index.html` is served at `/`.

### Custom domain

After pointing a domain at any of the hosts above, update the canonical URL, `og:url`,
`og:image` and `twitter:image` in `index.html` to the new address, and re-run the
social-card preview check.

## Credits

- Design and code: hand-written for Muhammad Shaban Aftab.
- Typefaces: [IBM Plex](https://www.ibm.com/plex/) via Google Fonts (SIL Open Font License).
- Icons: inline SVG, drawn for this site.
- Portrait: `images/profile-photo.png`.
