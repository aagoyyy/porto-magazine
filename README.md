# Porto Magazine

Portfolio of Yoga Imam Sumbadri, video editor, printed as a magazine whose pages really turn. Drag a page, use the arrow keys, the slider, or the contents page. The pictures move, and pressing one opens the video with sound. On a phone it shows one page at a time. Built with React, Vite and Framer Motion.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes the site to `dist/`, with a real HTML file for every page.

## Edit the content

| What | Where |
| --- | --- |
| The four kinds of work, their articles and videos | `src/data/work.js` |
| Interview, experience, tools, process, before and after, contact | `src/data/profile.js` |
| What is printed on each page, and in which order | `src/pages/pages.jsx` |
| Videos and images | `public/` |
| Page titles and descriptions | `src/lib/meta.js` |
| Colours and typefaces | `src/styles/global.css` |
| Link preview image (1200 x 630) | `public/og-image.png` |

Keep the number of pages even, so the last one is the back cover. The page numbers on the contents page are in `src/pages/pages.jsx`.

## Before sharing it

- Everything in `public/sample/` is free stock footage from coverr.co, not my work. Replace it in both data files, then delete the folder.
- Search engines are told to stay away while a `/sample/` video or the sample photo is in use. That lifts by itself once they are replaced.
- Set `SITE_URL` to the site's address when building (Vercel does this by itself). It is used for link previews and the sitemap.
