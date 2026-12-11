# Flowly — Commercial Landing Page

Static commercial website for **Flowly**, an integrated document management, BPM workflow, multi-company treasury, multi-warehouse inventory, fiscal billing, and automated accounting platform.

## Structure

- `index.html` — Semantic commercial landing page covering all 18 platform modules, connected finance pipeline, security & deployment architecture, industries, FAQ, demo request form, and advisor modal.
- `css/styles.css` — Responsive design system aligned with Flowly's brand palette, typography (`Plus Jakarta Sans` + `JetBrains Mono`), and glassmorphism surfaces.
- `js/app.js` — Zero-dependency vanilla JavaScript powering interactive product demos:
  - Multi-company hero dashboard switcher (`VES` / `USD`) with branch/warehouse badges and a live 8-category notification preview.
  - Filterable 18-module catalog by operational area.
  - Interactive 6-step connected finance pipeline and 8-tab Treasury Explorer.
  - Contextual AI Assistant simulator covering 6 real platform workflows.
  - Context-aware demo request form with validation and module/industry pre-fill.

## Usage & Deployment

No build step or package installation is required:

- **Local preview**: Open `index.html` directly in any modern browser.
- **Static hosting**: Deploy the repository root directly to GitHub Pages, Vercel, Netlify, Nginx, or S3/CloudFront.
