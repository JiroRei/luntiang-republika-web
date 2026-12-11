# Farm photos

Drop photos into this folder with the names below. Each one replaces its placeholder on the homepage, with no code change.

Any of these extensions works: `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`. Use one file per name.

| File name   | Where it appears                                                | Suggested shape            |
| ----------- | --------------------------------------------------------------- | -------------------------- |
| `hero.jpg`      | Full-width hero at the top of the page. Replaces the product-photo collage. | Wide landscape, at least 2400 px across |
| `tourism-1.jpg` | Farm Tourism & Stays: large photo in the "Farm tourism" row     | Landscape, 4:3             |
| `tourism-2.jpg` | Farm Tourism & Stays: small photo, top right of "Farm tourism"  | Landscape or square        |
| `tourism-3.jpg` | Farm Tourism & Stays: small photo, bottom right of "Farm tourism" | Landscape or square      |
| `stay-1.jpg`    | Farm Tourism & Stays: large photo in the "Accommodation" row    | Landscape, 4:3             |
| `stay-2.jpg`    | Farm Tourism & Stays: small photo, top left of "Accommodation"  | Landscape or square        |
| `stay-3.jpg`    | Farm Tourism & Stays: small photo, bottom left of "Accommodation" | Landscape or square      |

Photos are cropped to fill their frame, so keep the subject near the center.

- In `pnpm dev`, refresh the page after adding a file.
- On the live site, the photo appears after the next build and deploy.
- To change a photo's alt text (what screen readers announce), edit `lib/farm.ts`.
