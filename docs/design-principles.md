# Portfolio UI/UX Design Principles

These principles govern every visual and interaction decision for Md Jakir Ali’s portfolio. The product language is **Autodesk Construction Cloud–inspired**: professional, compact, tool-like — not a generic marketing landing page.

---

## 1. Product identity first

- Treat the site as a **BIM / CAD automation workstation**, not a brochure.
- Keep the Autodesk chrome (dark ribbon, canvas, panels, 2px radius, blue accent).
- Brand signal in the chrome: name + role must stay visible in the header; the hero name is the primary identity on the home first viewport.
- Do **not** drift into purple gradients, glassmorphism, Inter/Roboto defaults, or decorative glow.

## 2. One job per surface

| Surface | Single job |
| --- | --- |
| Hero | Who I am + one proof line + one CTA |
| Projects | Find and open a case study |
| Architecture | How systems connect |
| Process | How engagement runs |
| About / trust | Why hire / how to contact |
| Case study detail | Understand one project end-to-end |

If a block needs two headlines, it is two blocks.

## 3. Hierarchy over decoration

1. **Primary** — Name / section title / project title  
2. **Secondary** — One supporting sentence  
3. **Tertiary** — Body, metrics, lists  

Use type scale, weight, muted color, and spacing — not extra borders, badges, or chips. Prefer removing chrome over adding it.

## 4. Spacing rhythm

Use a **4px base** (multiples of 4/8):

| Token | Value | Use |
| --- | --- | --- |
| `--space-1` | 4px | Tight inline gaps |
| `--space-2` | 8px | Icon + label |
| `--space-3` | 12px | Compact stacks |
| `--space-4` | 16px | Panel padding (default) |
| `--space-5` | 24px | Section inner gaps |
| `--space-6` | 32px | Between major blocks |
| `--space-7` | 48px | Section breathing room |

Sections share one horizontal max-width (`max-w-7xl`) and consistent side padding.

## 5. Clarity & readability

- Body copy ≥ **14px**; captions/meta ≥ **12px**.
- Line length ≈ **55–75ch** for prose; full width OK for dense tool UI (tables, grids).
- Contrast: text on canvas/panel must meet **WCAG AA** (≈ 4.5:1 for body).
- Prefer plain language; cut repeated hero paragraphs to one short bio + one proof line.

## 6. Interaction affordance

- Interactive elements look interactive: pointer, hover, focus-visible ring (`--adsk-blue`).
- Minimum hit target **32×32px** (prefer 36–40px for primary controls).
- Buttons: primary (filled blue) for the one main action; secondary (outline) for alternatives; never two primaries in one group.
- Links in body text are underlined or accent-colored; navigation uses ribbon tabs.

## 7. Feedback & state

Every control has: **default · hover · focus-visible · active/disabled**.  
Loading, empty, and error states for search/pagination/project lists must be explicit (message + next action).

## 8. Motion with purpose

- Prefer **150–250ms** ease for hover/focus; **200–350ms** for section enter.
- Use motion for hierarchy (subtle fade/slide of sections, card lift 1px) — not continuous decoration.
- Respect `prefers-reduced-motion: reduce` (instant or opacity-only).

## 9. Accessibility is non-negotiable

- Skip link to `#main-content`.
- Semantic landmarks: `header`, `nav`, `main`, `footer`.
- Focus order follows visual order; no positive `tabindex` traps.
- Images have meaningful `alt`; decorative icons `aria-hidden`.
- Do not rely on color alone for status (pair with text/icon).

## 10. Responsive behavior

| Breakpoint | Behavior |
| --- | --- |
| &lt; 640px | Single column; ribbon scrolls horizontally if needed; stacks over grids |
| 640–1024px | 2-column cards where useful |
| ≥ 1024px | Full workstation layout (12-col grids, side-by-side detail) |

No horizontal page scroll. Touch-friendly controls on mobile.

## 11. Content density

- **Tool panels** (search, filters, code): dense is OK.  
- **Narrative** (hero, about, process): give whitespace.  
- Avoid nested panels when one panel + a clear heading works.  
- Cards are for **browse/select** interactions (project grid). Case study detail uses structured sections, not card stacks for every paragraph.

## 12. Consistency checklist (before shipping UI)

- [ ] Same section shell (max-width, padding, header pattern)  
- [ ] Same button/input classes (`adsk-btn-*`, `adsk-input`)  
- [ ] Focus ring visible on keyboard  
- [ ] One primary CTA per viewport/section  
- [ ] Reduced-motion respected  
- [ ] Mobile: no clipped text, no tiny hit targets  

---

## Design tokens (source of truth)

Defined in `src/styles/theme.css` and `src/styles/fonts.css`:

- Color: Autodesk blue `#0696d7`, chrome dark `#222`, canvas `#ececec`, panel `#fff`
- Radius: `2px` (product UI, not “pill” marketing)
- Type: Segoe UI / Artifakt Element stack (AEC-familiar, not Inter)

When in doubt: **make it clearer and quieter**, not louder.
