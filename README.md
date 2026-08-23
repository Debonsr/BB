# Bubbles & Beau — 3 Month Anniversary Site 💗

A private, password-locked page for your girlfriend, built to be pushed
straight to GitHub Pages.

## What's inside
- `index.html` — the whole page (lock screen + site content)
- `style.css` — all styling (pink/floral theme, fonts, layout)
- `script.js` — password check, live day/hour/minute counters, floating
  heart & flower background, scroll animations, music toggle
- `images/` — your photos, already compressed for the web
- `assets/` — put your `fearless.mp3` file here (see note below)

## The password
- Code to enter: **2324**
- On-page hint: "it's the two days we became a couple"
- To change it, open `script.js` and edit the `PASSWORD` constant near the top.

## About the music 🎵
I can't include the actual "Fearless" by Taylor Swift audio file — I'm not
able to source or distribute copyrighted music. The page is already wired
up for it though:

1. Get an MP3 of the song (from a copy you own/purchased).
2. Rename it to `fearless.mp3`.
3. Put it in the `assets/` folder, replacing the placeholder text file.
4. Push to GitHub — the "Play our song" button will play it on loop.

(Most browsers block audio from auto-playing with sound until the visitor
interacts with the page, which is why there's a button instead of true
autoplay — she'll just need to tap it once after entering the password.)

## Publishing to GitHub Pages
1. Create a new repository on GitHub (e.g. `3-months-bb`).
2. Upload every file in this folder, keeping the same structure
   (`index.html` at the root, `images/`, `assets/`, etc.).
3. Go to your repo's **Settings → Pages**.
4. Under "Build and deployment", set **Source** to `Deploy from a branch`,
   branch `main`, folder `/ (root)`. Save.
5. GitHub will give you a link like
   `https://yourusername.github.io/3-months-bb/` — that's the page to send her.

## Editing later
- **Dates**: `DATING_START` and `MET_DATE` at the top of `script.js`.
- **Text**: just edit the copy directly inside `index.html`.
- **Colors**: all defined as CSS variables at the top of `style.css`
  (`--rose`, `--blush`, `--hydrangea`, `--tulip`, etc.) — change one and it
  updates everywhere.
