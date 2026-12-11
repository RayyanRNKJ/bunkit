# BunkIt UI/UX design and design brief

Dec 12, 2026 · @Rayyan Rasheed

## Design brief

BunkIt should feel like a bold sticker on a student's phone: one glance tells them how many classes they can skip, or how many they must attend.

**Audience.** College students, 17 to 24, checking between classes on a phone, often one-handed. Desktop use is secondary.

**Personality.** Playful, confident, a little cheeky. Neo-brutalist: flat colour blocks, thick black outlines, hard offset shadows, big monospace numbers. Built on the BunkIt design kit (JetBrains Mono, Inter, yellow #FFD84D, accent #FF5B3E).

**Voice.** Short and friendly. "You can bunk 4", "Attend the next 10", "Right on the line, don't skip the next one." No guilt-tripping.

| Do | Don't |
| --- | --- |
| Make the answer the biggest thing on screen | Lead with a percentage or a chart |
| Use solid colour fills and 2 to 3 px black borders | Use gradients, blur or soft drop shadows |
| Pair every colour with a word (Safe, Below) | Rely on colour alone for status |
| Keep the main screen to input, result and two buttons | Show menus, settings or long text up front |
| Give every tap a visible reaction | Add slow or decorative animation |

## Colour

The kit's colours stay as they are in light mode; dark mode swaps the page and ink but keeps the yellow, green and red-orange fills, which always carry black text.

| Token | Light | Dark | Used for |
| --- | --- | --- | --- |
| `bg` | #FFFFFF | #111111 | Page background |
| `ink` | #111111 | #F5F5F5 | Text, borders, shadows on the page |
| `card` | #FFFFFF | #1C1C1C | Input card, menus |
| `surface` | #FFD84D | #FFD84D | Brand blocks, chips, primary buttons |
| `safe` | #3DDC84 | #3DDC84 | Safe result card (new, added to the kit) |
| `below` | #FF5B3E | #FF5B3E | Below-target result card, destructive actions |
| `border-soft` | #DEDEDE | #333333 | Dividers, disabled outlines |
| `on-fill` | #111111 | #111111 | Text and borders on any coloured fill |

**Status pairs.** Safe = green card + "SAFE" label. Below = red-orange card + "BELOW 75%" label. Exactly at target = green card with a warning line.

**Decision.** Green #3DDC84 for Safe was approved in Figma on Dec 12, 2026. The yellow variant was dropped.

**Contrast.** #111111 on #3DDC84, #FFD84D and #FF5B3E all pass WCAG AA for body text.

## Type, borders, shadows and spacing

| Style | Font | Size / line height | Weight | Used for |
| --- | --- | --- | --- | --- |
| Hero number | JetBrains Mono | 96 / 96 px (desktop 128) | 800 | The bunk or attend count |
| Hero label | JetBrains Mono | 18 / 24 px | 700 | "CLASSES YOU CAN BUNK" |
| Title | JetBrains Mono | 28 / 32 px | 800 | App name, card titles |
| Label | JetBrains Mono | 13 / 16 px, uppercase, +4% tracking | 700 | Field labels, chips, status tags |
| Stat | JetBrains Mono | 24 / 28 px | 700 | Percentage, counts |
| Body | Inter | 16 / 24 px | 400 | Helper text, messages |
| Small | Inter | 14 / 20 px | 500 | Hints, errors, banner |

**Borders.** 3 px solid `ink` on cards and buttons, 2 px on inputs and chips. Corner radius 14 px on cards, 10 px on buttons and inputs, full pill on chips.

**Shadows.** Hard, no blur: 5 px 5 px 0 `ink` on cards, 4 px 4 px 0 on buttons. In dark mode the shadow is yellow #FFD84D, so cards still lift off the black page.

**Spacing.** 4 px base. Common steps: 8, 12, 16, 24, 32. Page padding 16 px on mobile, 32 px on desktop. Content column max 480 px.

## Main screen layout

One column, top to bottom: header, subject chips, inputs, result, the two daily buttons, then the what-if card. Reset, rename and delete live in the active chip's ⋮ menu.

_Diagram: Main screen, mobile wireframe · Safe state. See the [original doc](https://claude.ai/artifact/3QQ64imkmuWrW9nDAnHJjv)._

On desktop the same column sits centred at 480 px wide, with the hero number at 128 px. Before any numbers are entered, the result card shows a friendly empty state: "Enter your classes to see how many you can bunk."

## Components

| Component | Look | States |
| --- | --- | --- |
| Header | "BunkIt" in Title style, tagline in Small below, sun/moon toggle at right | Light, dark |
| Subject chip | Pill, 2 px border, label text. Active chip = yellow fill + shadow. "+" chip at the end. Row scrolls sideways. | Default, active, pressed |
| Subject menu (⋮) | Card dropdown with Rename, Edit target, Reset counts, Delete (red-orange) | Open, closed |
| Number input | Label above, 56 px tall box, mono Stat text, numeric keypad | Empty, filled, focus (yellow ring), error (red-orange border + message) |
| Target field | Small pill "Target 75%" that opens a number input | Default, editing |
| Result card | Full-width, green or red-orange fill. Top row: status tag on the left, attendance % on the right (32px mono 800, "Attendance" caption). Then hero number, hero label, then "30 of 36 attended" | Safe, on the line, below, empty, unreachable |
| Attended / Bunked buttons | Two equal buttons side by side, 56 px tall. Attended = black fill, white text. Bunked = white fill, black text. | Default, pressed (shadow gone, shifted 4 px), disabled |
| Undo bar | Small black bar at the bottom: "Marked Bunked · Undo", auto-hides after 5 s | Visible, hidden |
| What-if card | "What if…" title (20px mono 800 on a grey ink-muted block) with a − n + stepper (1 to 10), then two rows: "If you bunk 2 … 78.9%" and "If you attend 2 … 84.2%" (18px label, 24px mono 800 value, divider between) | Default |
| Storage banner | Yellow strip at the top: "Private mode: your data won't be saved." | Visible, dismissed |
| Confirm dialog | Card over a dimmed page, two buttons | Reset, delete |

## Motion and accessibility

Motion is short and physical, and only reacts to the student's own taps.

| Moment | Motion | Timing |
| --- | --- | --- |
| Button or chip press | Moves 4 px down-right into its shadow, shadow shrinks to 0 | 80 ms in, 120 ms out |
| Hero number changes | Scales to 1.12 and back | 180 ms, ease-out |
| Status flips (Safe ↔ Below) | Card colour cross-fades | 200 ms |
| Undo bar | Slides up from the bottom | 160 ms |
| Theme toggle | Colours cross-fade | 200 ms |

With `prefers-reduced-motion`, all movement is off and only colour fades remain.

**Accessibility.** Tap targets at least 44 px. Visible focus ring (3 px yellow outline) for keyboard users. Status always written in words. Result announced through an `aria-live` region. Dark mode follows the system setting until the student uses the toggle; that choice is remembered.

## Figma deliverables

All frames go on a "BunkIt v1" page in the project's Figma file, plus a small style sheet of the colours, type and components above. Each frame is made in light and dark.

| # | Frame | Mobile 360 × 800 | Desktop 1440 × 900 |
| --- | --- | --- | --- |
| 1 | First run (empty) | Yes | Yes |
| 2 | Safe result, green | Yes | Yes |
| 3 | Safe result, yellow variant | Yes | No |
| 4 | Below result | Yes | Yes |
| 5 | Subject menu open | Yes | No |
| 6 | Private-mode banner | Yes | No |

That is 12 mobile and 6 desktop frames, 18 in total. Website code starts only after Rayyan approves these frames.
