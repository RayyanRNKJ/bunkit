# BunkIt PRD

Dec 12, 2026 · @Rayyan Rasheed

## Overview

BunkIt is a single-page web app that tells a college student, per subject, how many classes they can safely skip or how many they must attend to get back above their attendance target.

**Tagline:** Know how many classes you can bunk.

**Problem.** Colleges require a minimum attendance (usually 75%). Students do this math by hand before every bunk, and get it wrong in both directions: they fall short and lose exam eligibility, or they attend classes they could have skipped.

**Goals for v1**

- Give an instant, correct answer from two numbers: classes attended and classes held.
- Make daily updates a single tap (Attended or Bunked).
- Remember every subject on the device, with no login and no server.
- Ship as one HTML file that opens in any modern browser, on phone or laptop.

## Users and use cases

The user is a college student tracking 5 to 8 subjects in a semester, mostly on a phone.

| Use case | When | What the student does |
| --- | --- | --- |
| First setup | Start of tracking | Adds a subject name, attended count and total count |
| Daily update | After each class | Taps Attended or Bunked on that subject |
| Before bunking | Planning a day off | Checks how many classes can be skipped, or previews "what if I bunk 2" |
| Catching up | Below target | Sees how many classes in a row must be attended |
| Fix a mistake | Wrong tap | Taps Undo, or edits the numbers directly |

## Calculation rules

All results come from three inputs: A = classes attended, T = classes held, t = target as a fraction (default 0.75).

```latex
\text{Attendance} = \frac{A}{T} \times 100
```

If A / T is at or above t, the student is in the **safe zone** and can bunk this many upcoming classes in a row and still be at or above target:

```latex
\text{Can bunk} = \left\lfloor \frac{A}{t} - T \right\rfloor
```

If A / T is below t, the student is **below target** and must attend this many upcoming classes in a row to reach it:

```latex
\text{Must attend} = \left\lceil \frac{t \cdot T - A}{1 - t} \right\rceil
```

**Worked examples at 75%**

| Attended | Held | Attendance | Result |
| --- | --- | --- | --- |
| 30 | 36 | 83.3% | Safe, can bunk 4 |
| 27 | 36 | 75.0% | Safe, can bunk 0 |
| 20 | 30 | 66.7% | Below, must attend 10 |

**What-if preview.** For a chosen number n (1 to 10), the app shows the percentage after bunking n more classes, A / (T + n), and after attending n more, (A + n) / (T + n).

Percentages display to one decimal place. Status uses the unrounded value, so 74.96% counts as below 75%.

## V1 features

V1 has eight features. One subject is on screen at a time; every subject is saved.

| # | Feature | Requirement |
| --- | --- | --- |
| F1 | Subject input | Fields for subject name (optional), classes attended and classes held. Whole numbers only. |
| F2 | Result | Shows attendance %, a Safe or Below target status, and either "You can bunk N" or "Attend the next N". Updates as the student types. |
| F3 | Custom target | Target defaults to 75%. Student can set any whole number from 1 to 100. Stored per subject. |
| F4 | Attended and Bunked buttons | Attended adds 1 to both counts. Bunked adds 1 to held only. Result updates instantly. |
| F5 | Undo | Reverses the last Attended or Bunked tap on the current subject. Keeps at least the last 10 taps. |
| F6 | What-if preview | Student picks n (1 to 10) and sees the % after bunking n and after attending n. |
| F7 | Subject picker | Shows saved subjects (tabs or dropdown). "Add another subject" starts a blank one. Switching keeps all data. |
| F8 | Reset and delete | Reset sets a subject's counts to 0. Delete removes it. Both ask for confirmation. |

**Saving.** All subjects save to the browser's localStorage on every change. Nothing leaves the device. Clearing browser data erases them.

**Subjects without a name** are labelled "Subject 1", "Subject 2" and so on.

## Edge cases

| Case | Behaviour |
| --- | --- |
| Held is 0 | No percentage. Prompt: "Enter classes held to see your attendance." |
| Attended is more than held | Inline error: "Attended can't be more than classes held." No result. |
| Empty, negative or decimal input | Not accepted. Field shows a hint. |
| Exactly at target | Safe, "You can bunk 0". Copy warns the next bunk drops them below. |
| Target is 100% and below it | Cannot be reached by attending. Message says so instead of a number. |
| Very large must-attend number | Shown as is, with a note that it may exceed classes left this semester. |
| localStorage unavailable (private mode) | App still calculates. A small banner says data won't be saved. |

## Out of scope for v1

- Login or user accounts
- Cloud sync or backup across devices
- Timetable or class schedule
- Reminders and notifications
- Multiple semesters or history archive
- All-subjects overview dashboard (one subject on screen at a time)

## Success criteria and open questions

**V1 is done when:**

- [ ] Results match the formulas above for every worked example and edge case.
- [ ] A daily update takes one tap and the result changes instantly.
- [ ] Subjects survive a page refresh and a browser restart.
- [ ] The whole app is one HTML file that works offline once opened.
- [ ] It is usable on a 360 px wide phone screen.

**Open questions** (to settle in the design and TRD steps)

- Subject picker style: tabs or a dropdown.
- Range for the what-if number: is 1 to 10 enough.
