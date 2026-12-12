<div align="center">

# BunkIt

**Know how many classes you can bunk.**

A tiny, offline-friendly attendance planner for college students.<br>
Type two numbers, and BunkIt tells you how many classes you can safely skip, or how many you need to attend to get back above 75%.

[**Live demo**](https://bunkit-dun.vercel.app) · [Report a bug](https://github.com/RayyanRNKJ/bunkit/issues/new?labels=bug) · [Request a feature](https://github.com/RayyanRNKJ/bunkit/issues/new?labels=enhancement)

![No dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)
![No build step](https://img.shields.io/badge/build-none-blue)
![License: MIT](https://img.shields.io/badge/license-MIT-yellow)

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-rayyanrnkj-0A0A0A?logo=buymeacoffee&logoColor=white)](https://buymeacoffee.com/rayyanrnkj)

<img src="docs/screenshots/mobile-safe.png" width="240" alt="BunkIt on a phone: Maths at 30 of 36 attended, Safe, 4 classes you can bunk">
<img src="docs/screenshots/mobile-below.png" width="240" alt="BunkIt on a phone: Physics at 20 of 30 attended, Below target, attend the next 10">
<img src="docs/screenshots/mobile-dark.png" width="240" alt="BunkIt in dark mode">

</div>

## Table of contents

- [Why BunkIt](#why-bunkit)
- [Features](#features)
- [How the math works](#how-the-math-works)
- [Getting started](#getting-started)
- [Running the tests](#running-the-tests)
- [Deploying](#deploying)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Documentation](#documentation)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)

## Why BunkIt

Most colleges require at least 75% attendance to sit exams. Students do this math by hand before every bunk and get it wrong both ways: they drop below the line and lose eligibility, or they sit through classes they could have skipped. BunkIt gives the exact answer instantly, per subject, and remembers your numbers so a daily update is one tap.

## Features

- **Instant answer.** Enter classes attended and classes held. BunkIt shows your attendance %, a **Safe** or **Below target** status, and one big number: classes you can bunk, or classes you must attend in a row.
- **One-tap updates.** **Attended** adds one to both counts; **Bunked** adds one to held only.
- **Undo.** Reverse your last Attended or Bunked taps (up to 20 in a row).
- **What-if preview.** Pick *n* from 1 to 10 and see your % after bunking *n* or attending *n* more.
- **Multiple subjects.** Save every subject, switch between them with chips, and add a new one with **+**.
- **Custom target.** 75% by default, editable per subject (any whole number from 1 to 100).
- **Light and dark mode.** Follows your system, with a manual toggle.
- **Private by design.** No account, no server, no tracking. Everything stays in your browser's `localStorage`.
- **Works everywhere.** Responsive layout for phones and laptops that also honours reduced-motion settings.

<img src="docs/screenshots/desktop.png" alt="BunkIt on desktop: inputs and Attended/Bunked buttons on the left, result and What-if cards on the right">

## How the math works

Let **A** = classes attended, **T** = classes held, and **t** = target as a fraction (0.75 by default).

$$\text{Attendance} = \frac{A}{T} \times 100$$

**If you're at or above target** (A / T ≥ t), the number of upcoming classes you can bunk in a row and still stay at or above target is:

$$\text{Can bunk} = \left\lfloor \frac{A}{t} - T \right\rfloor$$

**If you're below target**, the number of upcoming classes you must attend in a row to get back to target is:

$$\text{Must attend} = \left\lceil \frac{t \cdot T - A}{1 - t} \right\rceil$$

**What-if** for *n* more classes: bunking gives A / (T + n), attending gives (A + n) / (T + n).

### Worked examples at 75%

| Attended | Held | Attendance | Result |
| ---: | ---: | ---: | --- |
| 30 | 36 | 83.3% | Safe, can bunk **4** |
| 27 | 36 | 75.0% | Safe, can bunk **0** (right on the line) |
| 20 | 30 | 66.7% | Below, must attend **10** |

**Precision.** The code uses integer math (100·A ≥ p·T, where p is the target percent) so results never suffer from floating-point rounding. Percentages are *displayed* to one decimal, but status uses the exact value, so 74.96% counts as below 75%. A 100% target with any missed class is reported as unreachable.

## Getting started

There is nothing to install. You only need a modern browser (latest Chrome, Safari, Firefox or Edge).

```bash
git clone https://github.com/RayyanRNKJ/bunkit.git
cd bunkit
```

Then open `index.html` in your browser, or serve the folder if you prefer a local URL:

```bash
npx serve .            # or: python3 -m http.server 8000
```

## Running the tests

The calculation logic lives in its own `<script id="bunkit-logic">` block inside `index.html`. `test.js` extracts that block and checks it against the worked examples, edge cases, and a brute-force simulation across many inputs and targets. You need any recent version of [Node.js](https://nodejs.org).

```bash
node test.js
# 22699 passed, 0 failed
```

## Deploying

BunkIt is a static site, so any static host works. On [Vercel](https://vercel.com): import the repo, choose framework preset **Other**, leave the build command empty, and use the repo root as the output directory. Every push to `main` deploys.

## Tech stack

| Layer | Choice |
| --- | --- |
| App | One `index.html`: semantic HTML, CSS, vanilla JavaScript |
| Dependencies | None. No framework, no bundler, no build step |
| Fonts | [JetBrains Mono](https://www.jetbrains.com/lp/mono/) and [Inter](https://rsms.me/inter/) via Google Fonts, with system fallbacks |
| Storage | `localStorage`, key `bunkit:v1` ([schema](docs/05-data-schema.md)) |
| Tests | Plain Node.js script, no test framework |
| Hosting | Vercel (static) |
| Design | [Figma file](https://www.figma.com/design/DYDpJVzv9auoiwLOg1e4SO/Attendance-Calculator?node-id=0-1), page "BunkIt v1" |

## Project structure

```text
bunkit/
├── index.html          # The whole app: markup, styles, logic and UI script
├── test.js             # Logic tests: node test.js
├── docs/
│   ├── 01-prd.md                 # Product requirements
│   ├── 02-trd.md                 # Technical requirements
│   ├── 03-ui-ux-design.md        # UI/UX and design brief
│   ├── 04-app-flow.md            # Screens, states and flows
│   ├── 05-data-schema.md         # localStorage data shape
│   ├── 06-implementation-plan.md # Milestones
│   └── screenshots/              # Images used in this README
├── CONTRIBUTING.md
├── LICENSE
└── README.md
```

Inside `index.html`, the `bunkit-logic` script holds pure calculation functions (no DOM, no storage), and the `bunkit-app` script handles storage, rendering and events.

## Documentation

The planning documents in [`/docs`](docs) explain what BunkIt does and why:

1. [PRD](docs/01-prd.md): problem, users, calculation rules, v1 features
2. [TRD](docs/02-trd.md): architecture, browser support, constraints
3. [UI/UX design](docs/03-ui-ux-design.md): visual style, colours, type, motion
4. [App flow](docs/04-app-flow.md): screens, states and edge cases
5. [Data schema](docs/05-data-schema.md): what is stored and how it's validated
6. [Implementation plan](docs/06-implementation-plan.md): milestones and testing

## Roadmap

Out of scope for v1, and good candidates for future versions:

- [ ] Installable PWA with offline support
- [ ] Export and import of saved data
- [ ] Timetable-based planning
- [ ] Reminders and notifications
- [ ] Multiple semesters

Have another idea? [Open a feature request](https://github.com/RayyanRNKJ/bunkit/issues/new?labels=enhancement).

## Contributing

Contributions are welcome, from typo fixes to new features. Please read [CONTRIBUTING.md](CONTRIBUTING.md) first. In short:

1. Fork the repo and create a branch from `main`.
2. Make your change in `index.html` (keep it dependency-free).
3. Run `node test.js` and check the app in a browser, in light and dark mode, on a narrow and a wide window.
4. Open a pull request describing what changed and why, with a screenshot for UI changes.

## License

BunkIt is released under the [MIT License](LICENSE).

---

<div align="center">
Made for students who'd rather be anywhere but the 8 AM lecture.
</div>
