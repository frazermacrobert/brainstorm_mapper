# Brainstorm Mapper

Paste raw brainstorm notes and instantly turn them into a neat spider diagram that groups similar ideas.

- **Single-page app** (vanilla HTML/CSS/JS)
- **Shared look & feel**: warm beige + red accents, rounded UI, pastel gradients
- **Dark mode** toggle built-in
- **No build step** — just upload these files to your repo root

## How to use
1. Paste ideas (one per line).
2. Click **Cluster & Draw** to auto-group into themes.
3. Click **Export SVG** to download the spider diagram.

## Deploy on GitHub Pages (browser-only flow)
- Create a new repo (public is simplest).
- On your computer: unzip the package.
- In the repo on github.com, click **Add file → Upload files** and drag `index.html`, `styles.css`, `main.js` (and the `assets/` folder) into the repo **root**.
- Commit to the **`main`** branch.

Then enable Pages:
1. Go to **Settings → Pages**.
2. **Source**: *Deploy from a branch*.
3. **Branch**: `main` — **Folder**: `/ (root)`.
4. Save. Your site will appear at the Pages URL. (If it doesn’t, give it a minute and refresh the Pages screen to see the URL.)

## Notes & assumptions
- Clustering uses a simple cosine-similarity on term-frequency vectors; the threshold is set to `0.22` for a tidy demo. Adjust in `main.js`.
- All processing is in-browser (no data leaves the page).
- You can brand the header title and colours by tweaking CSS variables in `styles.css`.
- MIT license suggested.
