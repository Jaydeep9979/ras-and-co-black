# RAS & Co. website, dark design

A second design for the site in `../ras-and-co`. Same pages and service text, new look.

## Reference
Look and pacing follow titangatequity.com: pure black, very large light type, blue-lit 3D forms, small mono labels, dotted lines, and a tick dial. Their footer is white; ours stays dark. None of their images, logo or wording is used.

## How it was adapted
| In the reference | Here |
|---|---|
| Aircraft photo, circuit board, other 3D pictures | One ribbon of metal behind the whole site. It starts as the "&" from the firm's name, then settles into one quiet wave once you scroll |
| List of industries | The six services. The ribbon takes its own shape at the top of each service page |
| Partner logos | The next nine due dates |
| "100%" and "+250%" | Days until the next due date, and Income tax & GST as two circles |
| Selection steps | How work with the firm starts |

No performance figures are shown, because none have been supplied.

## Build
- Astro, fully static, no UI framework, no third-party scripts.
- The ribbon is live 3D in plain WebGL (`src/lib/ribbon-draw.ts`, run in a worker by `ribbon.ts`), no library and no image files. Put `data-shape` and `data-place="x y size light"` on any section to move it there.
- At the top of a page the ribbon fills the empty `data-stage` element, so it never sits behind text there.
- It follows the mouse and scrolling on the landing area only and stays calm below it. It rests when the tab is hidden, stays still for people who ask for less motion, and can be paused in the footer.
- No boxes: no framed cards, and buttons are rounded glass (`src/components/Contact.astro`).
- Type: Outfit, with JetBrains Mono for small labels.
- Due dates and the dial are recalculated in the browser, so they are right on the day the page is read.
- Scroll motion is CSS only and is switched off for people who ask for less motion.

## Rules for copy
Only facts from the firm. Anything unknown is left off and listed in README.md.
