/**
 * Builds the portfolio PDF (deliverables/Md Jakir Ali - Portfolio.pdf) from the site content in
 * src/content, the media in public/, and the curated evidence in ./evidence.mjs.
 *
 * Requires Node.js 22+, Google Chrome or Microsoft Edge (or set CHROME_PATH), and ffmpeg on PATH.
 *
 *   npm run pdf                    build into deliverables/
 *   npm run pdf -- --out file.pdf  build to another file
 *   npm run pdf -- --fresh         re-extract every figure image
 *
 * How it works: figure images are cropped and scaled with ffmpeg (cached in .cache/), the HTML
 * from template.mjs is printed by the browser, story pages that would overflow are tightened
 * before printing, and the contents page gets its page numbers from a first print's bookmarks.
 */
import { spawn, spawnSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { PDFArray, PDFDict, PDFDocument, PDFName, PDFRef } from 'pdf-lib';
import { createServer } from 'vite';
import { evidence } from './evidence.mjs';
import { renderHtml } from './template.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const PUBLIC = path.join(ROOT, 'public');
const CACHE = path.join(HERE, '.cache');
const MEDIA = path.join(CACHE, 'media');
const argv = process.argv.slice(2);
const OUT = argv.includes('--out')
  ? path.resolve(argv[argv.indexOf('--out') + 1])
  : path.join(ROOT, 'deliverables', 'Md Jakir Ali - Portfolio.pdf');
const FRESH = argv.includes('--fresh');
const EDITION = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' }).format(new Date());

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

// ------------------------------------------------------------------ external tools
function run(cmd, args) {
  const r = spawnSync(cmd, args, { encoding: 'utf8', maxBuffer: 1 << 26 });
  if (r.error) throw new Error(`${cmd} is required but could not be started (${r.error.code}). Install it and add it to PATH.`);
  if (r.status) throw new Error(`${cmd} failed: ${r.stderr}`);
  return r.stdout;
}

function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);
  const found = candidates.find((p) => fs.existsSync(p));
  if (!found) throw new Error('Google Chrome or Microsoft Edge was not found. Set CHROME_PATH to the browser executable.');
  return found;
}

function probe(file) {
  const j = JSON.parse(run('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height:format=duration', '-of', 'json', file]));
  return { w: j.streams[0].width, h: j.streams[0].height, duration: Number(j.format?.duration) || 0 };
}

/** Bounding box of the non-black area (removes letterboxing), as [x, y, w, h]. */
function detectCrop(input, seek) {
  const args = ['-v', 'info'];
  if (seek != null) args.push('-ss', String(seek));
  args.push('-i', input, '-frames:v', '1', '-vf', 'cropdetect=limit=24:round=2:skip=0:reset=0', '-f', 'null', '-');
  const m = [...spawnSync('ffmpeg', args, { encoding: 'utf8' }).stderr.matchAll(/crop=(\d+):(\d+):(\d+):(\d+)/g)].pop();
  return m ? [+m[3], +m[4], +m[1], +m[2]] : null;
}

// ------------------------------------------------------------------ content and figures
async function loadContent() {
  const server = await createServer({
    root: ROOT,
    configFile: false,
    logLevel: 'error',
    appType: 'custom',
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true, include: [] },
  });
  try {
    const { projects, tiers, capabilities } = await server.ssrLoadModule('/src/content/projects/index.ts');
    const ps = await server.ssrLoadModule('/src/content/problemSolving.ts');
    const site = await server.ssrLoadModule('/src/content/site.ts');
    const home = await server.ssrLoadModule('/src/content/home.ts');
    return {
      projects,
      tiers: tiers.map((t) => ({ id: t.id, title: t.title, ids: t.projects.map((p) => p.id) })),
      capabilities,
      problemSolving: { content: ps.problemSolvingContent, cases: ps.problemSolvingCases },
      site: { owner: site.owner },
      home,
    };
  } finally {
    await server.close();
  }
}

function prepareFigures(projects) {
  const unknown = Object.keys(evidence).filter((id) => !projects.some((p) => p.id === id));
  if (unknown.length) throw new Error(`evidence.mjs lists unknown case studies: ${unknown.join(', ')}`);
  fs.mkdirSync(MEDIA, { recursive: true });

  const figures = {};
  const videos = {};
  const used = new Set();
  projects.forEach((p, i) => {
    if (p.videoSrc) {
      const v = probe(path.join(PUBLIC, p.videoSrc));
      videos[p.id] = { ...v, length: clock(v.duration), file: p.videoSrc.replace(/^\//, '') };
    }
    const items = evidence[p.id];
    if (!items) return;
    figures[p.id] = items.map((item, k) => {
      const fromVideo = item.at != null;
      if (fromVideo && !videos[p.id]) throw new Error(`${p.id}: a video frame is listed but the project has no video`);
      const input = fromVideo ? path.join(PUBLIC, p.videoSrc) : path.join(PUBLIC, 'images', 'projects', p.id, item.still);
      if (!fs.existsSync(input)) throw new Error(`${p.id}: missing ${path.relative(ROOT, input)}`);
      const seek = fromVideo ? +(videos[p.id].duration * item.at).toFixed(2) : null;
      const maxW = k === 0 ? 1500 : 1000;
      const stat = fs.statSync(input);
      const key = crypto
        .createHash('sha1')
        .update(JSON.stringify([path.relative(ROOT, input), stat.size, stat.mtimeMs, seek, item.crop ?? null, maxW]))
        .digest('hex')
        .slice(0, 10);
      const out = path.join(MEDIA, `${p.id}-${k + 1}-${key}.jpg`);
      used.add(path.basename(out));
      if (FRESH || !fs.existsSync(out)) {
        const src = probe(input);
        let crop = item.crop === 'auto' ? detectCrop(input, seek) : item.crop ?? null;
        if (crop) crop = [crop[0], crop[1], Math.min(crop[2], src.w - crop[0]), Math.min(crop[3], src.h - crop[1])];
        const vf = [crop && `crop=${crop[2]}:${crop[3]}:${crop[0]}:${crop[1]}`, `scale='min(${maxW},iw)':-2:flags=lanczos`].filter(Boolean).join(',');
        const args = ['-v', 'error', '-y'];
        if (seek != null) args.push('-ss', String(seek));
        args.push('-i', input, '-frames:v', '1', '-vf', vf, '-q:v', '4', out);
        run('ffmpeg', args);
      }
      const dims = probe(out);
      let { title, text } = item;
      if (!title) {
        const siteCaption = (p.images ?? []).find((im) => im.src.endsWith(`/${item.still}`))?.caption ?? '';
        const [head, ...tail] = siteCaption.split(' — ');
        title = head;
        text = tail.join(' — ');
        if (text) text = text[0].toUpperCase() + text.slice(1) + (/[.!?]$/.test(text) ? '' : '.');
      }
      return {
        file: `media/${path.basename(out)}`,
        w: dims.w,
        h: dims.h,
        callouts: item.callouts,
        kind: fromVideo || item.frameAt ? 'frame' : item.card ? 'card' : 'still',
        atLabel: fromVideo ? clock(seek) : item.frameAt ?? null,
        title,
        text,
        source: fromVideo ? `${videos[p.id].file} @ ${clock(seek)}` : `images/projects/${p.id}/${item.still}`,
        num: `${i + 1}.${k + 1}`,
      };
    });
  });
  for (const f of fs.readdirSync(MEDIA)) if (!used.has(f)) fs.rmSync(path.join(MEDIA, f));
  return { figures, videos };
}

// ------------------------------------------------------------------ browser (Chrome DevTools Protocol)
async function withBrowser(fn) {
  const profileDir = path.join(CACHE, 'browser-profile');
  fs.mkdirSync(profileDir, { recursive: true });
  fs.rmSync(path.join(profileDir, 'DevToolsActivePort'), { force: true });
  const proc = spawn(findBrowser(), [
    '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profileDir}`,
    '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--hide-scrollbars', 'about:blank',
  ], { stdio: 'ignore' });
  try {
    let port = '';
    for (let i = 0; i < 100 && !port; i++) {
      try { port = fs.readFileSync(path.join(profileDir, 'DevToolsActivePort'), 'utf8').split('\n')[0].trim(); } catch {}
      if (!port) await sleep(150);
    }
    if (!port) throw new Error('The browser did not start.');
    const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
    const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
    await new Promise((resolve, reject) => { ws.addEventListener('open', resolve, { once: true }); ws.addEventListener('error', reject, { once: true }); });
    let seq = 0;
    const pending = new Map();
    const waiters = [];
    ws.addEventListener('message', (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id && pending.has(m.id)) {
        const { resolve, reject } = pending.get(m.id);
        pending.delete(m.id);
        if (m.error) reject(new Error(m.error.message));
        else resolve(m.result);
      } else if (m.method) {
        const remaining = [];
        for (const w of waiters.splice(0)) {
          if (w.method === m.method) w.resolve(m.params);
          else remaining.push(w);
        }
        waiters.push(...remaining);
      }
    });
    const send = (method, params = {}) =>
      new Promise((resolve, reject) => { const id = ++seq; pending.set(id, { resolve, reject }); ws.send(JSON.stringify({ id, method, params })); });
    const evaluate = async (expression) => {
      const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
      return r.result.value;
    };
    const navigate = async (url) => {
      const loaded = new Promise((resolve) => waiters.push({ method: 'Page.loadEventFired', resolve }));
      await send('Page.navigate', { url });
      await Promise.race([loaded, sleep(30000)]);
    };
    await send('Page.enable');
    try {
      return await fn({ send, evaluate, navigate });
    } finally {
      ws.close();
    }
  } finally {
    proc.kill();
  }
}

// Shrinks story pages that would not fit one A4 page (in steps), and figure frames on evidence
// pages that would overflow. Runs in the page with print styles at the printable width.
const FIT_SCRIPT = `(() => {
  const pxPerMm = 96 / 25.4;
  const limit = 267 * pxPerMm - 2;
  const fits = (el) => el.scrollHeight <= limit;
  const report = { tightened: [], shrunk: [], overflowing: [] };
  for (const s of document.querySelectorAll('.story-page')) {
    let level = 0;
    while (!fits(s) && level < 3) s.classList.add('fit-' + ++level);
    if (level) report.tightened.push(s.id + ' (step ' + level + ')');
    if (!fits(s)) report.overflowing.push(s.id + ': ' + Math.round(s.scrollHeight / pxPerMm) + ' mm');
  }
  for (const s of document.querySelectorAll('.evidence-page')) {
    let n = 0;
    while (!fits(s) && n < 12) {
      for (const f of s.querySelectorAll('.frame')) f.style.height = (parseFloat(f.style.height) * 0.95).toFixed(1) + 'mm';
      n++;
    }
    const name = s.querySelector('.badge').textContent;
    if (n) report.shrunk.push(name + ' (' + n + ' steps)');
    if (!fits(s)) report.overflowing.push(name + ' evidence: ' + Math.round(s.scrollHeight / pxPerMm) + ' mm');
  }
  for (const s of document.querySelectorAll('.sheet:not(.story-page):not(.evidence-page)')) {
    if (!['glance', 'index'].includes(s.id) && !fits(s)) report.overflowing.push(s.id + ': ' + Math.round(s.scrollHeight / pxPerMm) + ' mm');
  }
  return report;
})()`;

async function printPdf(browser, html) {
  const htmlPath = path.join(CACHE, 'portfolio.html');
  fs.writeFileSync(htmlPath, html);
  await browser.navigate(pathToFileURL(htmlPath).href);
  const ready = await browser.evaluate(`document.fonts.ready
    .then(() => Promise.all([...document.images].map((i) => i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; }))))
    .then(() => ({ font: document.fonts.check('700 20px Montserrat'), broken: [...document.images].filter((i) => !i.naturalWidth).map((i) => i.getAttribute('src')) }))`);
  if (ready.broken.length) throw new Error(`Images failed to load: ${ready.broken.join(', ')}`);
  await browser.send('Emulation.setEmulatedMedia', { media: 'print' });
  await browser.send('Emulation.setDeviceMetricsOverride', { width: 680, height: 1000, deviceScaleFactor: 1, mobile: false });
  const fit = await browser.evaluate(FIT_SCRIPT);
  await browser.send('Emulation.clearDeviceMetricsOverride');
  await browser.send('Emulation.setEmulatedMedia', { media: '' });
  const { data } = await browser.send('Page.printToPDF', {
    preferCSSPageSize: true, printBackground: true, generateTaggedPDF: true, generateDocumentOutline: true,
  });
  return { bytes: Buffer.from(data, 'base64'), font: ready.font, fit };
}

// ------------------------------------------------------------------ PDF outline → page numbers
function namedDestinations(doc) {
  const map = new Map();
  const text = (o) => (typeof o?.decodeText === 'function' ? o.decodeText() : String(o));
  const target = (v) => (v instanceof PDFDict ? v.lookup(PDFName.of('D')) : v);
  const old = doc.catalog.lookupMaybe(PDFName.of('Dests'), PDFDict);
  if (old) for (const [k] of old.entries()) map.set(text(k), target(old.lookup(k)));
  const walk = (node) => {
    const names = node.lookupMaybe(PDFName.of('Names'), PDFArray);
    if (names) for (let i = 0; i + 1 < names.size(); i += 2) map.set(text(names.lookup(i)), target(names.lookup(i + 1)));
    const kids = node.lookupMaybe(PDFName.of('Kids'), PDFArray);
    if (kids) for (let i = 0; i < kids.size(); i++) walk(kids.lookup(i, PDFDict));
  };
  const tree = doc.catalog.lookupMaybe(PDFName.of('Names'), PDFDict)?.lookupMaybe(PDFName.of('Dests'), PDFDict);
  if (tree) walk(tree);
  return map;
}

async function readOutline(bytes) {
  const doc = await PDFDocument.load(bytes, { updateMetadata: false });
  const refs = doc.getPages().map((p) => p.ref);
  const pageOf = (ref) => refs.findIndex((r) => r.objectNumber === ref.objectNumber && r.generationNumber === ref.generationNumber) + 1;
  const named = namedDestinations(doc);
  const items = [];
  const visit = (parent) => {
    let node = parent.lookupMaybe(PDFName.of('First'), PDFDict);
    while (node) {
      let dest = node.lookup(PDFName.of('Dest')) ?? node.lookupMaybe(PDFName.of('A'), PDFDict)?.lookup(PDFName.of('D'));
      if (dest && !(dest instanceof PDFArray)) dest = named.get(typeof dest.decodeText === 'function' ? dest.decodeText() : String(dest));
      const first = dest instanceof PDFArray ? dest.get(0) : null;
      const title = node.lookup(PDFName.of('Title'));
      items.push({
        title: (typeof title?.decodeText === 'function' ? title.decodeText() : '').replace(/\s+/g, ' ').trim(),
        page: first instanceof PDFRef ? pageOf(first) : null,
      });
      visit(node);
      node = node.lookupMaybe(PDFName.of('Next'), PDFDict);
    }
  };
  const root = doc.catalog.lookupMaybe(PDFName.of('Outlines'), PDFDict);
  if (root) visit(root);
  return { items, pageCount: refs.length };
}

function mapPages(items, projects, figures, problemSolving) {
  const at = (pred) => items.find((o) => pred(o.title))?.page ?? null;
  const map = {
    profile: at((t) => t === 'Profile'),
    glance: at((t) => t === 'Portfolio at a glance'),
    about: at((t) => t === 'About the evidence'),
    further: at((t) => t === 'Further projects'),
    index: at((t) => t === 'Evidence index'),
    together: at((t) => t === 'Working together'),
  };
  projects.forEach((p, i) => {
    const no = String(i + 1).padStart(2, '0');
    if (figures[p.id]) map[`cs-${no}`] = at((t) => t.startsWith(`${no} `));
  });
  if (!projects.some((p) => !figures[p.id])) delete map.further;
  if (problemSolving.cases.length) map['problem-solving'] = at((t) => t === problemSolving.content.title);
  return map;
}

// ------------------------------------------------------------------ main
const content = await loadContent();
const { figures, videos } = prepareFigures(content.projects);
const html = (pageMap) =>
  renderHtml({ content, figures, videos, pageMap, edition: EDITION, logo: '../assets/logo.png' });

await withBrowser(async (browser) => {
  const first = await printPdf(browser, html({}));
  if (!first.font) console.warn('Warning: the Montserrat web font did not load (offline?); headings use Segoe UI instead.');
  const firstOutline = await readOutline(first.bytes);
  const pageMap = mapPages(firstOutline.items, content.projects, figures, content.problemSolving);
  const unmapped = Object.entries(pageMap).filter(([, v]) => !v).map(([k]) => k);
  if (unmapped.length) throw new Error(`Could not find these sections in the PDF bookmarks: ${unmapped.join(', ')}`);

  const second = await printPdf(browser, html(pageMap));
  const check = mapPages((await readOutline(second.bytes)).items, content.projects, figures, content.problemSolving);
  const moved = Object.keys(pageMap).filter((k) => pageMap[k] !== check[k]);
  if (moved.length) throw new Error(`Page numbers changed between passes for: ${moved.join(', ')}`);

  const doc = await PDFDocument.load(second.bytes, { updateMetadata: false });
  const owner = content.site.owner.name;
  doc.setTitle(`${owner} — Project Portfolio & Work Evidence`, { showInWindowTitleBar: true });
  doc.setAuthor(owner);
  doc.setSubject('CAD and engineering automation case studies with screenshots and demo-video evidence');
  doc.setKeywords(['Python', 'computational geometry', 'DXF/DWG generation', 'engineering validation', 'Revit API', 'Tekla Open API', 'AutoCAD .NET', 'BIM automation', 'OpenBIM', 'IFC', 'construction software', 'Portfolio']);
  doc.setCreator(`${owner} portfolio (scripts/portfolio-pdf)`);
  doc.setProducer('Chrome + pdf-lib');
  doc.setCreationDate(new Date());
  doc.setModificationDate(new Date());
  doc.setLanguage('en');
  const bytes = await doc.save();
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, bytes);

  const figureCount = Object.values(figures).reduce((n, f) => n + f.length, 0);
  console.log(`Wrote ${path.relative(ROOT, OUT)} — ${firstOutline.pageCount} pages, ${(bytes.length / 1048576).toFixed(1)} MB`);
  console.log(`${content.projects.length} case studies (${Object.keys(figures).length} with evidence), ${figureCount} figures, ${Object.keys(videos).length} videos`);
  if (second.fit.tightened.length) console.log(`Story pages tightened to fit: ${second.fit.tightened.join(', ')}`);
  if (second.fit.shrunk.length) console.log(`Evidence figures shrunk to fit: ${second.fit.shrunk.join(', ')}`);
  if (second.fit.overflowing.length) console.warn(`Warning: still longer than one page: ${second.fit.overflowing.join('; ')}`);
  fs.writeFileSync(path.join(CACHE, 'page-map.json'), JSON.stringify(pageMap, null, 1));
});
