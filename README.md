# Sihle Mahlangu Portfolio (React + Vite)

    npm install
    npm run dev       # develop
    npm run build     # production build in dist/ (deploy to Vercel as-is)

## Managing projects: edit only `src/data/projects.js`
- **Add**: copy the commented example at the bottom of the array, uncomment it, give it a unique `id`.
- **Edit / remove**: change or delete the object.
- **Feature**: set `featured: true` (larger title, listed first, first featured project opens by default).
- **Status**: `Planned`, `In Progress` or `Completed`. The badge always shows it.
- **Category**: `Web Applications`, `Desktop Applications`, `Android Applications`, `AI`, `Other`. Filter buttons appear automatically for categories in use. For a new category name, add it to `categoryOrder` to control its position.
- **Images**: drop the file in `public/projects/` and set `image: 'file.webp'`. Empty or missing images fall back to a generated tile.
- **Links**: `github` and `demo` buttons appear only when the URL is not empty.
- **Skills** (`src/data/skills.js`) are linked to projects automatically through each project's `technologies`.
- **Journey** (`src/data/journey.js`), **contact details** (`src/data/site.js`).

## Contact form
Without configuration the form opens the visitor's email app. To send directly, create `.env` with `VITE_FORM_ENDPOINT=<your Formspree URL>`.

## Admin panel (live editing)
Open `/admin` on the deployed site and log in. You can add, edit, reorder, feature and delete projects and upload images; **Save changes to live site** publishes instantly. Saved data lives in Vercel Blob. `src/data/projects.js` stays as the starting set and the fallback.

Setup on Vercel: Project > Storage > create a **Blob** store and connect it to the project; Settings > Environment Variables: add `ADMIN_PASSWORD` and `SESSION_SECRET` (see `.env.example`); redeploy. Local testing of the admin needs `npx vercel dev`.
