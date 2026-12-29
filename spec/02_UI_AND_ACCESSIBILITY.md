# 02 · Responsive interface and design system

Use a university records layout with legible tables, one summary strip, ordinary sentence case headings and 1px separators. Keep the interface quiet and functional. Place “Developed by Oxy” in the footer and print footer. Mark the app independent. Use the custom app mark sparingly. No official crest or official brand treatment.

## Design tokens

| Token | Value |
|---|---|
| Ink and header | `#14233A` |
| Muted text | `#4E5D70` |
| Page and surface | `#F7F8FA` and `#FFFFFF` |
| Separators | `#D9DEE5` |
| Accent | `#0B5D4E` |
| Required repeat | `#A32920` |
| Medical pending and optional repeat | `#8A4B00` |
| Typography | Local Source Sans 3 if bundled with licence, otherwise system sans. Tabular numerals |
| Font sizes | 13, 16, 20 and 28 CSS px. Default body and form fields 16px |
| Spacing | 4, 8, 12, 16, 24 and 32px |
| Corners and elevation | 6px radius. Shadows only on dialogs |

Keep grades bold and plain. Use color only with a status word. Avoid a separate card for each item, KPI hero blocks, pill tags on every row, gradient fills, glows, decorative icons, emoji, tracked uppercase labels and arrow characters in buttons. Use verbs such as “Print report” and “See missing results”.

## Responsive specifications

| Region | Phone under 640px | Tablet 640–1023px | Desktop from 1024px |
|---|---|---|---|
| Navigation | Bottom bar with Overview, Results, Repeats, More | Top tabs with secondary menu | 220px left sidebar. Content up to 1100px |
| Context | One compact picker | One picker | One picker in header |
| Summary | Two by two, thin dividers | Four columns | Four columns |
| Course grades | Stacked rows, inline select | Table, inline select | Code, title, credits, attempts and grade table |
| Additional attempts | Bottom sheet | Side panel | Side panel |
| Report | One accordion per semester | Table | Table |

More contains Report, Students, Backup and Handbook rules. The Rep password is requested only on opening protected functionality. Add bottom safe-area padding. Ensure sticky elements never cover inputs or the last row. Avoid a permanent header of three selects. Place attention items above the chart on phones. On desktop show chart and year table side by side above the attention table.

## Component details

- GPA trend uses a labelled fixed 0–4 axis, one accent color and reference lines at 2.00, 3.00 and 3.70. Mark 3.00 as a guide. Second Upper begins at 3.30. Missing grades create a gap, not zero. Expose the same values as accessible text. Show no fabricated connecting values.
- Grade control uses a labelled native select. The row has a separately focusable course-title control for opening attempts. Keep table semantics. Ignore row activation from selects, checkboxes and links.
- Buttons and form controls have at least 44 by 44 CSS px hit areas. Use a visible focus outline and strong control borders. Maintain at least 4.5 to 1 normal-text contrast. Support reduced motion and 200% zoom. Never rely on a chart alone.
- Use semantic navigation links with aria-current for pages. On genuine tab widgets wire tablist, tab, aria-selected, tabpanel, arrow keys, Home and End. Dialogs have a name, Escape, initial focus, contained Tab order and focus return. Use aria-expanded for accordions. Use captions and scoped table headers.
- Announce saved state and Undo through polite live regions. Associate field errors by ID. Replace browser alert and confirm with accessible dialogs. Support keyboard-only operation, including Undo. Handle pending writes before navigation.
- Set the page title per view, meta description, viewport, theme color and local favicon. No remote font dependency.

## Exact empty-state examples

| Situation | Copy and next action |
|---|---|
| Empty academic record | “No results yet. Start with Semester 1.” Open Results |
| No required repeats | “No repeats required.” Keep optional opportunities separate |
| FGPA pending | List missing codes, incomplete selections and over-selected electives by semester, each linked to its correction |
| Browser storage unavailable | “Changes will be lost when you close this tab.” Keep JSON export available |
| Invalid backup | Identify field and record. Leave all records unchanged |
| Wrong Rep password | “Incorrect password. Try again.” Keep focus in the field |
| Delete | Include the record name, Cancel and Delete actions. Default focus goes to Cancel |

For A4 print, expand all eight semesters, hide navigation, buttons and confidential notes, repeat column headers, avoid splitting course rows and label every sample report. Include the programme, selected identity, generated date, source intake, calculation status and unofficial disclaimer.
