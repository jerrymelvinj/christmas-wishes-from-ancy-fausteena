# Christmas Wishes from Ancy & Fausteena

A mobile-first digital Christmas card (React + Tailwind + Framer Motion).

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/ — upload to Netlify, Vercel, GitHub Pages, etc.
```

## Personalise it — everything is at the top of `src/App.jsx`

| What | Where |
| --- | --- |
| Family photos & captions | `FAMILY_PHOTOS` — put files in `public/photos/` and use `'/photos/xmas1.jpg'`, or paste any image URL. Any number works (2 per string). |
| The three note cards | `WISHES` (`icon`: `holly`, `star`, `swirl`, `finial`, `banded`, `dots`) |
| Gift-box blessing | `BLESSING` |
| Music | Save a soft instrumental as `public/music/christmas.mp3` (or change `MUSIC_SRC`). The mute button only appears once a working audio file is found. |

If a photo URL ever fails to load, a cream "your photo here" placeholder is shown instead of a broken image.
