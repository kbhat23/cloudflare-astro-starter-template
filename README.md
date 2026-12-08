# kbhat.io portfolio

Kaushal Bhat's portfolio site, built with [Astro](https://astro.build) and deployed on Cloudflare Workers at <https://astro.kbhat.io>.

## Editing content

All content lives in [`src/data/profile.ts`](src/data/profile.ts): headline, summary, links, experience, projects, education and skills. Any section left empty is hidden, along with its link in the header.

To link a résumé, put the PDF in `public/` (for example `public/resume.pdf`) and set `resumeUrl: "/resume.pdf"`.

## Commands

| Command           | Action                                                    |
| :---------------- | :-------------------------------------------------------- |
| `npm install`     | Install dependencies                                      |
| `npm run dev`     | Start a local dev server at `localhost:4321`              |
| `npm run build`   | Build the site to `./dist/`                               |
| `npm run preview` | Build, then run it locally on the Workers runtime         |
| `npm run deploy`  | Deploy to Cloudflare (normally done for you; see below)   |

## Deploying

Cloudflare Workers Builds is connected to this repository:

- Pushing to `main` builds and deploys to production (astro.kbhat.io).
- Pushing any other branch builds a preview version without touching production.
