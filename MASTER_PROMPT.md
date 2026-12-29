# Build FoC GPA for Sabaragamuwa University students

## Assignment

Act as the senior React engineer, Python engineer, UX designer and test engineer for an independent student project. Implement a working, accessible academic records application specifically for the Faculty of Computing at Sabaragamuwa University of Sri Lanka. The owner is Sahan Viranga. Display **Developed by Oxy** and **Unofficial academic record**. The main workflow must let a student enter all grades for a semester in one list, see the GPA recalculate, understand repeat obligations and print a report.

Use React, TypeScript in strict mode, Vite, and Python with FastAPI on free Vercel Hobby infrastructure. This brief supersedes the earlier single-HTML implementation constraint. Treat the original HTML as a read-only reference. Deliver the new repository, tests, local run instructions, screenshots and deployment steps. Work through implementation and verification after a short plan. Pause only for a genuine blocker or owner decision. Keep existing unrelated work intact.

## Read first

The full pack includes the following inputs. If you received the combined Markdown file, the detailed specification and curriculum are also embedded below.

- Read every file in `spec/` in numeric order. The approved scope and UX below override the visual layout and authentication of the old prototype.
- Use `reference/SUSL-FoC-Academic-Overview.html` as the calculation and compatibility reference. Extract data as literals, port pure functions and preserve the handbook notes. Do not ship this reference application in the new public build.
- Use `reference/curriculum.json` for exact course code, short title, semester, credits, type, points and weight tables. Keep row order. No invented modules or automatic changes based on course titles.
- Run against `reference/golden.json` with the complete synthetic input profiles and expected outputs. These are measurements of the old application. Compare against the actual React implementation.
- The independent book/check mark in `reference/independent-mark.png` is an optional original product asset. Use it at favicon size or as a compact app mark. Never use an official crest, imitate a university sign-in screen or imply endorsement. If only the combined file is available, use a simple typographic FoC favicon.

## Product contract

1. Open directly into student setup, a saved student page or a deliberately selected sample. No student sign-in, registration, OTP, email, SSO or account creation. No password to calculate, import one's own backup, edit results or print.
2. Only the Department Rep workspace is password-protected. Verify the owner-supplied password on the Python server. Read it from the private environment variable `REP_PASSWORD`. Never include its actual value in source, public documentation, AI output, screenshots, client variables, browser storage or demo hints. No public roster or shared grade database.
3. Preserve the old GPA results and local record compatibility. Keep personal records separate from the encrypted Rep workspace. New browsers and new origins cannot automatically read another browser's local data.
4. Support eight semesters across Information Systems under Computing & Information Systems, Software Engineering and Data Science. Provide mobile, tablet and desktop layouts. Include Overview, Results, Repeats & medical, Report, Students, Backup, Handbook rules and an accessible context picker.
5. Build a restrained academic transcript interface. Apply the exact design tokens below. Prioritize grade entry, clear status and accessible navigation. Preserve A4 printing and keyboard interaction.
6. Keep grades and all result files on the device. Use Python for protected Rep access and service health. No paid hosting, external AI service, hosted database, advertising, tracking scripts or compulsory cloud account for students. No scraping or university system integration.
7. Implement the direct entry and JSON restore workflows first. Deliver the file-import features as a separately tested phase. Never silently import uncertain grades. If realistic files are unavailable, use synthetic fixtures and identify the layouts still unverified.
8. Keep the website deployable from a single repository on Vercel. Only deploy to an authorised personal project. If access or secrets are missing, deliver the tested source with precise setup steps and mark the deployment unverified.

## Order of work

- Inspect the original data and build failing parity tests. Record the measured baseline before changing behavior.
- Implement the calculation module and storage adapters. Test migration on disposable data, including corrupted records.
- Build responsive navigation, student setup and the semester editor. Then complete Overview, Repeats, reports, backups and the protected Students workspace.
- Integrate the Python function, access checks and local roster protection. Test with temporary credentials and synthetic records.
- Add the local result-import pipeline. Run the full QA matrix, check print output, run an optimized clean build and verify the deployed API separately from the frontend.
- In your final delivery list implemented features, startup commands, expected and observed parity results, accessibility evidence, outstanding limitations, real deployment status and rollback instructions. Never claim unrun tests passed.

## Completion standard

A user can open a fresh browser, select a programme, enter an entire semester without opening a separate modal per grade, undo an error, reload at the same view, check required repeats, export a backup, restore it into another origin and generate a complete A4 record. The Rep can unlock a separate roster, add a student, lock it and see no roster information in the public student view. Every button must work. No placeholder pages, fabricated grades in personal profiles or unfinished production handlers.
