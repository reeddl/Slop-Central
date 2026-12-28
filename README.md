# Slop Central

Slop, but make it good. A public site of really good slop bowls, every one built from
four parts: a **base**, a **protein**, a **sauce** and **toppings**.

- **Slopopedia** (`/slopopedia`): the searchable index of bowls. Live.
- **Slopagram** (`/slopagram`): a feed of photos people send of bowls they made. Coming soon.
- **Slop or Not** (`/slop-or-not`): voting on submitted bowls. Coming soon.

Anyone can browse without signing in. Only the Google accounts listed in `ADMIN_EMAIL` can
sign in, at `/kitchen`, to add, edit and delete bowls.

Started as a copy of the PDT cookbook's stack (Next.js, Prisma, Auth.js, Vercel Blob), with
its own database and photo storage so the two sites never share recipes.

## Tech stack

- **Next.js 16** (App Router) + TypeScript + Tailwind CSS 4
- **Prisma 6** + **PostgreSQL** (Neon)
- **Auth.js v5** with Google, editors only (no user table; sessions are signed cookies)
- **Vercel Blob** for bowl photos

## Running without a database

Leave `DATABASE_URL` unset and the site runs read-only on the six starter bowls in
`lib/sample-bowls.ts`. Preview deploys use this, so the look can be checked before any
database exists. The kitchen says when no database is connected.

## Local development

```bash
npm install
cp .env.example .env      # fill in what you need
npx prisma migrate dev    # only with a DATABASE_URL
npx prisma db seed        # optional: adds the starter bowls as live bowls
npm run dev
```

Checks: `npm test`, `npm run lint`, `npm run build`.

## Environment variables

| Variable | What it's for |
|---|---|
| `DATABASE_URL` | Pooled Postgres connection string (runtime). Blank = sample bowls, read-only |
| `DATABASE_URL_UNPOOLED` | Direct (unpooled) Postgres connection string, for migrations |
| `AUTH_SECRET` | Session signing secret: `openssl rand -base64 32` |
| `AUTH_GOOGLE_ID` / `AUTH_GOOGLE_SECRET` | Google OAuth client |
| `ADMIN_EMAIL` | Google account(s) allowed to sign in and edit, comma-separated |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob key for photos (or `BLOB_STORE_ID` with Vercel's OIDC) |

## Deploying (Vercel)

1. In the Vercel project's Storage tab, create a Neon Postgres database and connect it to
   this project. That sets `DATABASE_URL` and `DATABASE_URL_UNPOOLED`. (Any other Postgres
   works too; set those two names yourself.) Neon's free plan wakes up on its own, where a
   free Supabase project pauses after a week without visits. `vercel.json` runs
   `prisma migrate deploy` on production builds only, and only when `DATABASE_URL` is set.
2. Add your production domain's callback, `https://<domain>/api/auth/callback/google`, to the
   Google OAuth client's authorized redirect URIs.
3. Set `AUTH_SECRET`, `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET` and `ADMIN_EMAIL`.
4. Connect a **public** Blob store under the project's Storage tab.
5. Redeploy, sign in at `/kitchen`, and either add bowls or run `npx prisma db seed` locally
   against the production database to start with the starter bowls.

If photo uploads fail on the live site, sign in and open `/api/blob/upload?check=1`.

## Project structure

- `app/` pages: home, `slopopedia/`, `slopagram/`, `slop-or-not/`, `login/`, `kitchen/` (editing)
- `app/kitchen/actions.ts` server actions that save bowls (all check the editor session)
- `lib/bowls.ts` where bowls come from (database, or samples when there's none)
- `lib/validations/bowl.ts` the bowl form's rules
- `components/bowl/` the bowl card, diagram, part chips and Slopopedia search
- `proxy.ts` sends signed-out visitors away from `/kitchen`
