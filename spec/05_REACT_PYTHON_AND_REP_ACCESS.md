# 05 · Engineering architecture and Rep access

## Repository contract

Choose compatible stable packages and commit lockfiles. Use React with TypeScript strict mode and Vite. Keep the JavaScript bundle small. Use CSS custom properties, semantic HTML, native controls and a lightweight SVG chart. Keep academic calculations synchronous and local. Use a Python FastAPI application for the same-origin Rep API.

| Path or module | Responsibility |
|---|---|
| `src/app/` | App shell, hash routing, student and Rep mode boundaries |
| `src/domain/` | Canonical typed catalogue, grade validation, pure GPA and requirement functions |
| `src/features/` | Setup, context picker, overview, results, attempts, report, students, backup, rules |
| `src/storage/` | Personal, encrypted roster, legacy reader, schema validation, undo and cross-tab conflict handling |
| `src/import/` | Local file parsers, worker, duplicate detection and preview |
| `src/styles/` | Tokens, responsive layout, focus and print stylesheet |
| `api/rep.py` | FastAPI application named app, single serverless entrypoint, validation, private access checks |
| `requirements.txt` | Pinned Python runtime dependencies including FastAPI |
| `tests/` | Vitest, Testing Library, Playwright, axe and pytest with synthetic fixtures |
| `public/` | Approved public assets only. No reference HTML, backups or real student data |

Expose pure operations for attempt resolution, grade changes, semester summaries, year summaries, running GPA, credit progress, weighted estimate, indicative class and missing requirements. Avoid storing calculated totals in localStorage. The same state and calculation functions must feed charts, reports and exports. Do not create a second Python grading implementation that could drift.

## Minimal Python contract

Keep one function path `/api/rep`. Route GET and POST to the same FastAPI application. A single path reduces Vite routing ambiguity. Disable public debug output and keep docs off the production route. Use a strict, bounded JSON schema per action, reject additional fields and never accept grades or personal profile objects. Configure the FastAPI route matching the actual request path in the Vercel runtime and prove it with a preview smoke test.

| Request | Expected outcome |
|---|---|
| GET /api/rep | 200 with health and an authenticated boolean only. Never return secrets or roster details |
| POST, action unlock | Verify password server-side and issue a short-lived session when correct. Generic 401 when wrong |
| POST, action key | Require a live Rep session. Return only the scoped material needed to open the local encrypted vault. Use no-store |
| POST, action lock | Expire the session cookie and drop local decrypted state. Safe to repeat |
| Invalid input, forbidden origin, rate limit, missing configuration | 400 or 422, 403, 429, 503 respectively. Keep public calculator usable |

Use a same-origin POST with JSON and origin checking. Protect state changes against CSRF. Verify the configured password using Python's constant-time comparison on encoded bytes. Use maintained session and signing libraries. Never accept a frontend flag, localStorage value, URL or CSS visibility as authorisation. Check the session on every protected server operation.

## Secrets and local protection

| Private environment name | Purpose |
|---|---|
| REP_PASSWORD | Owner's previously supplied shared password, set privately in the deployment environment. No hardcoded fallback |
| REP_SESSION_SECRET | Random signing key of at least 32 bytes for protected sessions |
| REP_VAULT_SECRET | Independent stable random key material for encrypted local roster support. Keep a recovery plan before rotation |

The requested initial password is shared and easy to guess. Keep it out of the repository and public instructions. Configure the value supplied separately by the owner for the demo. Recommend changing it to a unique long passphrase before use with any sensitive information. Missing secrets must disable the Rep feature without blocking students.

- Use an HttpOnly, Secure, SameSite=Strict cookie in production. Scope it to the API where practical. Use short expiry and automatic locking after 10 minutes of idle time. Recheck on visibility changes and history restoration. Explicit locking must erase rendered and in-memory roster content, cached print data and session cookies.
- Use a rate limit on failed unlocks with a generic response. An in-memory counter on one serverless instance is best-effort. State the limitation if no shared or platform-level limiter is configured. No paid security service dependency.
- Keep a separate versioned ciphertext store scoped to the local device. Use the browser Web Crypto API and vetted AES-GCM with a fresh random IV on each write. Scope server-provided key material by installation through a maintained key-derivation library. Never send the root vault secret to clients. Keep the working key in memory only. Recheck the server before opening locked data.
- On decryption errors, preserve ciphertext and show recovery guidance. Provide portable encrypted roster backup using a separate owner-controlled passphrase and established password-based encryption libraries. Verify restore on another browser before key rotation. Anyone with the shared password and accessible local records may see that device's roster. No central sync or individual audit trail is implied.
- Reject cross-origin requests, avoid wildcard CORS, disable response caching for the API and keep passwords, request bodies and records out of logs. Escape all text through React, avoid raw HTML injection and set restrictive security headers. Do not cache the API or private reports in a service worker.
- Keep the student calculation path usable when the Python API is offline. If adding offline asset support, cache versioned static assets only. A first visit still requires the site to load. Clearly indicate unavailable protected actions.

See [OWASP session guidance](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) and [browser storage scope](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API).
