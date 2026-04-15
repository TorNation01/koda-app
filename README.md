# Kōda App

A Next.js + TypeScript starter for the Kōda client, built on Supabase.

## Features
- Email‑magic‑link authentication (Supabase Auth)
- Protected routes using `@supabase/auth-helpers-react`
- Project list with creation form
- Project detail page with task checklist
- Tailwind CSS styling
- Fully typed with TypeScript

## Getting Started
1. **Install dependencies**
   ```bash
   cd projects/koda-app
   npm install
   ```
2. **Create a `.env.local`** (already included) with your Supabase URL & anon key.
3. **Create Supabase tables** (see `supabase/schema.sql`).
4. **Run the dev server**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` and you’ll be prompted to sign‑in via email magic link.

## Deploy
- Connect the repo to Vercel.
- Add the same environment variables (`NEXT_PUBLIC_SUPABASE_URL` & `NEXT_PUBLIC_SUPABASE_ANON_KEY`).
- Vercel will handle the build automatically.
