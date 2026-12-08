# Dhawal Themaskar: portfolio

Live site: https://digidope4-a11y.github.io/dhawalthemaskar/

A static site (no build step). Pushing to `main` deploys it to GitHub Pages through `.github/workflows/static.yml`.

## Pages

- `#/` home: the projects float in zero gravity around the big D. Hover one and it holds still, lifts, grows a little and leans toward your cursor; click to open it
- `#/work` grid of all projects
- `#/about` and `#/contact`
- `#/w/<project>` a project opened over whichever page you were on

## Editing

Everything you change often is in `js/content.js`:

- `SITE`: email and social links
- `D`: the four disciplines
- `P`: your projects. Each one takes `t` (title), `k` (motion, brand, graphic or video), `y` (year), `c` (three cover colours), and optionally:
  - `img: "images/cover.jpg"` to use your own cover image
  - `video: "videos/clip.mp4"` to play your own video file in the project (keep each file small, around 20 MB or less)
  - `yt: "https://youtube.com/shorts/..."` to embed a YouTube video instead
  - `b` (description), `r` (role), `tl` (tools)
- Projects marked `sample:1` are placeholders. Delete them as you add real work.

The look is in `css/style.css`, the behaviour in `js/main.js`.
