# Porto Camera

Portfolio of Yoga Imam Sumbadri, video editor, seen through a camera. Turn the mode dial to change the kind of work, press the red button to watch with sound, and click the picture to refocus. On a phone it works like a camera app. Built with React, Vite and Framer Motion.

The repository is called `porto-magazine` because an earlier version was a magazine; it is still in the history at `2deb083`.

## Controls

| To | Do this |
| --- | --- |
| Turn the dial | Drag it, press a label, scroll, or use the up and down keys. Swipe on a phone |
| See another video | The arrows by the red button, the small pictures, or the left and right keys |
| Watch it | The red button |

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes the site to `dist/`, with a real HTML file for every page.

## Edit the content

| What | Where |
| --- | --- |
| The kinds of work, their videos, and the opening shot | `src/data/work.js` |
| Story, experience, tools, process, before and after, contact | `src/data/profile.js` |
| Order of the modes on the dial | `src/lib/modes.js` |
| Videos and images | `public/` |
| Page titles and descriptions | `src/lib/meta.js` |
| Link preview image (1200 x 630) | `public/og-image.png` |

Vertical videos fill the screen on a phone. On a computer they stand upright over a blurred copy, unless you also give them a 16:9 `backdrop`.

## Before sharing it

- Everything in `public/sample/` is free stock footage from coverr.co, not my work. Replace it in both data files, then delete the folder.
- Search engines are told to stay away while a `/sample/` video or the sample photo is in use. That lifts by itself once they are replaced.
- Set `SITE_URL` to the site's address when building (Vercel does this by itself). It is used for link previews and the sitemap.
