# FoC GPA · Monochrome glass redesign

Act as a senior mobile product designer and frontend engineer. Redesign the attached FoC-UI-Story.html for the Faculty of Computing at Sabaragamuwa University of Sri Lanka. Use the supplied image(3).webp as the sole brand mark. Produce a polished, working prototype with the feel of iPhone Liquid Glass in a strictly black, white and neutral grey palette. Keep the academic content as clear and precise as a printed transcript.

## Deliverable and boundaries

Return a complete standalone FoC-Glass-Story.html with embedded CSS, JavaScript, fonts if needed, logo and favicon. It must open locally without network requests. Keep the original file intact. If working inside the existing React and TypeScript project, apply the same system through reusable components and CSS tokens, leaving the Python API contract unchanged. Preserve calculations, sample records, domains, routing, Sinhala story captions, inline grade changes, undo, print and existing flows. Keep the product name “FoC GPA”, the credit “Developed by Oxy” and the independent, unofficial record disclaimer. The N-shaped symbol does not rename the product.

## Brand assets and launch

- The source is a 752 × 564 black canvas containing a white woven N with grey ribbon shading. Preserve its exact geometry, negative spaces, perspective and metallic shading. Never reconstruct it with a font, AI redraw or substitute icon. Remove the old blue book, checkmark, embedded logo constant and any previous favicons.
- Trim only the empty black margins. The visible symbol is approximately x 257–495, y 206–358. Check the edges against the source and include a few pixels of safety. Centre the entire mark on a square black field at about 80% of the field width. Do not stretch it into a square. Avoid shrinking the complete padded photograph into an illegible dot.
- Use this single asset for a 16/32/48px favicon family, 180px Apple touch icon and 192/512px app icons. For the standalone demo embed the favicon as a PNG data URI. Provide separate icon exports for deployment. Keep the source intact. Check the 16px tab icon visually. Upscaled sizes are raster derivatives.
- Place a 32px optical mark next to FoC GPA in the compact header and a 36px version in the desktop sidebar. On light surfaces retain the black tile behind the white mark. On black surfaces blend its background into the canvas. No extra badges or competing logos.
- Cold launch opens on pure black. Centre the cropped white ribbon mark at 104px visible width, with “FoC GPA” below in 20px semibold and “Developed by Oxy” near the bottom safe area in 13px grey. Animate the whole mark once from opacity 0 to 1 and scale .97 to 1 over 320ms. Crossfade into the restored view as soon as it is ready. Never manufacture a two-second wait, fake percentage or repeated splash between tabs. For slow loads announce status, then offer retry on failure. Skip motion when requested. Include a Replay launch action in preview controls only.

## Visual system

Dark is the default. Also provide a white theme and a System option under More. Remember the preference. Restrict all UI pixels, including SVG charts, browser theme color, focus, links and form accents, to neutral greys. Replace the old navy, teal, red, amber and green styles everywhere.

| Token | Dark | Light |
|---|---|---|
| Canvas | #000000 | #F5F5F5 |
| Reading surface | #111111 | #FFFFFF |
| Primary text | #FAFAFA | #111111 |
| Secondary text | #B8B8B8 | #515151 |
| Floating glass | rgba(30,30,30,.74) | rgba(255,255,255,.78) |
| Hairline | rgba(255,255,255,.18) | rgba(0,0,0,.16) |
| Primary action | White fill, black label | Black fill, white label |

Use -apple-system, BlinkMacSystemFont, system-ui and a Sinhala-capable fallback. Use 16px body and inputs, 13px supporting labels, 20px section headings, 28px page titles and 36px main GPA. Use tabular numerals. Space on a 4px grid. Keep phone gutters at 16px, desktop gutters at 32px. Use 12px input corners, 22px sheet corners and a continuous capsule for navigation.

Glass belongs to the layer above the content. Apply backdrop-filter and its WebKit equivalent with blur(22px), a subtle 1px translucent top highlight, restrained neutral shadow and thin edge only to the floating dock, context controls, menus and sheets. Let scrolling content be faintly visible through these controls. Keep the grade tables, report and reading areas nearly opaque. Avoid piles of nested cards, glossy blobs, neon, colored glow, wallpaper, phone hardware frames and copied Apple branding. Use a solid fallback for unsupported blur and a Reduce transparency setting. Never blur academic text. Use small, consistent monochrome line icons with text labels for navigation.

## Storyboard and interaction

Keep all 14 scenes individually reachable. Put the launch preview before them. Keep Next, Back, scene menu and Sinhala explanations in a collapsible presentation bar outside the app. Hide it for clean screenshots and printing. Never mix story controls with the actual student navigation.

1. **Student setup** — One short form for department, handbook intake, current semester, name and alias. No student login. Offer “Start my record” and “View sample”.
2. **Academic overview** — Give 3.48 / 4.00 the strongest visual emphasis in the supplied IS example. Keep 88 / 124 GPA credits, 36 remaining, one required repeat and eight missing results visible together. Show IS5101 above the chart on mobile. Use one aligned summary strip, not four floating cards.
3. **Semester results** — Eight semester choices, live semester GPA, inline grade selectors, autosave feedback and Undo. Keep the current row visible above the keyboard and dock.
4. **Import results** — A restrained file selection area with worksheet and exact index controls. Clearly mark the example workbook as a demonstration.
5. **Review import** — List the seven proposed grades and one medical skip with labels. Separate duplicates from conflicts. Show exactly what Apply will do.
6. **Repeats and medical** — Separate Required, Optional, Medical pending and History using explicit words, symbols and weight. No color-dependent meaning.
7. **Attempt details** — A bottom sheet on phones and a right panel on desktop. Keep the original grade, attempt count, cap at C, medical status, note, cancel and confirm visible.
8. **Academic report** — Semester accordions on mobile, clean tables on desktop. Print all semesters in black ink on white A4 pages with no glass, controls or private notes.
9. **Backup and restore** — Distinguish export from restore and show a conflict preview before any replacement.
10. **Handbook rules** — Align weights, grade points, class thresholds and exceptions in clear rows.
11. **Rep access** — Only Department Rep requires a password. The standalone story uses a clearly labelled simulated unlock and never collects credentials. Keep real verification server-side in production. Never embed a password or expose roster data through a client-only gate.
12. **Department roster** — Show the local intake, student counts, search, missing results and a visible Lock action. Use synthetic data only for screenshots.
13. **Student review** — Show the selected student's year data and next actions, with a clear route back to the roster.
14. **More** — Group Report, Backup, Handbook, Students, context switcher and appearance preferences. Keep developer credit here too.

## Responsive behaviour and verification

- Below 640px use a floating four-item dock with Overview, Results, Repeats and More. Offset it by the bottom safe area and reserve enough content padding. Give the active item a contrasting sliding inset and bold label. Respect reduced motion.
- From 640px to 1023px use compact top tabs. From 1024px use a 220px sidebar and a content column up to 1100px. No giant mobile dock on desktop.
- Chart uses one neutral stroke, labelled 0–4 scale, reference lines at 2.00, 3.00 and 3.70, and gaps for unknown grades. Give the chart a text equivalent.
- Use 44px minimum touch targets, 4.5 to 1 body text contrast, visible keyboard focus, labelled controls, focus return on sheets and readable 200% zoom. Test at 320, 360, 390, 768, 1024 and 1440px. Check slow loading, no blur support, reduced motion, Back navigation and print.
- Deliver the HTML, brand icon package and separate clean PNGs for the launch plus each of the 14 scenes at mobile and desktop sizes. Name files 00-Launch through 14-More. Include white-theme previews of Overview and Results. State which features are simulated and which checks actually ran. Do not stop at a mood board.
