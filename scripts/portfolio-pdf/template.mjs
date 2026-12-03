// HTML/CSS template for the portfolio PDF, printed to A4 by Chrome.
import { profile } from './profile.mjs';

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pad = (n) => String(n).padStart(2, '0');

/** Splits "a, b (c, d), e" on top-level commas only. */
function splitList(text) {
  const out = [];
  let depth = 0;
  let cur = '';
  for (const ch of text) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ',' && depth === 0) {
      if (cur.trim()) out.push(cur.trim());
      cur = '';
    } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

// ---------------------------------------------------------------- decorative cover art
function wireframeSvg() {
  const cos = Math.cos(Math.PI / 6);
  const sin = Math.sin(Math.PI / 6);
  const P = (x, y, z) => [(x - y) * cos, (x + y) * sin - z];
  const boxes = [
    [0, 0, 0, 4, 3, 7.5],
    [4, 0, 0, 3, 3, 4.5],
    [0, 3, 0, 3, 3, 3],
    [4.6, 3.6, 0, 2.6, 2.6, 11],
    [1, -3.4, 0, 2.2, 2.2, 5.5],
  ];
  const edges = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
  const bld = [];
  for (const [x, y, z, w, d, h] of boxes) {
    const c = [[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z], [x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]].map((v) => P(...v));
    for (const [i, j] of edges) bld.push([c[i], c[j]]);
    for (let lv = 1.5; lv < h; lv += 1.5) {
      const q = [[x, y, z + lv], [x + w, y, z + lv], [x + w, y + d, z + lv]].map((v) => P(...v));
      bld.push([q[0], q[1]], [q[1], q[2]]);
    }
  }
  const grid = [];
  for (let i = -6; i <= 13; i++) grid.push([P(i, -6, 0), P(i, 13, 0)], [P(-6, i, 0), P(13, i, 0)]);
  const all = [...bld, ...grid].flat();
  const xs = all.map((p) => p[0]);
  const ys = all.map((p) => p[1]);
  const minX = Math.min(...xs);
  const minY = Math.min(...ys);
  const vb = `${minX.toFixed(2)} ${minY.toFixed(2)} ${(Math.max(...xs) - minX).toFixed(2)} ${(Math.max(...ys) - minY).toFixed(2)}`;
  const path = (segs) => segs.map(([a, b]) => `M${a[0].toFixed(2)} ${a[1].toFixed(2)}L${b[0].toFixed(2)} ${b[1].toFixed(2)}`).join('');
  return `<svg class="wire" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="${path(grid)}" stroke="#1d5f76" stroke-width=".035" fill="none"/>
    <path d="${path(bld)}" stroke="#2aa7bd" stroke-width=".045" fill="none"/>
  </svg>`;
}

// ---------------------------------------------------------------- styles
const css = (owner) => `
:root {
  --navy-950:#0a1726; --navy-900:#0f2236; --navy-800:#163050;
  --ink:#1f2937; --muted:#4b5563; --faint:#6b7280; --line:#d9e1e9; --panel:#f3f6f9;
  --accent:#0a6fa3; --accent-soft:#e8f3f9; --cyan:#1fb6cc;
  --head: Montserrat, 'Segoe UI', Arial, sans-serif;
  --body: 'Segoe UI', 'Segoe UI Variable Text', Arial, sans-serif;
}
@page {
  size: A4;
  margin: 14mm 15mm 16mm 15mm;
  @bottom-left { content: "${owner}  \\00B7  Project Portfolio & Work Evidence"; font: 500 6.8pt 'Segoe UI', Arial, sans-serif; color: #7b8794; }
  @bottom-right { content: counter(page) " / " counter(pages); font: 600 6.8pt 'Segoe UI', Arial, sans-serif; color: #7b8794; }
}
@page cover { margin: 0; @bottom-left { content: none; } @bottom-right { content: none; } }
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; font-family: var(--body); font-size: 9pt; line-height: 1.45; color: var(--ink); }
h1, h2, h3 { font-family: var(--head); margin: 0; color: var(--navy-800); font-weight: 700; }
p { margin: 0; }
a { color: inherit; text-decoration: none; }
.sheet { break-before: page; }
.eyebrow { font: 700 6.8pt var(--head); letter-spacing: .22em; text-transform: uppercase; color: var(--accent); }
.lead { font-size: 9.6pt; color: var(--muted); line-height: 1.5; }
.page-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 8mm; border-bottom: .45mm solid var(--navy-800); padding-bottom: 2.6mm; margin-bottom: 5.5mm; }
.page-head h1 { font-size: 19pt; line-height: 1.15; margin-top: 1mm; }
.page-head .side { font-size: 7.8pt; color: var(--muted); text-align: right; padding-bottom: .6mm; }
h2.sec { font-size: 10.5pt; margin: 6.5mm 0 3mm; display: flex; align-items: center; gap: 2.5mm; }
h2.sec::before { content: ""; width: 3.2mm; height: 3.2mm; background: var(--cyan); border-radius: .6mm; }
.label { font: 700 6.8pt var(--head); letter-spacing: .18em; text-transform: uppercase; color: var(--accent); margin-bottom: 1.4mm; }

/* ------------------------------------------------ cover */
.cover { position: relative; page: cover; width: 210mm; height: 297mm; overflow: hidden; color: #e6eef7;
  background: radial-gradient(130% 75% at 92% 6%, #1b4672 0%, #12304f 30%, #0c1d31 60%, #08131f 100%); }
.cover .grid { position: absolute; inset: 0; background-image: linear-gradient(#11283f .25mm, transparent .25mm), linear-gradient(90deg, #11283f .25mm, transparent .25mm); background-size: 12mm 12mm; }
.cover .wire { position: absolute; right: -14mm; top: 44mm; width: 128mm; }
.cover .top { position: absolute; top: 18mm; left: 20mm; right: 20mm; display: flex; align-items: center; gap: 5mm; }
.cover .logo { width: 19mm; height: 19mm; border-radius: 50%; background: #fff; overflow: hidden; display: flex; align-items: center; justify-content: center; border: .8mm solid #1f6f86; }
.cover .logo img { width: 112%; height: 112%; object-fit: cover; }
.cover .kicker { font: 600 7.4pt var(--head); letter-spacing: .3em; text-transform: uppercase; color: #a9cadb; line-height: 1.6; }
.cover .main { position: absolute; left: 20mm; top: 104mm; width: 140mm; }
.cover .main .eyebrow { color: var(--cyan); font-size: 8pt; letter-spacing: .32em; }
.cover h1 { font: 800 42pt/1.02 var(--head); color: #fff; margin: 5mm 0 4.5mm; letter-spacing: -.01em; }
.cover .role { font: 600 14pt/1.35 var(--head); color: #e3eef7; }
.cover .specs { margin-top: 2.2mm; font: 500 9.4pt/1.5 var(--head); color: #8fd3df; letter-spacing: .02em; }
.cover .bar { width: 24mm; height: 1.1mm; background: var(--cyan); margin: 8mm 0 7mm; border-radius: 1mm; }
.cover .tagline { font-size: 11pt; line-height: 1.6; color: #b4c6d6; width: 126mm; }
.cover .stats { position: absolute; left: 20mm; right: 20mm; bottom: 36mm; display: grid; grid-template-columns: 1fr 1fr 1fr 1.7fr; gap: 6mm; }
.cover .stat { border-top: .35mm solid #1f8fa3; padding-top: 3.2mm; }
.cover .stat b { display: block; font: 700 21pt/1.1 var(--head); color: #fff; }
.cover .stat span { font-size: 7.8pt; color: #9db3c6; line-height: 1.4; }
.cover .foot { position: absolute; left: 20mm; right: 20mm; bottom: 15mm; display: flex; justify-content: space-between; font-size: 7.4pt; color: #8299ad; border-top: .25mm solid #1d3045; padding-top: 3mm; }

/* ------------------------------------------------ contents */
.toc .grp { font: 700 6.6pt/1.3 var(--head); letter-spacing: .2em; text-transform: uppercase; color: var(--faint); margin: 2.6mm 0 .4mm; }
.toc a { display: grid; grid-template-columns: 7mm 1fr auto; align-items: baseline; gap: 2mm; padding: .75mm 0; border-bottom: .2mm solid var(--line); font-size: 8.4pt; line-height: 1.25; }
.toc .n { font: 700 7.4pt var(--head); color: var(--accent); }
.toc .t { font-weight: 600; color: var(--navy-800); }
.toc .c { color: var(--faint); font-size: 7.3pt; margin-left: 1.5mm; font-weight: 400; }
.toc .p { font: 600 7.8pt var(--head); color: var(--navy-800); min-width: 7mm; text-align: right; }

/* ------------------------------------------------ profile */
.profile-top { display: grid; grid-template-columns: 1fr 58mm; gap: 7mm; }
.profile-top .summary p { font-size: 9.1pt; line-height: 1.52; margin-bottom: 2.4mm; }
.focus { background: var(--navy-900); color: #dbe7f1; border-radius: 1.2mm; padding: 4mm 4.2mm; }
.focus div + div { margin-top: 2.6mm; }
.focus b { display: block; font: 700 6.6pt var(--head); letter-spacing: .18em; text-transform: uppercase; color: var(--cyan); margin-bottom: .6mm; }
.focus span { font-size: 8pt; line-height: 1.45; }
.caps { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2.4mm 3.6mm; }
.cap { border: .25mm solid var(--line); border-radius: 1mm; padding: 2.4mm 3.2mm; break-inside: avoid; }
.cap .ct { font: 700 8.5pt var(--head); color: var(--navy-800); margin-bottom: .7mm; }
.cap p { font-size: 7.8pt; color: var(--muted); line-height: 1.4; }
.cap .ev { margin-top: 1.3mm; font-size: 7pt; color: var(--faint); }
.pill { display: inline-block; font: 700 6.7pt var(--head); color: var(--accent); background: var(--accent-soft); border-radius: .8mm; padding: .15mm 1.1mm; margin-left: .7mm; }
.pill.sum { color: var(--faint); background: var(--panel); }
.results { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3mm; }
.result { border-left: .9mm solid var(--cyan); background: var(--panel); border-radius: 0 1mm 1mm 0; padding: 2.4mm 3mm; }
.result b { display: block; font: 700 13pt/1.15 var(--head); color: var(--navy-800); }
.result span { font-size: 7.5pt; color: var(--muted); }
.result a { display: block; margin-top: 1mm; font: 600 6.6pt var(--head); letter-spacing: .08em; color: var(--accent); }

/* ------------------------------------------------ at a glance */
table { border-collapse: collapse; width: 100%; }
thead { display: table-header-group; }
tr { break-inside: avoid; }
.glance { font-size: 7.2pt; table-layout: fixed; }
.glance th { font: 700 6.2pt var(--head); letter-spacing: .14em; text-transform: uppercase; color: #fff; background: var(--navy-800); text-align: left; padding: 1.5mm 1.8mm; }
.glance td { padding: .8mm 1.8mm; border-bottom: .2mm solid var(--line); vertical-align: top; line-height: 1.28; }
.glance tr:nth-child(even) td { background: #f8fafc; }
.glance .no { font: 700 7.2pt var(--head); color: var(--accent); }
.glance .proj b { display: block; color: var(--navy-800); font-size: 7.5pt; }
.glance .proj span { color: var(--faint); font-size: 6.6pt; }
.glance .res b { font-family: var(--head); color: var(--navy-800); }
.glance .evd { color: var(--muted); }
.glance .evd .v { color: var(--accent); font-weight: 600; }
.glance tr.tier td { background: var(--accent-soft) !important; font: 700 6.8pt var(--head); letter-spacing: .14em; text-transform: uppercase; color: var(--navy-800); padding-top: 1.2mm; padding-bottom: 1.2mm; }
.cs-status { font: 600 6.6pt var(--head); color: var(--navy-800); background: var(--panel); border: .25mm solid #c9d5df; border-radius: .7mm; padding: .5mm 1.6mm; white-space: nowrap; }
/* ------------------------------------------------ problem solving */
.ps-case { border: .25mm solid var(--line); border-radius: 1.2mm; padding: 4mm 4.6mm; margin-bottom: 5mm; break-inside: avoid; }
.ps-case h2 { font-size: 12pt; margin-bottom: 1mm; }
.ps-case .from { font-size: 7.8pt; color: var(--faint); margin-bottom: 3mm; }
.ps-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3.4mm 6mm; }
.ps-grid p { font-size: 8.4pt; line-height: 1.5; }

/* ------------------------------------------------ about the evidence */
.ev-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3mm; margin: 5mm 0 1mm; }
.ev-stats div { background: var(--navy-900); color: #cfdeea; border-radius: 1mm; padding: 3mm 3.4mm; }
.ev-stats b { display: block; font: 700 17pt/1.1 var(--head); color: #fff; }
.ev-stats span { font-size: 7.6pt; }
.two { display: grid; grid-template-columns: 1fr 1fr; gap: 6mm; }
.anatomy { border: .25mm solid var(--line); border-radius: 1.2mm; padding: 3.4mm 4mm; }
.anatomy .at { font: 700 8.8pt var(--head); color: var(--navy-800); margin-bottom: 1.6mm; }
.anatomy ol { margin: 0; padding-left: 4.4mm; font-size: 8pt; color: var(--muted); }
.anatomy li { margin: .9mm 0; }
.anatomy li b { color: var(--navy-800); }
.sample { border: .25mm dashed #9fc4d8; border-radius: 1.2mm; padding: 3.4mm 4mm; background: #fbfdfe; }
.sample figcaption { margin: 0; font-size: 8.4pt; }
.keys { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3mm; margin-top: 3mm; font-size: 7.6pt; color: var(--muted); }
.keys b { display: block; color: var(--navy-800); font-size: 7.8pt; margin-bottom: .4mm; }
.notes p { font-size: 8.4pt; color: var(--muted); line-height: 1.5; margin-bottom: 2.2mm; }
.notes p b { color: var(--navy-800); }

/* ------------------------------------------------ case study: story page */
.cs-top { display: flex; align-items: center; gap: 3mm; margin-bottom: 2.6mm; }
.badge { font: 700 6.6pt var(--head); letter-spacing: .16em; text-transform: uppercase; color: #fff; background: var(--navy-800); border-radius: .8mm; padding: .9mm 2.2mm; white-space: nowrap; }
.cs-cat { font: 600 6.8pt var(--head); letter-spacing: .14em; text-transform: uppercase; color: var(--accent); }
.cs-evd { margin-left: auto; font-size: 7.2pt; color: var(--faint); white-space: nowrap; }
.cs-title { font-size: 20pt; line-height: 1.15; letter-spacing: -.005em; }
.cs-title .num { color: var(--cyan); margin-right: .6mm; }
.cs-sub { margin-top: 1.4mm; font-size: 8.4pt; color: var(--faint); line-height: 1.4; }
.cs-summary { margin-top: 3.6mm; font-size: 10pt; line-height: 1.5; color: var(--navy-800); border-left: .9mm solid var(--cyan); padding-left: 3.4mm; }
.metrics { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3mm; margin: 4.6mm 0; }
.metric { background: var(--panel); border-radius: 1mm; padding: 2.6mm 3mm; border-top: .7mm solid var(--accent); }
.metric b { display: block; font: 700 14pt/1.15 var(--head); color: var(--navy-800); }
.metric span { font-size: 7.4pt; color: var(--muted); }
.story { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4.5mm; }
.story p { font-size: 8.4pt; line-height: 1.5; }
.block { margin-top: 5mm; }
.flow { display: flex; flex-wrap: wrap; align-items: center; row-gap: 1.6mm; }
.seg { display: inline-flex; align-items: center; white-space: nowrap; }
.node { font: 600 7.6pt var(--head); color: var(--navy-800); background: #fff; border: .3mm solid #9fc4d8; border-radius: .9mm; padding: 1.3mm 2.4mm; }
.arr { color: var(--cyan); font-weight: 700; padding: 0 1.5mm; font-size: 9pt; }
.flow-cap { margin-top: 1.8mm; font-size: 7.6pt; color: var(--faint); font-style: italic; }
.chips { display: flex; flex-wrap: wrap; gap: 1.3mm; }
.chip { font-size: 7.1pt; color: var(--navy-800); background: var(--accent-soft); border-radius: .8mm; padding: .7mm 1.8mm; }
.decisions ul { margin: 0; padding: 0; list-style: none; }
.decisions.cols ul { columns: 2; column-gap: 6mm; }
.decisions li { position: relative; padding-left: 3.6mm; margin: 0 0 1.5mm; font-size: 8.2pt; line-height: 1.42; break-inside: avoid; }
.decisions li::before { content: ""; position: absolute; left: 0; top: 1.45mm; width: 1.5mm; height: 1.5mm; background: var(--cyan); border-radius: .3mm; }
.cs-next { margin-top: 5mm; font-size: 7.4pt; color: var(--faint); text-align: right; }
/* Applied by the build when a story page would overflow, smallest step first. */
.story-page.fit-1 .story p { font-size: 8pt; line-height: 1.46; }
.story-page.fit-1 .decisions li { font-size: 7.9pt; margin-bottom: 1.2mm; }
.story-page.fit-1 .block { margin-top: 4.2mm; }
.story-page.fit-1 .chip { font-size: 6.9pt; padding: .55mm 1.6mm; }
.story-page.fit-2 .story p { font-size: 7.6pt; line-height: 1.42; }
.story-page.fit-2 .decisions li { font-size: 7.5pt; }
.story-page.fit-2 .cs-summary { font-size: 9.3pt; }
.story-page.fit-2 .metrics { margin: 3.6mm 0; }
.story-page.fit-3 .story p { font-size: 7.2pt; line-height: 1.38; }
.story-page.fit-3 .decisions li { font-size: 7.1pt; line-height: 1.36; }
.story-page.fit-3 .chip { font-size: 6.5pt; }
.story-page.fit-3 .block { margin-top: 3.4mm; }

/* ------------------------------------------------ case study: evidence page */
.ev-head { display: flex; align-items: center; gap: 3mm; border-bottom: .3mm solid var(--line); padding-bottom: 2.2mm; margin-bottom: 4mm; }
.ev-head h2 { font-size: 11pt; }
.ev-head h2 span { color: var(--faint); font-weight: 600; }
.ev-head .badge { margin-left: auto; }
figure { margin: 0; break-inside: avoid; }
.frame { background: #eef2f6; border: .25mm solid var(--line); border-radius: .8mm; overflow: hidden; display: flex; align-items: center; justify-content: center; }
.frame img { max-width: 100%; max-height: 100%; display: block; }
figcaption { margin-top: 1.7mm; font-size: 7.7pt; line-height: 1.42; color: var(--muted); }
figcaption b { color: var(--navy-800); }
.fig-no { font: 700 7pt var(--head); color: var(--accent); margin-right: 1.6mm; }
.tag { display: inline-block; font: 600 6.2pt var(--head); letter-spacing: .06em; text-transform: uppercase; border-radius: .7mm; padding: .2mm 1.2mm; margin-right: 1.6mm; vertical-align: .2mm; }
.tag.video { color: #fff; background: var(--accent); }
.tag.shot { color: var(--navy-800); background: #dfe8ef; }
.tag.card { color: var(--navy-800); background: #e6f6f8; border: .2mm solid #a8dfe6; }
.lead-fig figcaption { font-size: 8.2pt; }
.video-note { display: flex; gap: 3mm; align-items: flex-start; margin-top: 3mm; background: var(--panel); border-radius: 1mm; padding: 2.4mm 3.2mm; font-size: 7.8pt; color: var(--muted); line-height: 1.45; }
.video-note svg { flex: none; width: 5mm; height: 5mm; margin-top: .3mm; }
.video-note b { color: var(--navy-800); }
.fig-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm 5mm; margin-top: 4.4mm; align-items: start; }
.annot { position: relative; border: .25mm solid var(--line); border-radius: .8mm; overflow: hidden; }
.annot img { width: 100%; display: block; }
.pin { position: absolute; transform: translate(-50%, -50%); width: 4.6mm; height: 4.6mm; border-radius: 50%; background: var(--cyan); color: var(--navy-950); border: .45mm solid #fff; font: 800 7pt/3.7mm var(--head); text-align: center; }
.callouts { margin: 4mm 0 0; padding: 0; list-style: none; display: grid; grid-template-columns: 1fr 1fr; gap: 2.2mm 6mm; }
.callouts li { display: grid; grid-template-columns: 5.6mm 1fr; gap: 1.6mm; font-size: 8pt; color: var(--muted); line-height: 1.45; }
.callouts li span { width: 4.6mm; height: 4.6mm; border-radius: 50%; background: var(--cyan); color: var(--navy-950); font: 800 7pt/4.6mm var(--head); text-align: center; }

/* ------------------------------------------------ further projects */
.further { display: grid; grid-template-columns: 1fr 1fr; gap: 4.5mm 5mm; }
.fcard { border: .25mm solid var(--line); border-radius: 1.2mm; padding: 3.6mm 4mm; break-inside: avoid; }
.fcard .top { display: flex; gap: 2.4mm; align-items: center; margin-bottom: 1.6mm; }
.fcard h2 { font-size: 10.5pt; line-height: 1.25; }
.fcard h2 .num { color: var(--cyan); margin-right: .6mm; }
.fcard .summary { margin: 1.6mm 0 2.4mm; font-size: 8.2pt; color: var(--navy-800); }
.fcard dl { margin: 0; font-size: 7.8pt; }
.fcard dt { font: 700 6.4pt var(--head); letter-spacing: .16em; text-transform: uppercase; color: var(--accent); margin-top: 1.8mm; }
.fcard dd { margin: .4mm 0 0; color: var(--muted); line-height: 1.42; }
.fcard .mrow { display: flex; gap: 2mm; margin-top: 2.6mm; }
.fcard .mrow div { flex: 1; background: var(--panel); border-radius: .8mm; padding: 1.4mm 2mm; }
.fcard .mrow b { display: block; font: 700 9.5pt var(--head); color: var(--navy-800); }
.fcard .mrow span { font-size: 6.6pt; color: var(--muted); }
.fcard .stack { margin-top: 2.2mm; font-size: 7.2pt; color: var(--faint); }

/* ------------------------------------------------ evidence index */
.idx { font-size: 6.8pt; table-layout: fixed; }
.idx th { font: 700 6pt var(--head); letter-spacing: .12em; text-transform: uppercase; color: #fff; background: var(--navy-800); text-align: left; padding: 1.3mm 1.6mm; }
.idx td { padding: .7mm 1.6mm; border-bottom: .2mm solid var(--line); vertical-align: top; line-height: 1.3; }
.idx tr.grp td { background: var(--accent-soft); font: 700 7pt var(--head); color: var(--navy-800); padding-top: 1mm; padding-bottom: 1mm; }
.idx tr.grp td span { color: var(--accent); margin-right: 1.6mm; }
.idx .f { font: 700 6.8pt var(--head); color: var(--accent); }
.idx .src { font-family: Consolas, 'Cascadia Mono', monospace; font-size: 6.2pt; color: var(--muted); }

/* ------------------------------------------------ working together */
.steps { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3.6mm; }
.step { background: var(--panel); border-radius: 1.2mm; padding: 3.4mm 3.8mm; }
.step .k { font: 700 7pt var(--head); letter-spacing: .16em; color: var(--accent); }
.step .st { font: 700 9.2pt var(--head); color: var(--navy-800); margin: 1mm 0 1.2mm; }
.step p { font-size: 7.9pt; color: var(--muted); line-height: 1.45; }
.principles { display: grid; grid-template-columns: 1fr 1fr; gap: 2.8mm 6mm; }
.principle { padding-left: 3.4mm; border-left: .6mm solid var(--cyan); break-inside: avoid; }
.principle .pt { font: 700 8.4pt var(--head); color: var(--navy-800); margin-bottom: .5mm; }
.principle p { font-size: 7.9pt; color: var(--muted); line-height: 1.42; }
.cta { margin-top: 7mm; background: var(--navy-900); color: #d6e4ef; border-radius: 1.6mm; padding: 6.5mm 8mm; position: relative; overflow: hidden; }
.cta .ctt { font: 700 13.5pt var(--head); color: #fff; margin-bottom: 2.4mm; }
.cta p { font-size: 9.2pt; line-height: 1.6; max-width: 150mm; }
.cta p + p { margin-top: 2.2mm; color: #9fb4c6; font-size: 8.3pt; }
.cta .ribbon { position: absolute; right: 0; top: 0; bottom: 0; width: 2.2mm; background: var(--cyan); }
`;

// ---------------------------------------------------------------- shared bits
const playIcon = `<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="#0a6fa3"/><path d="M8 6.2v7.6l6-3.8z" fill="#fff"/></svg>`;

const kindLabel = (fig) =>
  fig.kind === 'frame' ? `Video frame · ${fig.atLabel}` : fig.kind === 'card' ? 'Overview card' : 'Screenshot';

function caption(fig) {
  const cls = fig.kind === 'frame' ? 'video' : fig.kind === 'card' ? 'card' : 'shot';
  return `<figcaption><span class="fig-no">Fig. ${fig.num}</span><span class="tag ${cls}">${esc(kindLabel(fig))}</span><b>${esc(fig.title)}.</b>${fig.text ? ` ${esc(fig.text)}` : ''}</figcaption>`;
}

/** Rough caption height (mm) for layout: characters per line from column width and font size. */
function captionMm(fig, widthMm, pt) {
  const chars = `Fig. ${fig.num} ${kindLabel(fig)} ${fig.title}. ${fig.text ?? ''}`.length;
  const perLine = widthMm / (pt * 0.3528 * 0.5);
  return Math.ceil(chars / perLine) * pt * 0.3528 * 1.42 + 1.7;
}

// ---------------------------------------------------------------- pages
function cover({ site, home, stats, edition, logo }) {
  return `
<section class="cover">
  <div class="grid"></div>
  ${wireframeSvg()}
  <div class="top">
    <div class="logo"><img src="${esc(logo)}" alt=""></div>
    <div class="kicker">Project Portfolio<br>&amp; Work Evidence</div>
  </div>
  <div class="main">
    <div class="eyebrow">CAD &amp; Engineering Automation</div>
    <h1>${esc(site.owner.name)}</h1>
    <div class="role">${esc(site.owner.role)}</div>
    <div class="specs">${esc(site.owner.specializations.join('  ·  '))}</div>
    <div class="bar"></div>
    <p class="tagline">${esc(home.overviewContent.intro)}</p>
  </div>
  <div class="stats">
    <div class="stat"><b>${stats.caseStudies}</b><span>case studies</span></div>
    <div class="stat"><b>${stats.videos}</b><span>demo videos</span></div>
    <div class="stat"><b>${stats.figures}</b><span>explained evidence figures</span></div>
    <div class="stat"><b>${stats.python}</b><span>projects built in Python: drawing, geometry and validation engines</span></div>
  </div>
  <div class="foot"><span>Edition ${esc(edition)}</span><span>Case studies with screenshots and demo-video evidence</span></div>
</section>`;
}

function contents({ pageOf, groups, figures, problemSolving }) {
  const row = (href, n, title, cat, key) =>
    `<a href="#${href}"><span class="n">${n}</span><span class="t">${esc(title)}${cat ? `<span class="c">${esc(cat)}</span>` : ''}</span><span class="p">${pageOf(key)}</span></a>`;
  const projectRow = (p) =>
    figures[p.id] ? row(`cs-${p.no}`, p.no, p.shortTitle, p.category, `cs-${p.no}`) : row('further', p.no, p.shortTitle, p.category, 'further');
  return `
<section class="sheet" id="contents">
  <header class="page-head"><div><div class="eyebrow">In this document</div><h1>Contents</h1></div></header>
  <nav class="toc">
    ${row('profile', '', 'Profile', '', 'profile')}
    ${row('glance', '', 'Portfolio at a glance', '', 'glance')}
    ${problemSolving.cases.length ? row('problem-solving', '', problemSolving.content.title, '', 'problem-solving') : ''}
    ${row('about', '', 'About the evidence', '', 'about')}
    ${groups.map((g) => `<div class="grp">${esc(g.title)}</div>${g.projects.map(projectRow).join('')}`).join('')}
    <div class="grp">Reference</div>
    ${row('index', '', 'Evidence index', '', 'index')}
    ${row('together', '', 'Working together', '', 'together')}
  </nav>
</section>`;
}

function profilePage({ site, projects, figures, capabilities }) {
  const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
  const pills = (ids) =>
    ids
      .map((id) => byId[id])
      .filter(Boolean)
      .sort((a, b) => a.no.localeCompare(b.no))
      .map((p) => (figures[p.id] ? `<a class="pill" href="#cs-${p.no}">${p.no}</a>` : `<a class="pill sum" href="#further">${p.no}</a>`))
      .join('');
  const results = profile.results.map(([id, k]) => {
    const p = byId[id];
    const m = p.metrics[k];
    return `<div class="result"><b>${esc(m.value)}</b><span>${esc(m.label)}</span><a href="#cs-${p.no}">${p.no} · ${esc(p.shortTitle)}</a></div>`;
  });
  return `
<section class="sheet" id="profile">
  <header class="page-head"><div><div class="eyebrow">${esc(site.owner.name)}</div><h1>Profile</h1></div><div class="side">${esc(site.owner.role)}<br>${esc(site.owner.specialty)}</div></header>
  <div class="profile-top">
    <div class="summary">${profile.summary.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
    <aside class="focus">${profile.focus.map(([k, v]) => `<div><b>${esc(k)}</b><span>${esc(v)}</span></div>`).join('')}</aside>
  </div>
  <h2 class="sec">Capabilities, with the case studies that evidence them</h2>
  <div class="caps">
    ${capabilities.map((c) => `<div class="cap"><div class="ct">${esc(c.label)}</div><p>${esc(profile.capabilities[c.id] ?? '')}</p><div class="ev">Case studies${pills(projects.filter((p) => p.capabilities.includes(c.id)).map((p) => p.id))}</div></div>`).join('')}
  </div>
  <h2 class="sec">Selected results</h2>
  <div class="results">${results.join('')}</div>
</section>`;
}

function glance({ projects, groups, figures, videos }) {
  const projectRow = (p) => {
    const figs = figures[p.id]?.length ?? 0;
    const evd = figs ? `${videos[p.id] ? '<span class="v">Video</span> · ' : ''}${figs} figure${figs > 1 ? 's' : ''}` : 'Summary';
    const m = p.metrics[0];
    return `<tr><td class="no">${p.no}</td><td class="proj"><b>${esc(p.shortTitle)}</b><span>${esc(p.category)}${p.status ? ` · ${esc(p.status)}` : ''}</span></td><td>${esc(p.stack)}</td><td class="res">${m ? `<b>${esc(m.value)}</b> ${esc(m.label)}` : ''}</td><td class="evd">${evd}</td></tr>`;
  };
  const rows = groups.flatMap((g) => [`<tr class="tier"><td colspan="5">${esc(g.title)}</td></tr>`, ...g.projects.map(projectRow)]);
  const summarized = projects.filter((p) => !figures[p.id]);
  return `
<section class="sheet" id="glance">
  <header class="page-head"><div><div class="eyebrow">Overview</div><h1>Portfolio at a glance</h1></div><div class="side">${projects.length} projects</div></header>
  <p class="lead" style="margin-bottom:4mm">CAD and engineering automation across Python engines, AutoCAD, Revit, Tekla, SketchUp, OpenBIM, GIS and web platforms, in three tiers — the first ${groups[0].projects.length} are featured. ${summarized.length ? `${summarized.length} case studies are summarized without visual evidence; all others are documented with screenshots and demo-video frames.` : 'Every case study is documented with screenshots and demo-video frames.'}</p>
  <table class="glance">
    <colgroup><col style="width:8mm"><col style="width:52mm"><col style="width:47mm"><col style="width:50mm"><col style="width:23mm"></colgroup>
    <thead><tr><th>No.</th><th>Project</th><th>Primary stack</th><th>Headline result</th><th>Evidence</th></tr></thead>
    <tbody>${rows.join('')}</tbody>
  </table>
</section>`;
}

function about({ figures, videos, example }) {
  const all = Object.values(figures).flat();
  const frames = all.filter((f) => f.kind === 'frame').length;
  const minutes = Math.round(Object.values(videos).reduce((n, v) => n + v.duration, 0) / 60);
  return `
<section class="sheet" id="about">
  <header class="page-head"><div><div class="eyebrow">Before the case studies</div><h1>About the evidence</h1></div></header>
  <p class="lead">Each case study is backed by evidence taken directly from the work: screenshots of the tools and frames from each project’s demo video, plus a few overview cards assembled from the same captures. Every figure carries a caption that explains what it shows.</p>
  <div class="ev-stats">
    <div><b>${all.length}</b><span>evidence figures</span></div>
    <div><b>${frames}</b><span>demo-video frames</span></div>
    <div><b>${all.length - frames}</b><span>screenshots and overview cards</span></div>
    <div><b>${Object.keys(videos).length}</b><span>demo videos · about ${minutes} minutes in total</span></div>
  </div>
  <h2 class="sec">How each case study is laid out</h2>
  <div class="two">
    <div class="anatomy"><div class="at">Story page</div><ol>
      <li><b>Summary and headline metrics</b> — what was built and the result it delivered.</li>
      <li><b>Challenge, solution, result</b> — the problem, the approach taken and the outcome.</li>
      <li><b>How it works</b> — the processing pipeline from input to output.</li>
      <li><b>Technology and key design decisions</b> — the stack and the choices behind it.</li>
    </ol></div>
    <div class="anatomy"><div class="at">Evidence page</div><ol>
      <li><b>Lead figure</b> — the clearest view of the tool at work.</li>
      <li><b>Demo video summary</b> — length, resolution and what the video demonstrates.</li>
      <li><b>Supporting figures</b> — further screens, settings and outputs.</li>
      <li><b>Captions</b> — a short title and an explanation of what each figure shows.</li>
    </ol></div>
  </div>
  <h2 class="sec">Reading a figure caption</h2>
  <div class="sample">${caption(example)}
    <div class="keys">
      <div><b>Fig. ${example.num}</b>Case study ${example.num.split('.')[0].padStart(2, '0')}, figure ${example.num.split('.')[1]}.</div>
      <div><b>Source</b>A screenshot, an overview card, or a demo-video frame with its timestamp.</div>
      <div><b>Explanation</b>What the figure shows and why it matters.</div>
    </div>
  </div>
  <h2 class="sec">How the images were prepared</h2>
  <div class="notes">
    <p><b>Cropped, not edited.</b> Window title bars, operating-system overlays, letterbox bars, on-screen subtitles and personal details were cropped away so the work fills the frame. Nothing inside the work itself has been altered.</p>
    <p><b>Selected for clarity.</b> Only images that clearly show each project’s own tool or deliverable are included. Where a project’s demo video shows the tool more clearly than its screenshots, frames from the video are used.</p>
    <p><b>Originals on request.</b> The demo videos and full-resolution screenshots are available on request. The <a href="#index"><b>evidence index</b></a> lists the source file and timestamp of every figure.</p>
  </div>
</section>`;
}

function caseStudy(p, figs, video) {
  const story = [['Challenge', p.problem], ['Solution', p.approach], ['Result', p.outcome]];
  const decisions = p.designConsiderations;
  const nodes = p.diagram.nodes
    .map((n, i) => (i === 0 ? `<span class="node">${esc(n)}</span>` : `<span class="seg"><span class="arr">→</span><span class="node">${esc(n)}</span></span>`))
    .join('');
  const storyPage = `
<section class="sheet story-page" id="cs-${p.no}">
  <div class="cs-top"><span class="badge">Case study ${p.no}</span><span class="cs-cat">${esc(p.category)}</span>${p.status ? `<span class="cs-status">${esc(p.status)}</span>` : ''}<span class="cs-evd">${video ? 'Demo video · ' : ''}${figs.length} evidence figure${figs.length > 1 ? 's' : ''}</span></div>
  <h1 class="cs-title"><span class="num">${p.no}</span> ${esc(p.shortTitle)}</h1>
  <p class="cs-sub">${esc(p.title)}</p>
  <p class="cs-summary">${esc(p.summary)}</p>
  <div class="metrics">${p.metrics.map((m) => `<div class="metric"><b>${esc(m.value)}</b><span>${esc(m.label)}</span></div>`).join('')}</div>
  <div class="story">${story.map(([h, t]) => `<div><div class="label">${h}</div><p>${esc(t)}</p></div>`).join('')}</div>
  <div class="block"><div class="label">How it works</div><div class="flow">${nodes}</div><p class="flow-cap">${esc(p.diagram.caption)}</p></div>
  <div class="block"><div class="label">Technology</div><div class="chips">${splitList(p.technology).map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div></div>
  <div class="block decisions${decisions.length > 4 ? ' cols' : ''}"><div class="label">Key design decisions</div><ul>${decisions.map((d) => `<li>${esc(d)}</li>`).join('')}</ul></div>
  <p class="cs-next">Evidence for this case study on the next page →</p>
</section>`;

  // Evidence page: share the page height between the lead figure and up to two grid rows.
  const W = 180;
  const colW = (W - 5) / 2;
  const [lead, ...rest] = figs;
  const rows = [];
  for (let i = 0; i < rest.length; i += 2) rows.push(rest.slice(i, i + 2));
  const noteMm = video ? Math.ceil(`Demo video · 0:00 · 1920 × 1040 — ${p.videoNarration ?? ''}`.length / 112) * 3.95 + 7.8 : 0;
  const leadCap = captionMm(lead, W, 8.2);
  const calloutMm = lead.callouts ? Math.ceil(lead.callouts.length / 2) * 9.2 + 4 : 0;
  const rowCaps = rows.map((r) => Math.max(...r.map((f) => captionMm(f, colW, 7.7))));
  const fixed = 11 + leadCap + noteMm + calloutMm + (rows.length ? 4.4 : 0) + rowCaps.reduce((a, c) => a + c + 4, 0);
  const avail = 258 - fixed;
  const natural = (f, width) => width * (f.h / f.w);
  let G = rows.length === 1 ? avail * 0.4 : rows.length === 2 ? avail * 0.28 : 0;
  const L = Math.min(avail - G * rows.length, natural(lead, W));
  if (rows.length) G = (avail - L) / rows.length;
  const rowH = rows.map((r) => Math.min(G, Math.max(...r.map((f) => natural(f, colW)))));

  const leadFig = lead.callouts
    ? `<figure class="lead-fig"><div class="annot"><img src="${esc(lead.file)}" alt="${esc(lead.title)}">${lead.callouts.map(([x, y], i) => `<span class="pin" style="left:${x}%;top:${y}%">${i + 1}</span>`).join('')}</div>${caption(lead)}</figure>
       <ol class="callouts">${lead.callouts.map(([, , t], i) => `<li><span>${i + 1}</span>${esc(t)}</li>`).join('')}</ol>`
    : `<figure class="lead-fig"><div class="frame" style="height:${L.toFixed(1)}mm"><img src="${esc(lead.file)}" alt="${esc(lead.title)}"></div>${caption(lead)}</figure>`;
  const videoNote = video
    ? `<div class="video-note">${playIcon}<div><b>Demo video</b> · ${video.length} · ${video.w} × ${video.h}${p.videoNarration ? ` — ${esc(p.videoNarration)}` : ''}</div></div>`
    : '';
  const grid = rows.length
    ? `<div class="fig-grid">${rows.map((r, ri) => r.map((f) => `<figure><div class="frame" style="height:${rowH[ri].toFixed(1)}mm"><img src="${esc(f.file)}" alt="${esc(f.title)}"></div>${caption(f)}</figure>`).join('')).join('')}</div>`
    : '';
  const evidencePage = `
<section class="sheet evidence-page">
  <div class="ev-head"><h2>Evidence <span>· ${esc(p.shortTitle)}</span></h2><span class="badge">Case study ${p.no}</span></div>
  ${leadFig}
  ${videoNote}
  ${grid}
</section>`;
  return storyPage + evidencePage;
}

function problemSolvingPage({ cases, content }, projects) {
  const fields = [
    ['Incorrect output', 'incorrectOutput'],
    ['How it was identified', 'howIdentified'],
    ['Root cause', 'rootCause'],
    ['Correction', 'correction'],
    ['Independent verification', 'verification'],
    ['Regression tests', 'regressionTests'],
    ['Evidence', 'evidence'],
  ];
  return `
<section class="sheet" id="problem-solving">
  <header class="page-head"><div><div class="eyebrow">Debugging and verification</div><h1>${esc(content.title)}</h1></div></header>
  <p class="lead" style="margin-bottom:5mm">${esc(content.intro)}</p>
  ${cases.map((c) => {
    const p = projects.find((x) => x.id === c.projectId);
    return `<article class="ps-case"><h2>${esc(c.title)}</h2>${p ? `<p class="from">From case study ${p.no} · ${esc(p.shortTitle)}</p>` : ''}
      <div class="ps-grid">${fields.filter(([, k]) => c[k]).map(([label, k]) => `<div><div class="label">${label}</div><p>${esc(c[k])}</p></div>`).join('')}</div></article>`;
  }).join('')}
</section>`;
}

function further(summarized) {
  return `
<section class="sheet" id="further">
  <header class="page-head"><div><div class="eyebrow">Engagement summaries</div><h1>Further projects</h1></div><div class="side">Case studies ${summarized[0].no}–${summarized.at(-1).no}</div></header>
  <p class="lead" style="margin-bottom:5mm">These engagements are summarized without visual evidence in this edition.</p>
  <div class="further">
    ${summarized.map((p) => `
    <article class="fcard">
      <div class="top"><span class="badge">Case study ${p.no}</span><span class="cs-cat">${esc(p.category)}</span></div>
      <h2><span class="num">${p.no}</span> ${esc(p.shortTitle)}</h2>
      <p class="summary">${esc(p.summary)}</p>
      <dl><dt>Challenge</dt><dd>${esc(p.problem)}</dd><dt>Solution</dt><dd>${esc(p.approach)}</dd><dt>Result</dt><dd>${esc(p.outcome)}</dd></dl>
      <div class="mrow">${p.metrics.map((m) => `<div><b>${esc(m.value)}</b><span>${esc(m.label)}</span></div>`).join('')}</div>
      <p class="stack">${esc(p.technology)}</p>
    </article>`).join('')}
  </div>
</section>`;
}

function evidenceIndex({ documented, figures, videos }) {
  const rows = documented.flatMap((p) => [
    `<tr class="grp"><td colspan="4"><span>${p.no}</span>${esc(p.shortTitle)}</td></tr>`,
    ...figures[p.id].map((f) => `<tr><td class="f">${f.num}</td><td>${esc(kindLabel(f))}</td><td class="src">${esc(f.source)}</td><td>${esc(f.title)}</td></tr>`),
  ]);
  const vrows = documented.filter((p) => videos[p.id]).map((p) => {
    const v = videos[p.id];
    const at = figures[p.id].filter((f) => f.kind === 'frame').map((f) => f.atLabel).join(', ');
    return `<tr><td class="f">${p.no}</td><td>${esc(p.shortTitle)}</td><td class="src">${esc(v.file)}</td><td>${v.length}</td><td>${v.w} × ${v.h}</td><td>${at || '—'}</td></tr>`;
  });
  const total = Object.values(figures).reduce((n, f) => n + f.length, 0);
  return `
<section class="sheet" id="index">
  <header class="page-head"><div><div class="eyebrow">Reference</div><h1>Evidence index</h1></div><div class="side">${total} figures · ${vrows.length} videos</div></header>
  <p class="lead" style="margin-bottom:4mm">Every figure in this document with its source file in the portfolio’s media library. Originals are available on request.</p>
  <table class="idx">
    <colgroup><col style="width:11mm"><col style="width:30mm"><col style="width:79mm"><col style="width:60mm"></colgroup>
    <thead><tr><th>Fig.</th><th>Type</th><th>Source</th><th>Shows</th></tr></thead>
    <tbody>${rows.join('')}</tbody>
  </table>
  <h2 class="sec">Demo videos</h2>
  <table class="idx">
    <colgroup><col style="width:10mm"><col style="width:52mm"><col style="width:58mm"><col style="width:14mm"><col style="width:20mm"><col style="width:26mm"></colgroup>
    <thead><tr><th>No.</th><th>Case study</th><th>File</th><th>Length</th><th>Resolution</th><th>Frames used</th></tr></thead>
    <tbody>${vrows.join('')}</tbody>
  </table>
</section>`;
}

function together({ home }) {
  return `
<section class="sheet" id="together">
  <header class="page-head"><div><div class="eyebrow">Next steps</div><h1>Working together</h1></div></header>
  <p class="lead" style="margin-bottom:5mm">${esc(home.processContent.intro)}</p>
  <div class="steps">
    ${home.processContent.steps.map((s) => `<div class="step"><div class="k">STEP ${esc(s.step)}</div><div class="st">${esc(s.title)}</div><p>${esc(s.description)}</p></div>`).join('')}
  </div>
  <h2 class="sec">How I work</h2>
  <div class="principles">
    ${home.aboutContent.reasons.map((r) => `<div class="principle"><div class="pt">${esc(r.title)}</div><p>${esc(r.statement)}</p></div>`).join('')}
  </div>
  <div class="cta"><div class="ribbon"></div>
    <div class="ctt">Start with a short scoping conversation</div>
    <p>Share the workflow you want to automate, a sample model or drawing, and the result you need. I’ll reply with a short technical approach, a timeline and an estimate.</p>
    <p>${esc(home.aboutContent.closing)}</p>
  </div>
</section>`;
}

export function renderHtml({ content, figures, videos, pageMap = {}, edition, logo }) {
  const { site, home } = content;
  const projects = content.projects.map((p, i) => ({ ...p, no: pad(i + 1) }));
  const documented = projects.filter((p) => figures[p.id]);
  const summarized = projects.filter((p) => !figures[p.id]);
  const groups = content.tiers.map((t) => ({ ...t, projects: t.ids.map((id) => projects.find((p) => p.id === id)) }));
  const stats = {
    caseStudies: projects.length,
    videos: Object.keys(videos).length,
    figures: Object.values(figures).reduce((n, f) => n + f.length, 0),
    python: projects.filter((p) => p.capabilities.includes('python')).length,
  };
  const example = figures['revit-clash-coordination'][0];
  const pageOf = (key) => pageMap[key] ?? '00';
  const { problemSolving, capabilities } = content;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(site.owner.name)} — Project Portfolio &amp; Work Evidence</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800&display=swap" rel="stylesheet">
<style>${css(esc(site.owner.name))}</style>
</head>
<body>
${cover({ site, home, stats, edition, logo })}
${contents({ pageOf, groups, figures, problemSolving })}
${profilePage({ site, projects, figures, capabilities })}
${glance({ projects, groups, figures, videos })}
${problemSolving.cases.length ? problemSolvingPage(problemSolving, projects) : ''}
${about({ figures, videos, example })}
${documented.map((p) => caseStudy(p, figures[p.id], videos[p.id])).join('')}
${summarized.length ? further(summarized) : ''}
${evidenceIndex({ documented, figures, videos })}
${together({ home })}
</body>
</html>`;
}
