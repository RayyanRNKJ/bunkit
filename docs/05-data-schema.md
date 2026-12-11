# BunkIt data schema

Dec 12, 2026 · @Rayyan Rasheed

BunkIt has no server or database: all data is one JSON document in the browser's localStorage under the key `bunkit:v1`. It holds app settings and a list of subjects, each with its counts, target and the last 20 taps for undo.

## Stored document

This is what `localStorage.getItem("bunkit:v1")` returns for a student with two subjects.

```json
{
  "version": 1,
  "settings": {
    "theme": "system",
    "lastSubjectId": "s_k3f9a2",
    "defaultTarget": 75
  },
  "subjects": [
    {
      "id": "s_k3f9a2",
      "name": "DBMS",
      "attended": 30,
      "held": 36,
      "target": 75,
      "taps": [
        { "type": "attended", "at": "2026-12-10T09:05:12Z" },
        { "type": "bunked", "at": "2026-12-11T09:02:40Z" }
      ],
      "createdAt": "2026-12-01T08:30:00Z",
      "updatedAt": "2026-12-11T09:02:40Z"
    },
    {
      "id": "s_p81xqd",
      "name": "",
      "attended": 20,
      "held": 30,
      "target": 80,
      "taps": [],
      "createdAt": "2026-12-02T10:00:00Z",
      "updatedAt": "2026-12-02T10:00:00Z"
    }
  ]
}
```

The second subject has no name, so the app labels it "Subject 2" by its position. Typical size: under 1 KB per subject.

## Field reference

**Root**

| Field | Type | Rule |
| --- | --- | --- |
| `version` | integer | Always 1 for v1 |
| `settings` | object | See Settings |
| `subjects` | array of Subject | Order = chip order. Can be empty. |

**Settings**

| Field | Type | Default | Rule |
| --- | --- | --- | --- |
| `theme` | `"system"`, `"light"` or `"dark"` | `"system"` | Set by the sun/moon toggle |
| `lastSubjectId` | string or null | null | Id of the subject viewed last; opened on return |
| `defaultTarget` | integer 1 to 100 | 75 | Target given to each new subject |

**Subject**

| Field | Type | Rule |
| --- | --- | --- |
| `id` | string | `s_` + 6 random characters, unique, never reused |
| `name` | string | 0 to 30 characters, trimmed. Empty = shown as "Subject N". |
| `attended` | integer ≥ 0, or null | Must be ≤ `held`. null until the student first enters it. |
| `held` | integer ≥ 0, or null | Classes held so far. null until first entered. |
| `target` | integer 1 to 100 | Percent. Copied from `defaultTarget` at creation. |
| `taps` | array of Tap, max 20 | Newest last. Oldest dropped when a 21st is added. Cleared on reset. |
| `createdAt` | ISO 8601 string | Set once |
| `updatedAt` | ISO 8601 string | Set on every change |

**Tap** (one Attended or Bunked press, kept only for undo)

| Field | Type | Rule |
| --- | --- | --- |
| `type` | `"attended"` or `"bunked"` | Undo of attended: attended − 1, held − 1. Undo of bunked: held − 1. |
| `at` | ISO 8601 string | Time of the tap |

Typed edits to attended or held do not add a tap. Undo stops if reversing a tap would push a count below 0 or make attended > held after a typed edit; the tap is then dropped.

## Load, save and validation

**Load** (once, on page open)

1. Read `bunkit:v1`. If missing, start with the defaults: `version` 1, default settings, empty `subjects`.
2. `JSON.parse` it. If parsing fails, start with defaults in memory and do not overwrite the stored value, so it can be recovered.
3. Clean each subject: drop it if `id` is missing; clamp counts to whole numbers ≥ 0; if attended > held, set attended = held; clamp `target` to 1 to 100; keep only valid taps, the last 20.
4. If `lastSubjectId` points to no subject, use the first subject, or the first-run screen if there are none.

**Save** (after every change)

- Update the subject's `updatedAt`, then write the whole document with `JSON.stringify`.
- If `setItem` throws, keep going in memory and show the "won't be saved" banner once.

**Theme before first paint.** A tiny inline script in `<head>` reads only `settings.theme` from the same key and sets `<html data-theme>` before the page draws, so dark mode users never see a white flash.

## Versioning and migration

The version lives in both the key (`bunkit:v1`) and the document (`version: 1`), so a future release can read old data and upgrade it.

- A v2 that changes the shape writes to `bunkit:v2`. On first load it reads `bunkit:v1`, converts it, saves `bunkit:v2`, and leaves `v1` in place as a fallback.
- Adding an optional field with a default does not need a new version.
- Possible v2 additions (not in v1): a full dated tap log for history, semesters, and a backup file export.
