# 07 · Acceptance tests and delivery evidence

## Baseline measured in an isolated browser

The original HTML was executed in Chromium with synthetic profiles. The table contains expected values for the new implementation. A dash means pending or no graded result. The full pack provides all 15 input and output pairs in `reference/golden.json`. Re-run `reference/measure.py` on a copy with Python Playwright and Chromium installed to regenerate them from the original. Preserve a clean copy for comparison.

| Programme | Scenario | Running | FGPA | Earned GPA credits | Missing |
|---|---|---:|---:|---:|---:|
| IS | Sample | 3.48 | — | 88 | 8 |
| SE | Sample | 3.46 | — | 96 | 1 |
| DS | Sample | 3.47 | — | 88 | 7 |
| IS | Empty, S8 | — | — | 0 | 69 |
| SE | Empty, S8 | — | — | 0 | 61 |
| DS | Empty, S8 | — | — | 0 | 61 |
| IS | Complete | 2.98 | 2.81 | 124 | 0 |
| SE | Complete | 2.90 | 2.81 | 128 | 0 |
| DS | Complete | 2.93 | 2.81 | 120 | 0 |
| IS | E, E, C | 2.95 | 2.79 | 124 | 0 |
| SE | E, E, C | 2.87 | 2.78 | 128 | 0 |
| DS | E, E, C | 2.89 | 2.78 | 120 | 0 |
| IS | Medical pending | 2.96 | — | 122 | 1 |
| SE | Medical pending | 2.88 | — | 126 | 1 |
| DS | Medical pending | 2.91 | — | 118 | 1 |

For each fixture compare all eight semester results, four annual GPAs, running and weighted averages, earned and graded credits, non-GPA checks, missing count, repeat count and medical status. Do not replace the baseline to make a failing test pass. Explain deviations with record-level evidence.

## Acceptance matrix

| ID | Exercise | Required evidence |
|---|---|---|
| A01 | Fresh student, guest sample, return visit | No credentials, profile separation, correct first and last routes |
| A02 | Enter eight IS S7 results | Eight direct selections, no forced grade dialogs, immediate GPA, Saved, Undo and persisted refresh |
| A03 | Input E, D, D+, C−, C and A+ | Required, optional and ineligible repeat actions match reference |
| A04 | E then E then C | No double credit, no fourth attempt, history visible. Invalid higher repeat rejected |
| A05 | Delete first grade with later attempts | Named consequence, Cancel leaves data identical, Undo restores entire chain |
| A06 | Missing, excess and exact electives | Per-semester totals, warning, capped earned credits and correct estimate gating |
| A07 | Non-GPA and medical changes | No automatic point changes or consumed medical attempts. Review status visible |
| A08 | Rounding boundaries | Check 2.00, 2.70, 3.30 and 3.70, nearby values and null data |
| A09 | Legacy JSON, export, restore and duplicates | No lost fields, case-insensitive collisions previewed, one commit, failed validation leaves bytes unchanged |
| A10 | Storage denied, full storage, stale tab | Honest warning, draft stays exportable, no false Saved indicator |
| A11 | Direct Rep URL, wrong password, expired session, lock, Back and print | No roster leakage or private cache, protected API rejects unauthorised requests |
| A12 | Correct Rep password on a test deployment | View only the local intake, add and edit a test roster entry, re-lock and unlock. Student data remains isolated |
| A13 | 320, 360, 768 and 1280px plus 200% zoom | Screenshots of principal views, no horizontal overflow or obscured controls. Test 639/640 and 1023/1024 transitions |
| A14 | Keyboard, focus, screen reader and contrast | Manual checks plus automated accessibility report. Validate 44px targets and 13px minimum text |
| A15 | A4 PDF from a collapsed report | All eight semesters, complete columns, no cut rows, no hidden medical notes printed |
| A16 | File import phase | Correct index, duplicate, multiple exams, ambiguous OCR, wrong programme and rollback using synthetic files |
| A17 | Clean installation and production build | Lockfiles, passing type, lint, unit, browser and Python tests. No client credentials or test records in production |
| A18 | Vercel preview and production | Recorded URLs and smoke checks if deployed. Otherwise list the exact missing step |

## Delivery report

Provide a short changelog, repository tree, local setup and environment variable names, screenshot index, expected-versus-actual comparison for all three departments, failing or unrun checks and supported import formats. Include rollback and data recovery instructions. Never expose the Rep password, private URL tokens or real academic records. Review [WCAG 2.2](https://www.w3.org/TR/WCAG22/) for the accessibility audit. The 44px target is the product requirement.
