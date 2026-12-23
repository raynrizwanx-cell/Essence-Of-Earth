# Essence of Earth

Essence of Earth is a Vite + React storefront for handcrafted soaps and body-care products.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in Vercel.
3. Set the project root directory to `essence-earth-site` if the repository contains more than this app.
4. Vercel will use `npm run build` and publish `dist`; `vercel.json` supplies the Vite configuration and SPA fallback.

CLI deployment:

```bash
npx vercel login
npx vercel
npx vercel --prod
```

When prompted for the project settings, keep `essence-earth-site` as the root and accept the detected Vite framework settings.
