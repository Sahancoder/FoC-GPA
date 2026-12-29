# Architecture

The React client owns academic data, validation and calculations. `domain/` contains immutable catalogue data, calculations and planning functions. `storage/` validates legacy records and backups, verifies browser writes, and encrypts the independent Rep vault with Web Crypto. `import/` parses local documents in workers and generates reviewable changes. `features/` provides accessible workflows sharing the same calculation engine. `app/` owns routing and persistence boundaries.

FastAPI at /api/rep accepts only authentication operations, never academic records. Signed short-lived HttpOnly cookies gate installation-scoped key derivation. The stable vault root remains server-side. Session checks and idle locking erase decrypted roster state. Per-instance rate limiting is best effort on serverless hosting.

One Vite static build and one Python function deploy from app/. No database, remote OCR, analytics, or external fonts. Lazy parsers keep initial load small. The supplied N artwork is cropped and scaled without altering its geometry.

The approved stack rules out a hosted database architecture or a single-file simulated prototype. Missing deployment secrets disable protected functions only. Any unsupported document layout requires manual mapping/entry, never guessed grades.
