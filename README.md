# Dhawal portfolio site

A static site with no build step. Open `index.html` in a browser to preview it (an internet connection is needed for the Google Fonts).

```
index.html        page structure and text (tagline, about, contact, social links, footer)
css/style.css     colours, fonts, spacing, layout
js/content.js     your disciplines, works and project page text
js/main.js        site behaviour (filters, project pages, hero, carousel); rarely needs edits
images/           put your own images and covers here
```

## Colours
Open `css/style.css`. The variables at the top are the whole palette:
`--bg` black, `--bg2` graphite panels, `--deep` the contact section, `--ink` text, `--mut` grey text, `--accent` yellow.
The coloured glow on the name is the `background-image` gradient in the `.l` rule.

## Fonts
The font is Bricolage Grotesque. To change it, replace the name in the Google Fonts `<link>` in `index.html` and in the `body` rule in `css/style.css`. Choose a font with a light-to-extra-bold weight range, because the hero name animates through the weights.

## Flip book projects
A work can turn its project page into a page-turning flip book, for example a brand guidelines deck. Add these fields to the work in `P` (Blue Mokai is the working example):
- `book`: the list of page images, in order. Blue Mokai builds its list with `Array.from`; a plain list such as `["images/a.webp","images/b.webp"]` works too.
- `pdf`: the PDF to offer as a download (optional).
- `toc`: groups of page titles for the jump list under the book (optional). `pt` names pages that are not in the list, such as the cover. Both are used as the description of each page for screen readers.
- `note`: small print under the facts, such as a disclaimer. `rows`: the brief, approach and so on for this work (any number of rows), instead of `X`.
- `r`: the role shown on the project page, instead of the discipline's default. `wide:1`: show the cover as a wide frame in the hero and carousel.
- `hl`: the pages to feature on the home page, as `[page number, label, colour]` (for example `[21,"Packaging","#3B4A22"]`). They become the frames of the hero reel and the home carousel, and they are the pages that turn on the works page tile. The colour is the clip colour on the hero timeline.
The page turn is a curling sheet: it is cut into thin strips that bend as the page swings over, with shading and a shadow that follow it. It plays for Next, Previous, the slider, swipes and short jumps of up to four spreads; longer jumps from the jump list use a quick flat riffle, and visitors who prefer reduced motion get an instant change. To tune it, open `js/main.js` and search for `BEND` (how far the page curls, in degrees) and `const D=` (how long a turn takes, in milliseconds).

On a desktop with a mouse, moving toward the outer edge of either page lifts it into a half-turned pose that grows as the cursor nears the edge. The page can then be dragged across and released: past the middle (or flicked) it completes the turn, otherwise it settles back. Clicking Next or Previous from the lifted pose carries on from where the page is. To change how far it lifts, search `main.js` for `peekAt` (the numbers in `r.pa` and `r.pb` are degrees; `pg` is how sharply the curl sits at the free edge). Touch screens keep tap and swipe, and reduced-motion visitors get no lift.
A page address such as `index.html#p-blue-mokai/21` opens the book at page 21; the hero and carousel use this.
When the book scrolls into view for the first time it turns a few pages by itself to show how it works, and stops as soon as the visitor touches it. The first page shows as a closed book and the others as two-page spreads, so the first page is the cover and the last is paired with the one before it. To make page images from a PDF: `pdftoppm -png -scale-to-x 1600 -scale-to-y -1 deck.pdf p`, then convert each to WebP. Landscape 16:9 pages suit the layout best.

## Hero showreel
The hero is a showreel on a timeline. A work that has `book` and `hl` (see Flip book projects) becomes several frames, one per highlighted page, and the large preview turns from page to page like a book. Any other work is one frame showing its cover. It plays on its own, 3 seconds per frame (`SEG=3000` in `js/main.js`). Hovering or dragging along the timeline scrubs it, and selecting a frame or the preview opens the project page (at that page, for a flip book). With reduced motion switched on in the visitor's system it does not autoplay and the pages do not turn, but it can still be scrubbed.
The intro line is the `h1` with class `tg` in `index.html`. Use six-digit hex colours in `c` and `hl`.

## Works carousel
The carousel on the home page loops endlessly and is built from the same frames as the hero, so with only Blue Mokai it shows its highlighted pages (each links to that page of the book). Its speed is `spd` in the carousel block of `js/main.js` (pixels per millisecond; negative moves left, a larger number is faster). It slows when hovered, stops while a keyboard user is focused on it, speeds up when the page is scrolled and can be dragged or swiped. If there are fewer than eight frames the set repeats so the loop never shows a gap.

## Text, email and links
Edit `index.html` directly. The hero tagline, the about section, `hello@dhawal.design` and the social links (currently `#`) are plain HTML.

## Disciplines
In `js/content.js`, the `D` list holds the four disciplines, their sub-categories and their descriptions. The filters on the works page are built from it.

## Works
Each work is one entry in the `P` list:

```js
{t:"Project name",y:2026,k:"brand",s:"Logo design",c:["#FFC21A","#0C0F2E","#E8452C"],b:"Short intro.",tl:"Illustrator, Figma",
 img:"images/project-cover.jpg",gal:["images/a.jpg","images/b.jpg","images/c.jpg"]}
```

- `t` title, `y` year, `tl` tools, `b` intro line shown on the project page.
- `k` discipline: `motion`, `brand`, `graphic` or `video`.
- `s` category. It must match a sub-category of that discipline in `D`, or the filter will not catch it.
- `c` three colours for the generated cover (only used when there is no `img`).
- `img` is the cover image. `gal` is the three gallery images on the project page. Both are optional.

The site currently has one work, Blue Mokai. With a single work the works page shows just its tile (the filters appear again once there is more than one work, and only for disciplines that have work), and the "next project" link on a project page is hidden until there is another project.

To add a work: add one entry to `P`, then add one entry to `X` at the same position (a work with its own `rows`, like Blue Mokai, needs no `X` entry, but then every work before it needs a placeholder such as `[]` so the positions line up). `X` holds the brief, approach and result:

```js
["The brief...","The approach...","The result..."],
```

The homepage carousel, the works page and the project pages all update from these lists. Each project gets its own address automatically, built from its title (for example `index.html#p-oak-and-anvil`).

## Image sizes
Cover: 4:5 portrait (for video works, 16:10 landscape). Gallery: first image 21:9 wide, the other two 4:5. Images are cropped to fit, so keep the subject near the centre.

## Putting it online
Drag the whole folder into Netlify Drop, or upload it to GitHub Pages or Vercel. Project pages use `#` links, so no server settings are needed.
