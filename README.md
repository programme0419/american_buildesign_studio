# American DesignBuild Studio

Single-page marketing site built with React and Vite.

## Run locally

```sh
npm install
npm run dev
```

`npm run build` writes the production site to `dist/`, and `npm run preview` serves that build.

## Deploy to Vercel

Import the Git repository at https://vercel.com/new, or run `npx vercel` in this folder. Vercel detects Vite: the build command is `npm run build` and the output directory is `dist`. No environment variables are needed.

## Where things are

- `src/data.js` — services, concept projects, industry references and reviews
- `src/components/` — one file per page section, plus the dialogs
- `src/styles.css` — all styling
- `public/assets/` — images and brand mark

## Reviews

The cards flow from right to left and can be paused, dragged or stepped. They start paused when the device asks for reduced motion, which includes Windows with animation effects turned off.

The reviews are placeholders. Replace them with authentic reviews you have permission to publish, and add an `author` to each one; cards without an `author` are labeled as samples.

## Before a public launch

- Connect the inquiry form. It only prepares a brief to download or copy and sends nothing.
- Confirm the legal company name, trademark clearance, contact details, and licensing and service wording for each state.
- Add a privacy policy.

Images are conceptual illustrations, not photographs of completed work. The industry references belong to the firms credited and are not the studio's commissions.
