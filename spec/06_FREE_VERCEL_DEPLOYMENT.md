# 06 · Free Vercel deployment

## Target

Build one personal, non-commercial project for the Vercel Hobby plan using a free vercel.app subdomain. Stay within plan limits. Use a static React build plus a Python function. No always-on Python process, paid database, hosted OCR, custom domain purchase or paid add-on. A Vercel account is required for the owner to retain and administer a project. Visitors do not need accounts. If the project becomes an institutional service, recheck eligibility, security and data governance before rollout.

## Local development

Deliver npm scripts called dev, lint, typecheck, test, build and test:e2e. Pin a supported Node release and Python runtime, keep runtime requirements separate from dev requirements, and include a blank .env.example with variable names only. Exclude .env files, virtual environments, .vercel, private data and test artifacts from Git and deployment uploads. Never omit the public frontend build inputs or api directory.

Example Windows PowerShell commands after the repository exists and the developer has installed its prerequisites.

```powershell
npm ci
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements-dev.txt
.\.venv\Scripts\python.exe -m pytest
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Have requirements-dev.txt include requirements.txt, Uvicorn, pytest and HTTP test dependencies. Configure a local server command that reads private local variables and starts the FastAPI application. With a local development environment file, an example API command is `.\.venv\Scripts\python.exe -m uvicorn api.rep:app --env-file .env.local --port 8000`. Include the necessary dotenv support. In another terminal use `npm run dev`. Proxy only /api to the local Python process, preserving the intended origin checks. Also test the integrated Vercel runtime. Do not assume Vite alone starts Python.

## Deployment sequence

1. Verify that the owner's selected Vercel team is on the free Hobby plan and that this personal project fits it. Keep the owner’s repository private. Do not include submitted backups, hardcoded credentials or source copies of the old tracker in public assets.
2. Use an authorised existing Vercel connection or let the owner sign in with `npx vercel login`. From the repository root run `npx vercel link`. Alternatively import the private Git repository in the Vercel dashboard. Keep this a single project.
3. Select the Vite frontend configuration, project root containing package.json and api, build command `npm run build`, output folder `dist`. Keep api/rep.py at the repository root under api. Do not put Python source in dist. Hash navigation needs no catch-all rewrite. Keep /api/rep outside any SPA fallback.
4. In Project Settings, Environment Variables, set REP_PASSWORD, REP_SESSION_SECRET and REP_VAULT_SECRET as private secrets. Set separate test values for Preview. Do not prefix them with VITE_. Keep the Production vault key stable. Redeploy after configuration changes. Do not echo secrets into logs, scripts, screenshots or build output.
5. Deploy a preview with `npx vercel deploy`. Verify / loads HTML, static assets resolve, GET /api/rep returns JSON, invalid access fails, a disposable Rep session works and the student path never prompts for credentials. Python returning HTML, 404 or 405 is a failed deployment. Inspect function routing and detection before proceeding.
6. After tests and authorisation, run `npx vercel deploy --prod`. Verify the production URL in a private browser with no Vercel account and with the Rep workspace locked. Check that deployment protection does not present a Vercel login to public students. Do not change unrelated team security settings.
7. Record the verified URL, deployment date, source revision, supported browsers and plan. A preview is separate from production. Only claim live status after verifying it. Keep the previous deployment for rollback. Back up browser data before changing domains or schemas.

## Troubleshooting

| Symptom | Check |
|---|---|
| Public site works, Rep fails | Inspect Python function logs with redaction, runtime version, dependency manifest, route and secret scope |
| Browser receives index HTML at the API | Remove catch-all rewrites swallowing the function. Verify the correct project root |
| Records appear missing | Check browser, origin, local/private mode and profile selector. Restore an authorised JSON export |
| Rep roster unreadable after release | Preserve encrypted data, verify vault key version and recover from backup before further changes |
| Quota or payment request | Stop the paid operation. Keep local calculator access and explain which feature hit a limit |

Follow current [Vite deployment guidance](https://vercel.com/docs/frameworks/frontend/vite), [Python runtime](https://vercel.com/docs/functions/runtimes/python), [FastAPI integration](https://vercel.com/docs/frameworks/backend/fastapi), [CLI deployment guide](https://vercel.com/docs/projects/deploy-from-cli), [project settings](https://vercel.com/docs/project-configuration/project-settings), [Hobby plan](https://vercel.com/docs/plans/hobby) and [terms](https://vercel.com/legal/terms).
