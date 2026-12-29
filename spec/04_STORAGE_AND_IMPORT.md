# 04 · Browser storage, recovery and result files

## Compatibility

Preserve localStorage key `foc-overview-v1`. Its JSON value is an array of records. Keep the shape below. Do not introduce a wrapper into the legacy key. Names and IDs in this example are synthetic.

```json
[
  {
    "id": "fixture-01",
    "dep": 0,
    "batch": "2021/22",
    "index": "DEMO-IS",
    "name": "Practice record",
    "term": 7,
    "g": {
      "IS1101": {"a": ["E", "C"], "on": true, "med": "", "note": ""},
      "IS7108": {"a": [], "on": true, "med": "Pending", "note": ""},
      "IS7112": {"a": ["A-"], "on": true}
    }
  }
]
```

`id` is stable. The compound identity is department, intake and trimmed case-normalized index or alias. Keep leading zeroes. Accept missing optional legacy fields. An absent elective is off. Core and non-GPA rows stay active. Allow approved grade strings and medical values only. Convert Unicode minus to ASCII only for recognized grades. Reject unknown course codes and attempts that violate the course type.

Store public UI choices under a separate versioned key, for example `foc-ui-v2`. Validate identifiers on restore. Never place a password, roster key, session token or Rep record into that key. Sample records live in separate transient memory. Restore the last selected personal record and hash, keeping the sample state distinct from an empty saved profile.

## Migration and reliability

- Read the legacy array before initializing defaults. Validate and preview prior records. Never wipe an invalid value or silently replace it with samples. Offer a download of the original bytes. Keep an export before migration.
- On a shared device with legacy multi-student data, keep the list out of the public UI. Let an authorised owner review and migrate a backed-up roster inside the unlocked Rep area. Explain that the old unencrypted browser key remains readable by people with device access until the owner removes it. An app password cannot retroactively protect old local data.
- Browser storage belongs to an origin. A downloaded file, localhost, a Vercel preview and the final domain have separate storage. Include a legacy export helper that can run under the original origin. For a file URL, offer a backed-up copy and a documented export path in the browser that still holds the data. Never promise recovery after erasure. Use JSON transfer for a new origin.
- Apply a grade edit to a validated draft and update computed state immediately. Write the complete array, read it back and display Saved. If a write fails, retain the in-memory draft, show a persistent warning and allow export. Detect concurrent tab updates and offer conflict review. Never clear all browser storage.
- Show a dismissible backup reminder after material changes and seven days without export. That interval is a configurable product default. Sample edits must never trigger a real backup reminder.

## Backup contract

Use a versioned export envelope with schema identifier, version, UTC export time, scope and records. Import both this envelope and a legacy array. Personal exports contain only the explicitly selected personal record. Keep roster backups separate and encrypted. Explain that downloaded personal backup files contain private data.

1. Read the selected file locally. Limit the size and maximum records, report limits before parsing and reject unsupported versions. Treat the entire file as untrusted input.
2. Validate structure, supported intake, ID uniqueness, term 1–8, allowed course codes, flags, attempts, grade caps, medical states and bounded plain-text names and notes. Detect duplicates inside the file and against existing rows. Reject dangerous object keys and HTML execution.
3. Preview new, unchanged, conflicting and invalid records. Let users skip conflicts or explicitly approve replacements. Do not silently merge attempts, overwrite by file name, or import a roster into the public profile store.
4. Take an undo snapshot. Commit an accepted batch atomically after validation. Verify by re-reading and recomputing. On failure retain the original. Return an import summary and Undo. Preserve every grade, attempt, elective, medical flag, note and stable ID on a clean round trip.

## Additional result-sheet phase

After the core and JSON flows pass, implement CSV, XLSX and text-based PDF import. Support multiple files and optional local OCR for scanned PDF pages and images. Use a browser worker and lazy-loaded local dependencies. Do not transmit documents to the Python server, analytics or third-party OCR. Provide a clear manual-entry fallback.

- Allow explicit sheet, header row, department, semester, intake and target index selection. Handle both one row per student with course columns and one row per result. Treat index cells as strings. Match exact normalized indexes only.
- Map by official course code first. Show uncertain title matches for review. Obtain credits and course types from the trusted catalogue. Reject conflicting credit values until resolved. Mixed sheets must never expose other students in the personal preview.
- A file digest can detect identical files. A semantic duplicate uses programme, intake, index, course, exam session and attempt. Preserve session metadata in a separate versioned sidecar. Re-importing the same grade must never manufacture a repeat.
- Show file, page or row, raw grade, normalized grade, confidence if available and proposed change. Distinguish absent, withheld, pending and medical states. Never turn those labels into E without an actual confirmed E grade.
- Reject unsupported, malformed, password-protected or oversized documents safely. Never execute spreadsheet macros or formulas. Bound decompression and page counts. Release temporary files after processing. Offer preview, correction, commit, rollback and a count summary.
- Use synthetic data for tests. Report each supported format independently, including OCR limitations. Do not claim compatibility with all faculty sheets until anonymised examples have been tested.
