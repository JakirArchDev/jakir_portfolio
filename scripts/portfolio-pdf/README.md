# Portfolio PDF

Builds `deliverables/Md Jakir Ali - Portfolio.pdf`: an A4 document with a profile, an overview of every case study, and for each evidenced case study a story page and an evidence page of captioned screenshots and demo-video frames.

```bash
npm run pdf                      # build into deliverables/
npm run pdf -- --out other.pdf   # build to another file
npm run pdf -- --fresh           # re-extract every figure image
```

Requires Node.js 22+, Google Chrome or Microsoft Edge (or set `CHROME_PATH`), and `ffmpeg` on `PATH`. A full build takes a few minutes the first time; later builds reuse the cached figure images.

## Files

| File | Purpose |
| --- | --- |
| `build.mjs` | Loads the site content, prepares the figures with ffmpeg, prints the HTML with the browser, numbers the contents page, and writes the PDF |
| `template.mjs` | Page layout and styles (cover, contents, profile, case-study pages, index) |
| `evidence.mjs` | Which figures each case study shows, with crops and captions |
| `profile.mjs` | Text used only in the PDF: profile summary, capabilities, selected results |
| `assets/logo.png` | Cover logo |
| `.cache/` | Generated figure images and intermediate files (not in git) |

All other text — titles, problem, approach, outcome, metrics, diagrams — comes from `src/content/`, so the PDF and the website always say the same thing.

## Updating

- **Edited a case study's text?** Run `npm run pdf`.
- **Added a case study?** Add an entry for it in `evidence.mjs` (up to five figures: a lead figure and four more), and add its id to the matching capability in `profile.mjs`. Case studies without an entry are printed as text-only summaries.
- **Story or evidence page too long?** The build tightens the text and shrinks the figures automatically. If it still reports a page as too long, shorten that case study's text or remove a figure.
