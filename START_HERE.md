# FoC GPA • මෙතැනින් පටන් ගන්න

මේක React සහ Python app එකක් හදන්න coding agent එකට දෙන උපදෙස් සහ පරණ calculator එකේ reference files එකතුවක්. මුලින් ZIP එක extract කරලා ඒ folder එක Codex, Claude Code, OpenCode හෝ වෙනත් coding agent එකකින් open කරන්න.

## මුලින්ම දෙන්න ඕන prompt එක

```text
Read MASTER_PROMPT.md and all seven files in spec/ in numeric order. Use the original HTML, curriculum and golden tests in reference/ as the source of truth. Build the React + TypeScript + Vite frontend and Python FastAPI function in a new app/ directory. Keep the reference files unchanged. Use app/ as the Vercel project root. Start with a short plan, implement and test the application, then report the actual results. Do not stop at a UI mockup. Never print credentials or publish the reference folder.
```

## මොන file එකේද තියෙන්නේ?

| File | විස්තර |
|---|---|
| MASTER_PROMPT.md | Project එකේ ප්‍රධාන උපදෙස් |
| 01 | Student, Department Rep සහ එක් එක් page එකේ වැඩ |
| 02 | Phone, tablet, desktop UI සහ accessibility |
| 03 | Courses, credits, GPA, FGPA, repeats සහ medical rules |
| 04 | පරණ data ගන්න විදිහ, JSON backup, result sheet import |
| 05 | React components, Python API සහ Rep password ආරක්ෂාව |
| 06 | Local run, Vercel Hobby setup සහ deployment checks |
| 07 | මුල් calculator එකේ ප්‍රතිඵල සහ අලුත් app එකට tests |
| reference | පරණ HTML එක, course data, sample tests, test script සහ app mark එක |

## භාවිතයට පෙර

- Studentsලාට login අවශ්‍ය නැහැ. Department Rep කොටස විතරක් password එකෙන් unlock වෙනවා. ඔයා දීපු password එක private REP_PASSWORD setting එකට දාන්න. ඒක public code හෝ chat prompt එකකට දාන්න එපා. සැබෑ records භාවිතයට කලින් long unique password එකකට මාරු කරන්න.
- පරණ HTML file එකේ grade data, Vercel site එකට ඉබේ එන්නේ නැහැ. පරණ browser data මකන්න කලින් export කරලා, අලුත් site එකට import කරලා GPA සහ credits හරිද බලන්න.
- මේ design එකේ records තියාගන්නේ ඒ browser එකේමයි. Rep කෙනෙකුට වෙනත් studentsලාගේ phones වල save කරපු grades බලන්න බැහැ. ඔවුන්ගේ අවසරය තියෙන records වෙනම import කරන්න ඕනේ.
- Vercel ownerට hosting account එකක් අවශ්‍යයි. Personal, non-commercial project එකක් විදිහට free limits ඇතුළේ deploy කරන්න. ප්‍රධාන app එකට ගෙවන්න වෙන service එකක් අවශ්‍ය නැහැ.
- ZIP එකේ තියෙන HTML එක පරණ version එකයි. අලුත් app එකේ password protection, inline editor සහ backup features coding agent එකෙන් implement කරලා test කරන්න තියෙනවා.
