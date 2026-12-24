# Portfolio

Personal portfolio of Ahmed Wageeh. React, TypeScript, Vite and Tailwind CSS. The app is in `web/`.

## Git workflow

Follow this in every session, without being asked again.

1. **Start of a session:** before the first change, update `main` and create a new branch from it. Never work directly on `main`.
   - Name it by the work: `feat/...`, `fix/...`, `docs/...` or `chore/...`, for example `feat/booking-demo`.
   - If there are uncommitted changes you did not make, ask before moving or committing them.
2. **End of every task or plan:** run the checks below, then make a new commit.
   - Use the existing message style: `feat(web): ...`, `fix(web): ...`, `docs: ...`.
   - Commit only files that belong to the task. Never commit secrets.
   - If a check fails, fix it first. If you cannot, say so and do not hide it.
3. **End of the session's work:** push the branch and open a pull request into `main`.
   - If the branch already has an open pull request, push to it instead of opening another.
   - Say what changed and how it was tested.
   - If `gh` is not available, push the branch and give Ahmed the GitHub link that opens the pull request.
4. **Never** merge a pull request, push to `main` or force-push unless Ahmed asks. A push to `main` publishes the live site.

## Checks

Run in `web/`:

- `npx tsc`
- `npm test`
- `npx vite build`

`npm run build` also regenerates the tracked CV PDF, so use it only when the CV content changes.

For visual changes, also look at the page in a browser: phone and desktop, light and dark, English and Arabic.

## Project rules

- **Two languages:** every visible text needs English and Arabic (`src/content/en.ts`, `src/content/ar.ts`). Arabic is right to left, so use `ms-`/`me-`/`ps-`/`pe-`/`start`/`end`, not left/right.
- **Files in `public/`:** build their URLs with `import.meta.env.BASE_URL`. The live site is under `/Portfolio/`.
- **Routing uses the URL hash.** Case studies are `#/projects/<id>/<section>`. Build links with `caseStudyPath()`.
- **Colors** come from the tokens in `src/index.css`. Seat yellow is a background color with `text-ink` on it, never a text color.
- **Be truthful:** do not invent projects, skills, numbers or experience. .NET is something Ahmed is learning, not a professional specialization.
