# Liberatory Learners website (GitHub Pages copy)

A static copy of the Liberatory Learners website, which is built and edited in Lovable.

Live at https://wolfwdavid.github.io/ck-liberatory-learners-site/

## How it differs from the Lovable project

- **Static pages.** The Lovable project runs on a server. Here every route is rendered to an HTML file at build time (`vite.config.ts`), because GitHub Pages only serves files.
- **Images.** Lovable serves the images from its own host. Here they are files in `src/assets/`, listed in `src/lib/images.ts`.
- **Contact form.** In Lovable the form saves to a database and emails the owner from the server. Here it posts to [FormSubmit](https://formsubmit.co), which emails the address in the `FORMSUBMIT_TARGET` repository variable. Until that variable is set, the page shows a notice instead of the form.
- **Left out:** the database, Supabase and server code, tests, and the interface components the pages do not use.

This is a copy made on 2026-12-20. Later edits in Lovable do not arrive here on their own.

## Turning on the contact form

```sh
gh variable set FORMSUBMIT_TARGET -R wolfwdavid/ck-liberatory-learners-site -b "name@example.com"
gh workflow run deploy.yml -R wolfwdavid/ck-liberatory-learners-site
```

The first message sent through the form makes FormSubmit email an activation link to that address. Messages are delivered once the link is clicked.

## Development

```sh
npm install
npm run dev
BASE_PATH=/ck-liberatory-learners-site npm run build   # output in dist/client
```

Pushing to `main` builds and publishes through `.github/workflows/deploy.yml`.
