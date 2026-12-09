# Amillion Creationz — booking site

React + Vite site for @amillion.creationz (Jersey City, NJ).

## Run it on your laptop

1. Install Node.js 18 or newer from https://nodejs.org
2. Open a terminal in this folder and run:

```bash
npm install
npm run dev
```

3. Open http://localhost:3003

The dev server uses port 3003. To change it, edit `"dev"` in `package.json`.

## Build a static copy (optional)

```bash
npm run build
npm run preview
```

The build output goes to `dist/`. You can upload that folder to any static host
(Netlify, Vercel, GitHub Pages, cPanel).

## Pages

| Path        | Page                              |
| ----------- | --------------------------------- |
| `/`         | Home                              |
| `/services` | Services + length guide           |
| `/lookbook` | Photo and video gallery           |
| `/policies` | Deposit, late, guest policy       |
| `/about`    | About Amil                        |
| `/book`     | 5-step booking form               |

## Photos and videos

All media is in `public/media/`:

- `portrait.jpg` — the photo in the About card (square works best)
- `look1.jpg` … `look10.jpg` — lookbook photos and video covers
- `set1.mp4` … `set5.mp4` — lookbook videos

To use a different photo, put it in `public/media/` and keep the same file name,
or change the name in the page file (`src/pages/About.jsx`,
`src/data/site.js`) and in `public/media/`.

## Edit text and prices

- Services, prices, add-ons, hours: `src/data/site.js`
- Phone, email, social links: `src/data/site.js` (`BRAND`)
- Text on a page: `src/pages/<Page>.jsx`
- Colors and type: `src/styles.css` (the `:root` block at the top)

## Change history

The site uses flat white and pink colors only. The client asked for no
gradients, with one exception: the home hero has a dark plum shade over the
photo (`.hero__shade` in `src/styles.css`) so the white text stays readable.
Do not add gradients anywhere else.

The hero photo is in `public/media/hero-*.webp/jpg` (three sizes). To change it,
export new copies at 800, 1400 and 2000px wide with the same names.
