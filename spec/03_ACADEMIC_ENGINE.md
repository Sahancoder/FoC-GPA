# 03 · Academic calculation contract

## Reference and scope

Use `reference/curriculum.json` and the original HTML. Keep the supplied short titles, academic codes, mappings, sample builder and handbook qualifications. Use the [Faculty handbook collection](https://www.sab.ac.lk/computing/downloads) to check future changes. Restrict the initial release to the following supported intakes. No arbitrary university, grade scale or silent year fallback.

| dep | Programme | Handbook coverage | Listed rows including elective options | GPA credit target | Non-GPA rows |
|---|---|---|---:|---:|---:|
| 0 | Information Systems, Department of Computing & Information Systems | 2020/21–2024/25 | 85 | 124 | 8 |
| 1 | Software Engineering | 2020/21–2024/25 | 75 | 128 | 8 |
| 2 | Data Science | 2022/23–2024/25 | 80 | 120 | 8 |

Every course tuple is `[semester, code, shortTitle, credits, kind]`. C means compulsory GPA, E means elective GPA and N means non-GPA. Course type E is distinct from grade E. Credits completed for GPA and overall programme credits are different numbers. IS and SE include additional non-GPA credits in their programme summaries. DS uses zero for the non-GPA dashes in the source course tables. Keep completion checks for all eight non-GPA rows.

| Programme | GPA credits required in S1 through S8 | Selected elective credit targets in S1 through S8 |
|---|---|---|
| IS | 16, 16, 16, 17, 18, 6, 14, 21 | 0, 0, 0, 0, 6, 0, 4, 4 |
| SE | 14, 16, 14, 20, 14, 20, 6, 24 | 0, 0, 0, 0, 4, 4, 0, 4 |
| DS | 14, 15, 13, 19, 16, 13, 13, 17 | 0, 0, 0, 0, 4, 2, 4, 2 |

Grade points use A+ 4.00, A 4.00, A− 3.70, B+ 3.30, B 3.00, B− 2.70, C+ 2.30, C 2.00, C− 1.70, D+ 1.30, D 1.00 and E 0.00. Store ASCII hyphens in grade codes. Do not infer a grade from missing marks.

## Required algorithm

1. Activate every core and non-GPA row. Include an elective only when explicitly selected. Compute year as the ceiling of semester divided by two. Elective quotas are per semester.
2. Resolve a course to its highest recorded grade point. On a tie preserve the earlier label, including A versus A+. Preserve attempt order separately. Count the course once, in its original semester, even after a repeat.
3. A GPA course passes at D or higher. Match the legacy non-GPA check at D+ or higher and flag lower grades for review. A non-GPA result never changes any GPA numerator or denominator.
4. Include each active, graded GPA course in its semester, year and pooled running GPA. Sum credits times grade points, then divide by the sum of these graded credits. E contributes credits and zero points. Empty sets return null and display a dash. Running GPA pools credits across years.
5. For each semester, the GPA credit target is compulsory GPA credits plus elective quota. Earned credits equal passed compulsory GPA credits plus the smaller of passed elective credits and the elective quota. Over-selection must warn and block FGPA. Preserve the original provisional pooled GPA for selected graded electives, including the over-selected case. Require confirmation before removing a selected elective with results.
6. Count missing results only on active subjects at or before the current semester that lack an awarded grade. This includes applicable non-GPA records. Unselected options are excluded.
7. Calculate the four annual GPAs from credits, without averaging semester GPAs. An FGPA estimate requires all selected GPA results and exactly the required elective credits for every semester. Missing non-GPA requirements affect completion status separately. Keep an estimate withheld until its data are complete.
8. FGPA = 0.20 × Y1 + 0.20 × Y2 + 0.30 × Y3 + 0.30 × Y4. Retain unrounded annual values. Match the reference display rounding with `(Math.round((value + 1e-9) * 100) / 100).toFixed(2)` for numeric values. A stored GPA string is never an input.
9. Use rounded FGPA for indicative bands. First starts at 3.70, Second Upper at 3.30, Second Lower at 2.70 and Pass at 2.00. Below 2.00, failed checks or an outstanding medical flag require review. Keep the original completion warning and never certify graduation, attendance or registration.

## Attempts and medical decisions

| Condition | Action |
|---|---|
| No grade | Keep pending. Do not generate E |
| E | Required repeat at next opportunity. If both repeats were used, direct the student to faculty review |
| D, D+ or C− | Passed GPA course. Offer an optional improvement if attempts remain |
| C or better | Hide further repeats |
| Ordinary repeat | Only below C. Permit C, C−, D+, D, E. Reject a higher entry with an inline explanation |
| Two repeats used | Keep the full history. Prevent a fourth grade |
| Medical | None, Pending, Approved or Declined. Changing the flag alone never adds an attempt, applies a cap or changes points |
| Non-GPA | Single faculty-confirmed grade. Exclude from ordinary repeat automation |

Clearing an earlier attempt or making later attempts invalid requires a preview of exactly what will be removed. Allow cancel or undo. A medical deferral is entered only after the faculty identifies the correct attempt. Preserve the app's planning rule for unsuccessful repeats and flag uncertainty for official review.

### Worked example

A 2-credit A and a 1-credit E produce 8 / 3 = 2.67. After recording C on the failed subject the same three credits produce 10 / 3 = 3.33. A non-GPA English result changes neither calculation. For annual GPAs 4.00, 3.00, 2.00 and 2.70 the weighted estimate is 2.81.

## Programme milestones

IS uses IS4110, IS5109, IS6101 and IS8101 for capstone, community, training and research. SE tracks SE4107, SE5104, SE6101, SE7101 and SE8101. DS tracks DS2105, DS4105, DS6104 and DS8101 by the semester tables. Preserve the legacy caution about conflicting DS capstone and inspection references. Keep all handbook notes from the provided source with a direct faculty link. Mark any new intake unsupported until its data are reviewed.
