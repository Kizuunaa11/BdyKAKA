# A Little World of Ook Citra

A lightweight, responsive birthday experience built with plain HTML, CSS, and JavaScript. It has no build step or dependency install, so it can be opened directly in a browser or served from any static host.

## Run locally

Open `index.html` in a browser, or serve the folder with any static server:

```bash
npx serve .
```

## Personalize it

Open `script.js` and edit the `CONFIG` object at the top:

- `name`, `date`, and `sender` update the birthday identity.
- `memories` controls scrapbook photos, captions, dates, and crop positions.
- `gallery` controls the photo wall and lightbox captions.
- `letter` is an array of editable paragraphs.
- `secret` changes the hidden message.
- `music` points to the audio file used by the player.

Replace the gallery and memory URLs with local paths if preferred. The image cards have a pastel fallback when an image cannot load.

## Add background music

Create a `public/music` folder and place the file at `public/music/birthday-song.mp3`. The player waits until the visitor clicks “Let’s Explore,” which keeps it compatible with mobile browser autoplay rules. If the file is missing, the rest of the experience remains usable and the player shows a small hint.

## Deploy

Upload `index.html`, `styles.css`, `script.js`, and the `public` folder to Netlify, GitHub Pages, Vercel (static output), or any web host that serves static files.
