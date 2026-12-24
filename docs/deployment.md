# Deployment

A push to `main` publishes the site. This includes merging a pull request.

`.github/workflows/deploy.yml` installs the dependencies, runs `npm run build` in `web/`, and publishes `web/dist` to GitHub Pages. You can also start it by hand from the repository's Actions tab.

The workflow does not run the tests, so run them before merging:

```bash
cd web
npx tsc
npm test
npx vite build
```

## The site's base path

The live site is under `/Portfolio/`, not at the root of the domain. The workflow passes this to Vite as `VITE_BASE_PATH`, taken from the repository name.

Files in `public/` therefore need `import.meta.env.BASE_URL` in front of their path. A path such as `/images/photo.jpg` works on your computer and fails on the live site.

To test with the live path, in Bash:

```bash
VITE_BASE_PATH=/Portfolio/ npx vite build
VITE_BASE_PATH=/Portfolio/ npx vite preview
```

In Git Bash on Windows, run `export MSYS_NO_PATHCONV=1` first, or the path is changed into a Windows one. In PowerShell:

```powershell
$env:VITE_BASE_PATH = '/Portfolio/'
npx vite build
npx vite preview
```

Then open http://localhost:4173/Portfolio/.

## If something goes wrong

| Problem | Check |
|---|---|
| The page is blank or files give 404 | The base path. It must match the repository name. |
| An image works locally but not live | Its path is missing `import.meta.env.BASE_URL`. |
| The live site did not change | The latest run in the Actions tab, then reload without the cache. |
| The site shows raw project files | Another workflow is also deploying to Pages. Only `deploy.yml` should. |
| Nothing deploys | Settings, Pages, Source must be "GitHub Actions". |
