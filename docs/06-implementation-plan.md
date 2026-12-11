# BunkIt implementation plan

Dec 12, 2026 · @Rayyan Rasheed

BunkIt is built in four milestones after the Figma design is approved, each shipped as its own pull request with a Vercel preview link for Rayyan to try on a phone. No website code is written before that approval.

## Roadmap

_Diagram: BunkIt roadmap · approval gate, then 5 milestones. See the [original doc](https://claude.ai/artifact/U8FGroLPwbd5Lu2bT6Zh2V)._

Planning is done. The Figma design comes next, and Rayyan's approval of it is the gate for every code milestone.

## Milestones

| # | Milestone | Pull request delivers | Done when |
| --- | --- | --- | --- |
| M0 | Repo setup | Private repo `bunkit`, README, `/docs` with all six planning docs as Markdown, a placeholder `index.html` | Rayyan has imported the repo on Vercel and the placeholder is live |
| M1 | Logic and tests | Calculation functions in their own `<script>` block, `test.js` covering every PRD example and edge case | `node test.js` passes; logic matches the PRD tables |
| M2 | Layout | Main screen built from the approved Figma frames, light mode, mobile and desktop, static sample data | Preview matches Figma at 360 px and 1440 px |
| M3 | Features | Inputs, live result, subjects and chips, add sheet, Attended/Bunked, undo bar, what-if, target, ⋮ menu, localStorage | Every flow in the app flow doc works and survives a refresh |
| M4 | Dark mode and polish | Dark theme and toggle, motion, reduced motion, focus states, storage banner, all result states, final QA | Manual checklist in the TRD passes on Chrome and Safari |

Each PR targets `main` and gets a Vercel preview link. Merging M4 makes v1 live.

## Task checklist

**Figma (before any code)**

- [ ] Style sheet: colour tokens (light and dark), type styles, components
- [ ] 12 mobile and 6 desktop frames from the UI/UX doc, including the yellow-safe variant
- [ ] Rayyan approves the frames

**M0 Repo setup**

- [ ] Create private repo `bunkit`, add README and `/docs`
- [ ] Placeholder `index.html`
- [ ] Rayyan imports the repo on Vercel (preset "Other", no build)

**M1 Logic and tests**

- [ ] `validate`, `percent`, `canBunk`, `mustAttend`, `whatIf`, `status`
- [ ] Floating-point nudge at floor and ceil
- [ ] `test.js` with all PRD examples and edge cases

**M2 Layout**

- [ ] CSS tokens, fonts with fallbacks
- [ ] Header, chips, input card, result card, buttons, what-if card
- [ ] Mobile and desktop layouts match Figma

**M3 Features**

- [ ] State object, load and save per the data schema
- [ ] Live result with all 7 states
- [ ] Add sheet, switch, rename, reset, delete with confirm
- [ ] Attended and Bunked, undo bar with 20-tap history
- [ ] What-if stepper and target pill
- [ ] Reopen last viewed subject

**M4 Dark mode and polish**

- [ ] Dark tokens, system default, toggle, no flash on load
- [ ] Press, pop and slide motion; reduced-motion support
- [ ] Focus rings, `aria-live` result, 44 px tap targets
- [ ] Private-mode banner
- [ ] Run the TRD manual checklist, fix issues, merge to go live

## Risks

| Risk | Effect | Handling |
| --- | --- | --- |
| Student clears browser data | All subjects lost | Noted in the README; backup export planned for v2 |
| Off-by-one at the exact target | Wrong "can bunk" count | Integer-safe comparison and boundary tests in M1 |
| Google Fonts blocked or slow | Different look | System font fallbacks, `display=swap` |
| Safari private mode blocks storage | Data not saved | Banner, app still works in memory |
| Design changes after approval | Rework in M2 to M4 | Changes go back to Figma first, then code |
