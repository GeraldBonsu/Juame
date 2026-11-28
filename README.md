# Juamé — Solace in every stitch.

Launch site and collector's club for Juamé Studios, Collection 001 — Equinox.

**Stack:** Next.js 16 (App Router) · Tailwind CSS v4 · Supabase (auth, Postgres) · Vercel

## Run locally

```bash
cp .env.example .env.local   # fill in Supabase URL + anon key
npm install
npm run dev
```

## Supabase setup (once)

1. Run `supabase/migrations/0001_init.sql` in the Supabase SQL editor. It creates the waitlist, the 100 artworks, hashed claim codes, collectors and the `redeem_code()` function.
2. Generate the 100 private card codes (stores hashes only; writes the plaintext CSV for the printer — keep it safe, it is gitignored):
   ```bash
   node --env-file=.env.local scripts/generate-codes.mjs
   ```
3. Authentication → URL configuration: set the Site URL to the production domain and add `https://<domain>/auth/callback` as a redirect URL.

## Swapping the hero video

Change `HERO_VIDEO_URL` in `src/lib/site.ts`, or drop an `.mp4` in `public/` and point it at `/your-file.mp4`.

## Adding the Guangzhou photographs

Upload the photos (e.g. to a Supabase Storage bucket) and set `title`, `story` and `image_url` on each row of `public.artworks`. Owners see them on their dashboard and certificate.

## Routes

| Route | |
| --- | --- |
| `/` | Landing page — hero, story, Equinox, collector's card, journey, ecosystem, archive, waitlist |
| `/collectors` | Create account / sign in |
| `/collectors/redeem` | Redeem a private claim code |
| `/collectors/dashboard` | "Your collection." |
| `/collectors/certificate/[edition]` | Printable certificate of authenticity |
