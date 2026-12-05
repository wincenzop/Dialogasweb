# Dialogas site (Astro + Google Sheet)

## Sheet setup
Tabs `grafikas` and `news`; File → Share → Publish to web → each tab as CSV.
- schedule: `day,time,therapist,type,status`
- news: `title,text,image_url,link,start_date,end_date,active` (dates `YYYY-MM-DD`, active `TRUE`/`FALSE`)
No client data in the sheet (it's public).

## Env
`SCHEDULE_CSV_URL`, `NEWS_CSV_URL` (see .env.example). Unset → uses `data/*.csv`.

## Run
`npm i && npm run dev` / `npm run build`

## Deploy
1. Push to GitHub, import in Netlify/Vercel, add the 2 env vars.
2. Vercel: Project Settings → Git → Deploy Hooks (branch main); save its URL as repo secret `VERCEL_DEPLOY_HOOK` → hourly rebuild via `.github/workflows/rebuild.yml`.
3. Remove `noindex` in `src/layouts/Base.astro` before launch.
