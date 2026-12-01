---
name: animatedwebs-motion-check
description: "Check an animated website down its whole scroll before handing it over: screenshots at 0, 25, 50, 75 and 100% scroll on a desktop and a phone, plus a report on script errors, sideways scroll, failed requests, fonts that fell back, hotlinked media, missing reduced-motion handling and pinned stages that stop moving. Use after building or changing any AnimatedWebs template, hero, background or scroll scene, or when the user asks to test, QA or check a page."
---

# Check an animated page at scroll checkpoints

A scroll scene can look perfect on the first screen and be broken halfway down. Check the whole scroll, on a desktop and a phone, every time.

## Steps

1. **Run the page.** Start the project's dev server, or use the built HTML file directly.
2. **Install Playwright once per project** if it is missing: `npm i -D playwright && npx playwright install chromium`.
3. **Run the check** with the script in this skill's `scripts/` folder:
   `node <skill-dir>/scripts/motionshot.mjs <http://localhost:PORT/ or page.html> --out shots`
   Use `--wait 1200` for heavy WebGL scenes. It writes `shots/report.md`, `shots/report.json` and ten screenshots (`desktop-000.png` to `phone-100.png`). The exit code is 1 when it found problems.
4. **Read the report and look at every screenshot.** The report catches what code can see; the screenshots catch what only eyes can: text over busy backgrounds, a hero cut off on the phone, a section that renders empty, a 3D object off-centre.
5. **Fix and run again** until the report says "No problems found" on both viewports and every screenshot looks right. Common fixes:
   - *Nothing changed between checkpoints*: a pinned stage reads scroll progress from the wrong element, or its timeline ended early.
   - *Sideways scroll*: an element wider than the screen (often a canvas without `width:100%`, or a marquee row); give it `max-width:100%` or clip its parent.
   - *Fonts fell back*: the font link is missing a weight the page uses.
   - *Hotlinked files*: download the image, video or font into the project instead of loading it from another site.
   - *No reduced-motion handling*: add a `prefers-reduced-motion` still frame.
   - *Canvas drawn too large on Retina*: give the canvas an explicit CSS width and height of 100% and size its drawing buffer from `devicePixelRatio`, capped at 2.
6. **Report honestly.** Tell the user what the check found, what you fixed and anything you could not verify (for example audio, or a login-only page).
