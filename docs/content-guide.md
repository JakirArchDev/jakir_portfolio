# Content guide

All editorial copy lives in `src/content/`, and components only render it. Media files live in `public/`. UI wording such as button labels, empty-state messages, and accessibility labels stays in the components.

## Where things live

| What | Where |
| --- | --- |
| Name, headline, page title, home sections | `src/content/site.ts` |
| Home page copy (overview, projects intro, architecture, process, about) | `src/content/home.ts` |
| One case study | `src/content/projects/<id>.ts` |
| Case study tiers and order (featured section, catalogue, card numbers, previous/next links, PDF) | `src/content/projects/index.ts` |
| Case study fields and their types | `src/content/projects/types.ts` |
| Capability filters on the home page, and status labels | `src/content/projects/capabilities.ts` |
| Problem-solving section (real errors found in your own tools) | `src/content/problemSolving.ts` |
| Screenshots | `public/images/projects/<id>/` |
| Demo video | `public/videos/<id>/demo.mp4` |
| Generated write-ups | `docs/projects/<id>.md` |
| Original recordings (in git, not on the site) and covers (local only) | `materials/case-studies/` |
| Figures and captions for the portfolio PDF | `scripts/portfolio-pdf/evidence.mjs` |

A project's `id` ties everything together. It's the page URL (`/projects/<id>`), the content file name, and the name of each media folder.

## Add a case study

1. Copy an existing file in `src/content/projects/` to `<new-id>.ts` (lowercase, hyphenated), rename the exported constant, and fill in the fields, including the `capabilities` it should be filtered under (tag `python` only when the implementation is Python) and, if confirmed, its `status`.
2. Import it in `src/content/projects/index.ts` and add it to one of the three tiers, at the position where it should appear. The first tier is the featured section.
3. Keep the original recordings in `materials/case-studies/<number>-<new-id>/`. Add web-ready screenshots to `public/images/projects/<new-id>/` (`01.webp`, `02.webp`, …) and, if there is one, the demo video as `public/videos/<new-id>/demo.mp4` (see the media conventions below).
4. Run `npm run typecheck` to catch missing or misspelled fields, then `npm run docs:projects` to regenerate the write-ups.
5. To include it in the portfolio PDF, add its figures to `scripts/portfolio-pdf/evidence.mjs`, then run `npm run pdf`.

To remove a case study, delete its file and its line in `index.ts`, delete its media folders, and regenerate the docs.

## Case study fields

| Field | Where it appears |
| --- | --- |
| `id` | URL and media folder names |
| `category`, `shortTitle` | Card and project page header (`shortTitle` is also the browser tab title) |
| `capabilities` | Home page filter chips; one or more ids from `capabilities.ts` |
| `status` | Label on the card and project page: proof of concept, product demonstration, client deployment… Leave it out when unconfirmed (optional) |
| `title` | Project page, under the heading |
| `summary`, `stack` | Generated write-ups |
| `problem` | Project page; its first 130 characters are the card excerpt |
| `approach`, `outcome` | Project page narrative |
| `technology` | Project page |
| `metrics` | Card (first three) and project page header |
| `diagram` | Project page architecture diagram |
| `designConsiderations` | Project page |
| `codeSnippet` | Project page "Implementation Sample" (optional) |
| `images` | Project page gallery; the first image is also the card thumbnail (optional) |
| `imageCarousel` | Show `images` as a carousel instead of a grid |
| `comparePair` | Before/after pair below the gallery (optional) |
| `cardImage`, `cardImageAlt` | Replace the card thumbnail (optional) |
| `videoSrc`, `videoNarration` | Project page demo video and the summary shown under it (optional) |

The home page search covers the titles, category, problem, approach, technology, outcome, diagram, design considerations, metrics, and demo narration. It doesn't search image captions or code.

## Media conventions

- Name screenshots `01`, `02`, … in display order. Supported formats: `.png`, `.jpg`, `.webp`, `.svg`.
- In content files, media paths start with `/`, for example `/images/projects/<id>/01.png`. Components resolve them against the deploy base path (`withBase` in `src/lib/assets.ts`, applied by `ImageWithFallback` and the video player), so they also load on GitHub Pages under `/<repo>/`.
- Card thumbnails are cropped to the top of the image, so put the most telling part at the top.
- Prefer WebP or JPG no wider than 1920 px; large PNG screenshots slow down the home page.
- Videos are H.264 MP4 files named `demo.mp4`, with the index at the start of the file so they stream. Remove silent audio tracks (`-an`) so no useless volume control appears.
- Keep each video well under 25 MB; GitHub warns above 50 MB and rejects files over 100 MB. Screen recordings above about 500 kbps shrink to half or less without visible loss: `ffmpeg -i in.mp4 -vf "scale='min(1920,iw)':-2,fps=30" -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -an -movflags +faststart demo.mp4` (use `-c:a copy` instead of `-an` to keep real audio). Recordings already at a low bitrate only lose quality, so leave those as they are (`ffmpeg -i in.mp4 -c copy -movflags +faststart demo.mp4`).
- Crop anything that isn't part of the work before publishing: window title bars, other people's names or accounts, personal browser tabs, e-mail addresses and operating-system watermarks.
- Everything in `public/` is published as-is, so keep notes and drafts out of it.
