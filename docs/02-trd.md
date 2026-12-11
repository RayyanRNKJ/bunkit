# BunkIt TRD

Dec 12, 2026 · @Rayyan Rasheed

## Stack and constraints

BunkIt v1 is one `index.html` file with inline CSS and plain JavaScript, no libraries and no build step. It implements the [BunkIt PRD](https://claude.ai/artifact/XRsLZzdvfVy4bPBAcpbEJw).

| Area | Decision |
| --- | --- |
| Languages | HTML5, CSS3, JavaScript (ES2020) |
| Libraries | None |
| Build | None. The file in the repo is the file that ships. |
| Data | Browser localStorage, on the device only |
| Network | Only for Google Fonts. Everything else works offline. |
| App type | Plain web page in v1. PWA (installable) planned for v2. |
| Target size | Under 50 KB for the HTML file |

## Architecture

The app has three parts inside `index.html` and one outside it: the page, the app state, the calculation functions, and the browser's localStorage.

_Diagram: BunkIt architecture · one file, four parts. See the [original doc](https://claude.ai/artifact/7Grywbd7DdUuFfPSs6FNGb)._

Every tap or keystroke updates the state. The state asks the calculation functions for results, re-renders the page, and saves itself to localStorage. On open, the state loads from localStorage first.

## Calculation module

All math lives in pure functions with no access to the page or storage, so it can be tested on its own. Inputs: attended A, held T, target t as a fraction (0.75 for 75%).

| Function | Returns | Rule |
| --- | --- | --- |
| `validate(A, T, t)` | `ok` or an error code | A and T are whole numbers ≥ 0, A ≤ T, t from 0.01 to 1 |
| `percent(A, T)` | number or `null` | `null` when T is 0, else A / T × 100 |
| `canBunk(A, T, t)` | whole number ≥ 0 | floor(A / t − T) |
| `mustAttend(A, T, t)` | whole number, or `Infinity` | ceil((t × T − A) / (1 − t)); `Infinity` when t is 1 and A < T |
| `whatIf(A, T, n)` | `{ bunk, attend }` | A / (T + n) and (A + n) / (T + n), as % |
| `status(A, T, t)` | `safe` or `below` | Compares A ≥ t × T, so no rounding error at the boundary |

**Floating point.** The safe check uses A ≥ t × T instead of comparing rounded percentages. Results are nudged by 1e-9 before floor and ceil, so 27 / 0.75 − 36 gives 0, not −1.

**Display.** Percentages show one decimal place (`toFixed(1)`). Counts show as whole numbers.

## Storage

All data is one JSON object in localStorage under a single versioned key, written after every change. The exact fields are defined in the data schema document, which comes later.

- **Key:** `bunkit:v1`. The version suffix lets v2 migrate old data instead of breaking it.
- **Load:** on page open, read and `JSON.parse` the key. Missing or invalid data starts the app empty. Invalid data is not deleted, so it can be recovered.
- **Save:** after each change, `JSON.stringify` the whole state and write it. Data is a few KB, so no batching is needed.
- **Fallback:** if localStorage throws (Safari private mode, storage full, blocked), the app keeps working in memory and shows a banner: "Your data won't be saved on this browser."
- **Privacy:** no network calls carry user data. There is no analytics in v1.

## Styling, fonts and browser support

**Design tokens** come from the BunkIt design kit and live as CSS custom properties at the top of the file.

| Token | Value |
| --- | --- |
| `--bg` | #FFFFFF |
| `--text` / `--primary` | #111111 |
| `--accent` | #FF5B3E |
| `--surface` | #FFD84D |
| `--border` | #DEDEDE |

**Fonts.** JetBrains Mono for headlines and numbers, Inter for body text, both from Google Fonts with `display=swap`. Fallback stacks: `ui-monospace, Menlo, Consolas, monospace` and `system-ui, -apple-system, Segoe UI, Roboto, sans-serif`. If fonts fail to load, the app still renders in system fonts.

**Layout.** Mobile first, one column, readable from 360 px wide. Max content width about 480 px, centred on desktop.

**Accessibility.** Inputs use `inputmode="numeric"` and real labels. Buttons are at least 44 px tall. Status is shown with words, not colour alone. Results sit in an `aria-live` region so screen readers announce changes.

**Light and dark mode.** Tokens have light and dark values (see the UI/UX design doc). The theme follows `prefers-color-scheme` until the student taps the sun/moon toggle; that choice is saved in localStorage and wins from then on. The theme is set on `<html data-theme>` before first paint to avoid a flash.

**Browsers.** Latest Chrome, Safari, Firefox and Edge, on phone and desktop. No polyfills.

## Hosting and deployment

The code lives in a new private GitHub repo, `bunkit`, in Rayyan's account, and Vercel deploys it automatically on every push to `main`.

1. Claude creates the repo and pushes `index.html` (plus a README and the logic test).
2. Rayyan imports the repo on Vercel once: Framework preset "Other", no build command, output directory = repo root.
3. Each push to `main` deploys to production. Pull requests get Vercel preview links.

No environment variables, server functions or database are needed.

## Testing

**Logic tests.** A small Node script (`test.js`, no test framework) runs the calculation functions against a fixed table of cases: every PRD worked example, every PRD edge case, and boundary values such as 27/36 at 75%.

**Manual checks** before each release:

- [ ] Phone width (360 px) and desktop width in Chrome and Safari
- [ ] Add, switch, reset and delete subjects
- [ ] Attended, Bunked and Undo update the result instantly
- [ ] Data survives a refresh
- [ ] Private browsing shows the "won't be saved" banner
- [ ] Page still works with fonts blocked

To keep the logic testable from a single HTML file, the calculation functions sit in one clearly marked `<script>` block that the test script extracts and runs.
