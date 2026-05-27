# Lumina AI Platform Setup

## Environment variables

Add the following values to your environment or `.env` file. Do not commit secret keys.

- `NEXT_PUBLIC_SUPABASE_URL` — your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — public Supabase anon key for browser auth
- `NEXT_PUBLIC_APP_URL` — application URL used for OAuth redirects
- `NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET` — bucket name for screenshots (default: `screenshots`)
- `SUPABASE_SERVICE_ROLE_KEY` — Supabase service role key, server-only
- `GEMINI_API_KEY` — AI model key used for Gemini-style analysis
- `LIGHTHOUSE_API_KEY` — Google PageSpeed API key for Lighthouse audits
- `PLAYWRIGHT_BROWSERS_PATH` — set to `0` when using Playwright package-installed browsers

## Supabase schema

The project uses the following tables:

- `profiles`
  - `id`, `full_name`, `username`, `avatar_url`, `email`, `created_at`, `updated_at`
- `reports`
  - `id`, `user_id`, `website_url`, `status`, `overall_score`, `title`, `created_at`, `updated_at`
- `analysis_results`
  - `id`, `report_id`, `ux_score`, `seo_score`, `accessibility_score`, `performance_score`, `insights`, `recommendations`, `details`, `created_at`
- `screenshots`
  - `id`, `report_id`, `image_url`, `device_type`, `created_at`
- `subscriptions`
  - `id`, `user_id`, `plan`, `usage_count`, `renewal_date`, `created_at`

## Supabase setup

1. Create a Supabase project.
2. Enable Google and GitHub OAuth providers and add your `NEXT_PUBLIC_APP_URL` as the redirect URI.
3. Create a storage bucket named `screenshots` or set `NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET` to your bucket name.
4. Add the SQL schema from `supabase/migrations/001_init.sql` to your Supabase SQL editor.
5. Configure row-level security and policies using the provided migration file.

## Deployment

- Build: `npm run build`
- Development: `npm run dev`
- Use Vercel environment variables for production and ensure `SUPABASE_SERVICE_ROLE_KEY` is kept secret.

## Notes

- Frontend auth uses Supabase OAuth and email sign-in.
- Backend APIs validate tokens and use the Supabase service role key on the server.
- Playwright captures screenshots in the backend and stores them in Supabase Storage.
- Lighthouse audits run with the Google PageSpeed API.
- Gemini analysis uses the configured `GEMINI_API_KEY`.
