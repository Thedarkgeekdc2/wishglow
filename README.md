# Neon Keepsake Studio (3-Page GitHub Edition)

A 100% browser-side, zero-server 3-page interactive neon keepsake card studio — crafted for GitHub Pages.

## Project Structure
- `index.html` — **Page 1: Cover & Interactive Stamps** (6 templates + Custom Studio, local photo upload & AI BG removal, neon frames, live heartbeat/waves, multi-touch tilted heart fingerprints & ritual pads)
- `letter.html` — **Page 2: Watermark Letter Page** (Page 1 photo + neon frame automatically shown in the center as an adjustable low-opacity watermark behind a pre-written editable letter with 3 font styles)
- `closing.html` — **Page 3: Closing Card, Voice Studio & Export Hub** (Synced Page 1 names, editable closing wish, `@thedarkgeekdc` footer credit + offline scannable QR code for `https://thedarkgeekdc2.github.io/`, Voiceover Recorder / Audio Upload, Live 3-Page Story Player, PNG / GIF / Video with Audio exports)
- `core.js` — Shared canvas renderer, IndexedDB/localStorage sync, pure-JS QR generator, pure-JS GIF89a encoder, Web Audio music-box synthesizer, and Video + Audio exporter
- `styles.css` — Shared responsive dark neon theme styling

## Included Templates & Direct Hash Links
- `/#love` — Couple Love (Neon Heart + ECG Heartbeat + Heart Fingerprint)
- `/#birthday` — Birthday Special (Neon Cake + Flickering Candles + Blow Candles / Wish Seal)
- `/#anniversary` — Marriage Anniversary (Royal Gold Heart + Twin Rings + Milestone Badge + Infinity Pulse)
- `/#friends` — Best Friends Forever (Hexagon Shield + Vibe Equalizer)
- `/#festive` — Festive Wishes (Ornate Arch + Glowing Diya + Light Diya / Family Seal)
- `/#custom` — Custom Studio (Custom Colors, 6 Frames, 6 Waves, Custom Stamp Labels)

## Deploy on GitHub Pages (2 Minutes)
1. Create a public GitHub repository (or use your `thedarkgeekdc2.github.io` repo).
2. Upload all files (`index.html`, `letter.html`, `closing.html`, `core.js`, `styles.css`, `README.md`) to the root folder.
3. Go to **Settings → Pages** → **Deploy from a branch** → select `main` and `/ (root)` → **Save**.
4. Open your live site and create cards! Everything runs 100% locally in the visitor's browser.
