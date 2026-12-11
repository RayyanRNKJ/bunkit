# BunkIt

**Know how many classes you can bunk.**

BunkIt is a single-file attendance planner for college students. Enter how many classes you attended and how many were held, and it tells you how many you can safely skip, or how many you must attend in a row to get back above your target (75% by default).

## How it works

- `index.html` is the whole app: HTML, CSS and plain JavaScript, no libraries and no build step.
- Data is saved in your browser's `localStorage` (key `bunkit:v1`) on this device only. Clearing browser data erases it.
- `test.js` checks the calculation logic: `node test.js`.

## Run locally

Open `index.html` in a browser. That's it.

## Deploy (Vercel)

Import this repo on Vercel with framework preset **Other**, no build command, and the repo root as the output directory. Every push to `main` deploys.

## Docs

Planning documents live in [`/docs`](docs):

1. [PRD](docs/01-prd.md)
2. [TRD](docs/02-trd.md)
3. [UI/UX design and design brief](docs/03-ui-ux-design.md)
4. [App flow](docs/04-app-flow.md)
5. [Data schema](docs/05-data-schema.md)
6. [Implementation plan](docs/06-implementation-plan.md)

Design: [Figma file](https://www.figma.com/design/DYDpJVzv9auoiwLOg1e4SO/Attendance-Calculator?node-id=0-1), page "BunkIt v1".
