# Md Jakir Ali — Portfolio

Portfolio site for CAD and engineering automation work: Python drawing and geometry engines, CAD/GIS automation, engineering validation, AI-assisted tools, and Revit, Tekla and AutoCAD add-ins. It presents 31 case studies in three tiers (ten featured), with screenshots, demo videos, architecture diagrams and implementation notes, filterable by capability.

Built with React 18, TypeScript, Vite 6, Tailwind CSS 4, and React Router 7. Deployed to GitHub Pages.

## Getting started

Requires Node.js 22 or newer (CI uses Node 24).

```bash
npm install
npm run dev
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check, then build to `dist/` |
| `npm run build:pages` | Build for GitHub Pages (adds the `404.html` single-page-app fallback) |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | Type-check only |
| `npm run docs:projects` | Regenerate `docs/projects/` from the case study content |
| `npm run pdf` | Build the portfolio PDF into `deliverables/` (needs Chrome or Edge and ffmpeg; see [scripts/portfolio-pdf](scripts/portfolio-pdf/README.md)) |

## Project structure

```text
.
├── .github/workflows/deploy.yml   # Build and deploy to GitHub Pages
├── deliverables/                  # Generated files, e.g. the portfolio PDF (local only, not in git)
├── docs/                          # Content guide, design principles, project write-ups
├── materials/                     # Raw case-study recordings (in git) and covers (local only)
├── public/
│   ├── images/projects/<id>/      # Screenshots, one folder per case study
│   └── videos/<id>/demo.mp4       # Demo videos
├── scripts/
│   ├── generate-project-docs.mjs  # Builds docs/projects/ from src/content/projects/
│   └── portfolio-pdf/             # Builds the portfolio PDF from the same content
└── src/
    ├── main.tsx                   # Entry point
    ├── App.tsx                    # Router and routes
    ├── pages/                     # One component per route: HomePage, ProjectPage
    ├── components/
    │   ├── layout/                # App shell (title bar, ribbon, status bar), footer, back-to-top
    │   ├── home/                  # Home page sections: overview, projects, architecture, process, about
    │   ├── projects/              # Project card, pagination, detail view, gallery, carousel, lightbox
    │   ├── shared/                # System diagram, image with fallback
    │   └── ui/                    # UI primitives (shadcn/ui dialog)
    ├── content/                   # All site copy
    │   ├── site.ts                # Name, headline, page title, home sections
    │   ├── home.ts                # Home page section copy
    │   └── projects/              # One file per case study, plus index.ts (tiers and order), types.ts, capabilities.ts (filters)
    ├── hooks/                     # usePageTitle
    ├── lib/                       # Project search, scroll helpers, class-name utility
    └── styles/                    # Tailwind entry, theme tokens, fonts
```

Imports use the `@/` alias for `src/` (for example `@/content/projects`).

`materials/` holds the original recordings that the optimized files in `public/` were made from. Its videos are committed, except 4.17 (it shows third-party personal details) and the full-size 4.35 and 4.43 recordings (the `demo_compressed.mp4` beside each is committed). The covers, notes and `materials/web-videos-original/` (the web videos as they were before compression) stay on this machine. `deliverables/` holds the output of `npm run pdf` and is excluded from git.

## Editing content

All text is in `src/content/`, and each case study is a single file. See the [content guide](docs/content-guide.md) for adding a case study, field descriptions, and media conventions.

## Deployment

Pushing to `main` or `master` runs [the deploy workflow](.github/workflows/deploy.yml). It builds with `VITE_BASE_PATH=/<repository-name>/` and publishes `dist/` to GitHub Pages. In the repository settings, set **Pages → Source** to **GitHub Actions**. The site is then served at https://jakirarchdev.github.io/jakir_portfolio/.

To reproduce the Pages build locally:

```powershell
# Windows PowerShell
$env:VITE_BASE_PATH="/jakir_portfolio/"; npm run build:pages
```

```bash
# macOS / Linux
VITE_BASE_PATH=/jakir_portfolio/ npm run build:pages
```

In Git Bash on Windows, prefix the bash command with `MSYS_NO_PATHCONV=1`; otherwise Git Bash rewrites `/jakir_portfolio/` into a Windows path.

## Documentation

- [Content guide](docs/content-guide.md) — where content and media live, adding a case study
- [Design principles](docs/design-principles.md) — UI/UX rules for the site
- [Project write-ups](docs/projects/README.md) — one generated document per case study
- [Portfolio PDF](scripts/portfolio-pdf/README.md) — building and updating the PDF

## License

Portfolio content © Md Jakir Ali. Third-party components and their licenses are listed in [ATTRIBUTIONS.md](ATTRIBUTIONS.md).
