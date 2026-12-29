# FoC GPA implementation plan

**Goal:** Deliver a tested local academic record application with protected Rep access.
**Architecture:** Pure client academic engine, validated local persistence, worker imports, isolated encrypted roster, minimal server authentication.
**Tech stack:** React, strict TypeScript, Vite, React Router, FastAPI, Pydantic, Vitest, Playwright, pytest.
**Spec:** MASTER_PROMPT.md, spec/01–07, FoC-Monochrome-Glass-Prompt.md, latest attached implementation brief.

## Global constraints
No student login. No third-party result upload. No fabricated regulations or results. Preserve reference data. Weights 20%, 20%, 30%, 30%. No credentials in source. Build inside app/.

## Review focus
Malformed backups must not overwrite original bytes. Conflicting tabs must not silently replace newer data. Rep lock must remove all decrypted UI/state. Repeat corrections must not create invalid chains. Uncertain or duplicate imports must never auto-commit.

## Task 1: Academic engine and catalogue
- [ ] Create app scaffold and golden/edge-case tests; run and observe missing implementation failure.
- [ ] Implement typed catalogue, attempt resolution, compute(profile), sample generation, prediction and graduation checks in src/domain/.
- [ ] Run all Vitest tests; compare every field of all 15 fixtures unchanged.

## Task 2: Persistence and authentication
- [ ] Write failing storage validation, backup and API tests.
- [ ] Implement src/storage/ validation, verified writes, undo/conflict support, encryption, and api/rep.py with strict request schemas, origin checks, session checks and rate limiting.
- [ ] Run Vitest and pytest, including missing config and denied requests.

## Task 3: Student and Rep workflows
- [ ] Write browser acceptance tests for setup, edits, undo, persistence, routes and locking.
- [ ] Implement src/app/, src/features/, src/styles/ and public icons. Build all required student pages, context picker, simulation, reports, backup, roster/review and settings.
- [ ] Run typecheck, lint, component and browser tests.

## Task 4: Local import pipeline
- [ ] Write parser tests for exact index, duplicates, invalid grades and multiple layouts.
- [ ] Implement worker-based CSV/XLSX/PDF/image extraction, review/correction, session metadata, atomic application and rollback.
- [ ] Test synthetic files; record real-world and OCR limits explicitly.

## Task 5: Verification and delivery
- [ ] Execute npm ci, lint, typecheck, unit tests, build, pytest, Playwright.
- [ ] Check all requested widths/themes, accessibility, print, degraded storage/network, and capture/inspect screenshots.
- [ ] Review source, dependency audit and secret scan. Fix important findings and rerun affected checks.
- [ ] Complete reports, user guide, deployment instructions and downloadable source ZIP. Deploy only with available authorized access.
