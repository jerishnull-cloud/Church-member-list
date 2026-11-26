# CHURCH CONNECT

Church Connect is a React application built with Vite.

## Production readiness

The current application is a frontend-only prototype. Supabase authentication, database access, storage, and Row Level Security are not implemented. The Supabase environment variables below are examples for future integration and are not currently read by the application. Do not use this deployment with real member information until authentication, database policies, and server-side authorization have been implemented and tested.

## Local development

Requirements: Node.js and npm.

```powershell
npm ci
Copy-Item .env.example .env.local
npm run dev
```

Replace the placeholder values in `.env.local` only after creating or selecting a Supabase project. `.env.local` is ignored by Git.

To validate the production bundle locally:

```powershell
npm run lint
npm run build
npm run preview
```

## Environment variables

Vite embeds variables prefixed with `VITE_` into browser-delivered code. These variables must contain public values only:

- `VITE_SUPABASE_URL`: the Supabase project's API URL.
- `VITE_SUPABASE_ANON_KEY`: the project's publishable key (or legacy anon key).

Never put a Supabase service-role/secret key, database password, or other privileged credential in a `VITE_` variable, frontend source, or `.env.example`. The publishable/anon key is not a substitute for Row Level Security.

## GitHub setup

The current Git repository root is above this project directory, and this project is not tracked by that repository. Do not stage or push from the parent directory. To give this project its own GitHub repository:

1. Create an empty GitHub repository; do not initialize it with a README or other files.
2. From PowerShell, initialize and inspect the project repository:

   ```powershell
   Set-Location 'C:\Users\Kingr\Downloads\CHURCH-CONNECT'
   git init -b main
   git status --short
   git add .
   git diff --cached --name-only
   ```

3. Before committing, confirm that `.env`, `.env.local`, other local environment files, and credentials are not staged. `.env.example` is safe to commit because it contains placeholders only.
4. Commit and connect the empty GitHub repository:

   ```powershell
   git commit -m "Prepare Church Connect for deployment"
   git remote add origin https://github.com/YOUR_GITHUB_NAME/YOUR_REPOSITORY.git
   git push -u origin main
   ```

The final command publishes the commit to GitHub. Review the staged file list and approve that publication before running it.

## Vercel deployment

No deployment has been performed.

1. Import the project's GitHub repository into Vercel. Set the project root to `.`.
2. Use the Vite preset, install command `npm ci`, build command `npm run build`, and output directory `dist`. These build settings are also recorded in `vercel.json`.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as Vercel environment variables only after a Supabase project exists and the application has been integrated with it. Select the appropriate Production, Preview, and Development environments.
4. Deploy only after reviewing the project settings and explicitly approving the deployment.
5. After Vercel assigns the intended production domain, configure Supabase Auth URL settings as described below, then redeploy if environment variables were changed.
6. Verify direct navigation and refresh on `/about`, `/members`, and other client-side routes. `vercel.json` rewrites requests to the React app entry point.

## Supabase production URL and Auth redirects

No Supabase project URL, credentials, or Auth URL settings are present in this project, so the production domain and redirect allowlist cannot be verified here.

After you have a Supabase project and approved Vercel domain:

1. In Supabase, open **Authentication → URL Configuration**.
2. Set **Site URL** to the exact HTTPS production origin, for example `https://YOUR_PRODUCTION_DOMAIN`.
3. Add the exact production callback/redirect URLs required by the implemented auth flows. Add local development URLs (for example `http://localhost:5173/**`) only if needed.
4. If Vercel Preview deployments need authentication redirects, add a narrowly scoped preview URL pattern or the exact preview domains. Do not allow arbitrary origins.
5. Save the settings and test sign-in, email confirmation, and password reset redirects after those flows exist.

These settings only allow redirects; they do not implement authentication or secure the database. Configure and verify RLS policies before exposing member data.
