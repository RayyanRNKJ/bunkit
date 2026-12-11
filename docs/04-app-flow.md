# BunkIt app flow

Dec 12, 2026 · @Rayyan Rasheed

BunkIt has one main screen; everything else is a sheet, menu or dialog on top of it. The student opens the app, lands on a subject, and gets the answer without any extra step.

## Flow at a glance

_Diagram: BunkIt app flow · open to answer, then daily actions. See the [original doc](https://claude.ai/artifact/BMMPULfPS2uubMG3FDmNFh)._

First-time students land on a blank Subject 1; returning students land on the subject they used last. From the main screen, every action is one tap away and comes back to it.

## Result card states

The result card picks exactly one state from the current subject's numbers, checked in this order.

| # | State | Condition | Card shows |
| --- | --- | --- | --- |
| 1 | Empty | Attended or held is blank | "Enter your classes to see how many you can bunk." |
| 2 | Input error | Attended > held, or not a whole number | Field turns red-orange with the error; card stays empty |
| 3 | Nothing held yet | Held is 0 | "No classes yet. Your attendance starts with the first one." |
| 4 | Safe | A ≥ t × T and can-bunk ≥ 1 | Green, SAFE, "N classes you can bunk" |
| 5 | On the line | A ≥ t × T and can-bunk = 0 | Green, SAFE, "0" plus "Don't skip the next one" |
| 6 | Below | A < t × T and reachable | Red-orange, BELOW 75%, "Attend the next N" |
| 7 | Unreachable | Target 100% and A < T | Red-orange, "100% can't be reached now. Lower the target to plan." |

## Step-by-step flows

**First run**

1. Student opens BunkIt with no saved data.
2. Main screen shows one blank subject chip, "Subject 1", empty inputs and the empty result card.
3. Student types attended, then held. The result appears as they type.
4. The subject saves automatically. No save button.

**Returning**

1. Student opens BunkIt.
2. The subject they viewed last opens, with its result already shown.

**Daily update**

1. After a class, the student taps Attended (+1 attended, +1 held) or Bunked (+1 held).
2. Numbers and result update instantly; the hero number pops.
3. The undo bar slides up: "Marked Attended · Undo". It hides after 5 seconds.

**Undo**

1. Student taps Undo on the bar while it is showing.
2. The last Attended or Bunked tap on this subject is reversed, and the bar shows again so the tap before it can be undone too. Up to 20 taps can be undone in a row.
3. Typed edits are not undoable; they are direct changes.

**Add a subject**

1. Student taps the "+" chip.
2. A small sheet asks for a name (optional) with an Add button.
3. The new chip becomes active with empty inputs. No name = "Subject N".

**Switch subject**

1. Student taps another chip.
2. That subject's numbers and result load. It becomes the "last viewed" subject.

**What-if**

1. Student uses the − / + stepper on the what-if card (1 to 10).
2. The card shows the % after bunking n and after attending n. Nothing is saved.

**Change target**

1. Student taps the "Target 75%" pill and enters a whole number from 1 to 100.
2. The result recalculates. The target is saved for this subject only.

**Subject menu (⋮ on the active chip)**

- Rename: edit the name in a small sheet.
- Reset counts: confirm dialog, then attended and held go to 0 and undo history clears.
- Delete: confirm dialog, then the subject is removed and the chip to its left opens. Deleting the last subject returns to the first-run screen.

**Theme**

1. The app starts in the phone's light or dark setting.
2. Tapping sun/moon switches theme and remembers the choice.

**Storage blocked**

1. If saving fails (for example, private mode), a yellow banner says data won't be saved.
2. Everything else works for that visit. The banner can be dismissed.
