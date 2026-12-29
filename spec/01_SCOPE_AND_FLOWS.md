# 01 · Users, pages and permissions

## Access model

| Action | Student | Department Rep |
|---|---|---|
| Use sample data | Available by explicit choice | Keep samples outside live counts |
| Create, switch or edit a personal profile | Local browser, no account | Same personal tools outside the Rep workspace |
| See an entire intake | Unavailable | Only records added to this local Rep roster |
| Add, import or delete roster entries | Unavailable | After server verification |
| Report and backup | Own profile only | Selected roster record or protected roster backup |
| Retrieve other students by entering an index | Never | Search already authorised local records only |

The shared password unlocks a role. It cannot verify a particular person's identity or enforce department membership. Department filters organize records. Do not use them as a security boundary. The tool is intended for personal planning. Keep institutional student records out of the shared-password deployment.

## Context and first use

1. Ask for department, handbook intake and current semester. Ask for a display name and index or alias without validating against university systems. A pseudonym is acceptable. Show a secondary “View sample” action.
2. Offer only valid department and intake pairs. Show the full degree title with its selection. The year in an index is insufficient to infer a handbook.
3. Create an empty record, select it and open Semester 1 for first entry. Subsequent visits restore the last viewed semester. If no history exists for an established record, default to its current semester.
4. In the header use one context control such as “DEMO-IS · S7”. Open the department, intake and personal record picker in a dialog. Explain when no profile exists for a selection.
5. Changing a filter must never recode existing grades to another programme. A new academic context can create a separate profile. Deleting a profile requires a named confirmation and a recovery option.
6. Use hash routes such as `#/overview`, `#/results/7`, `#/repeats`, `#/report`, `#/students`, `#/backup`, `#/rules`. Keep names, IDs, notes and secrets out of URLs. History Back and Forward should restore navigation without duplicating edits. Store the last public context and filter separately from the record array.

## Page requirements

| View | Content | Primary action |
|---|---|---|
| Overview | Name or alias, current GPA, passed and remaining GPA credits, required repeats and missing grades. Show outstanding course codes immediately. | Open the precise missing or repeat rows |
| Results | Semester, live SGPA, selected elective credits versus requirement, course type, credits, attempts and grade | Change a grade directly in the list |
| Repeats & medical | Required, optional, exhausted, medical decisions, non-GPA checks, chronological history | Edit attempt details for one course |
| Report | Programme, intake, academic year, semester tables, credited grades, annual GPAs, weighted estimate, missing requirements and disclaimer | Print report |
| Students | Protected department and intake totals, search by name or index, individual GPA, credits, repeats, medical and missing counts | Open an authorised local profile |
| Backup | Export time, privacy warning, validated import preview, collision handling and restore summary | Create backup or restore |
| Handbook rules | Grade points, weights, electives, repeat limits, limitations and official handbook link | Review the selected intake |

Below the overview summary arrange attention items, a semester trend, four annual rows with weights, non-GPA checks, electives, internships, capstone and research progress. Identify projects from explicit course-code mappings. Never assume all courses containing the word “project” are milestones.

## Semester entry

A student enters eight results by making eight direct grade choices. No repeated Save, Edit or Next buttons. A single change updates the relevant SGPA, YGPA, running GPA, credit totals, repeat list, chart and print state. Show “Saved” only after the write succeeds. Undo restores the prior record including any removed attempt chain. Keep input focus and scroll position when totals change.

Allow All, Selected, Missing, Core, Elective, Non-GPA and Graded filters. Also support course code or name search. Provide a clear filter reset and per-semester jump. Keep untouched future courses distinct from missing results. A row opens details only when activated outside its interactive controls.

## Rep flow

Select Students, enter the shared password in a masked field, unlock, then choose department and intake. Provide search, student count, required-repeat students, missing-result students and pending-medical students. Never include sample records. Allow add, edit, inspect, report and named delete. Provide a persistent “Lock workspace” action. Leaving protected mode returns to the previous student context. Never replace a personal record with a roster entry by accident.
