# Slop Central

Slop, but make it good. A public site of really good slop bowls, every one built from
four parts: a **base**, a **protein**, a **sauce** and **toppings**.

- **Slopopedia** (`/slopopedia`): the searchable index of bowls. Live.
- **Slopagram** (`/slopagram`): a feed of photos people send of bowls they made. Coming soon.
- **Slop or Not** (`/slop-or-not`): voting on submitted bowls. Coming soon.

The site opens straight to the feed, and anyone can browse without an account. Signing in
(Google, from the Profile tab) lets people like bowls, comment, recommend their own bowls for
review, and earn XP, levels and badges. The Google accounts in `ADMIN_EMAIL` become admins.

| Role | Can do |
|---|---|
| Visitor | Browse every bowl and read comments |
| Member | Like, comment, recommend bowls (reviewed before they go live), earn XP and badges |
| Moderator | Everything a member can, plus review recommended bowls and delete comments |
| Admin | Everything, plus add, edit and delete any bowl, and manage members at `/kitchen/members` |

Built on its own database and photo storage, separate from any other site.

## Donate button

The home page, every bowl page and `/donate` link to a charity's Every.org donation page, so
donations go straight to the charity and never pass through this site. It defaults to Feeding
America. To switch, set `DONATE_CHARITY_NAME` and `DONATE_EVERYORG_SLUG` (the end of the
charity's `every.org/<slug>` page, or its EIN) in Vercel and redeploy. The site has no ads.

## XP, levels and badges

| Action | XP |
|---|---|
| Visiting while signed in (once a day, Pacific time) | 5 |
| Liking someone else's bowl (once per bowl) | 1 |
| A helpful comment on someone else's bowl (first per bowl, 3 a day) | 3 |
| Someone liking a bowl you recommended (once per person) | 3 |
| A bowl you recommended going live | 30 |

Ranks, ten levels each: Taste Tester, Bowl Builder, Sauce Whisperer, Slop Scholar, Slop Legend.
Points live in `lib/xp-rules.ts`, the curve in `lib/levels.ts`, badges in `lib/badges.ts`.

## Tech stack

- **Next.js 16** (App Router) + TypeScript + Tailwind CSS 4
- **Prisma 6** + **PostgreSQL** (Neon)
- **Auth.js v5** with Google (optional accounts, Prisma adapter, signed-cookie sessions)
- **Vercel Blob** for bowl photos

## Running without a database

Leave `DATABASE_URL` unset and the site runs read-only on the two launch bowls in
`lib/sample-bowls.ts`, with sign-in switched off. Preview deploys use this, so the look can be checked before any
database exists. The kitchen says when no database is connected.

## Local development

```bash
npm install
cp .env.example .env      # fill in what you need
npx prisma migrate dev    # only with a DATABASE_URL
npx prisma db seed        # optional: adds the launch bowls as live bowls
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
| `ADMIN_EMAIL` | Google account(s) that become admins, comma-separated |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob key for photos (or `BLOB_STORE_ID` with Vercel's OIDC) |

## Deploying (Vercel)

1. In the Vercel project's Storage tab, create a Neon Postgres database and connect it to
   this project. That sets `DATABASE_URL` and `DATABASE_URL_UNPOOLED`. (Any other Postgres
   works too; set those two names yourself.) Neon's free plan wakes up on its own, where a
   free Supabase project pauses after a week without visits. `vercel.json` runs
   `prisma migrate deploy` on production builds only, and only when `DATABASE_URL` is set.
2. In Google Cloud, make an OAuth client (Web application) with the authorized redirect URI
   `https://<domain>/api/auth/callback/google`. Name the consent screen "Slop Central" and
   publish it to production, or only listed test users will be able to sign in.
3. Set `AUTH_SECRET`, `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET` and `ADMIN_EMAIL`.
4. Connect a **public** Blob store under the project's Storage tab.
5. Redeploy, sign in from the Profile tab, and run `npx prisma db seed` against the production
   database to load the launch bowls (or add bowls from `/kitchen`).

If photo uploads fail on the live site, sign in and open `/api/blob/upload?check=1`.

## Project structure

- `app/` pages: home (the feed), `slopopedia/`, `profile/`, `recommend/`, `slopagram/`,
  `slop-or-not/`, `kitchen/` (staff)
- `app/slopopedia/[slug]/actions.ts` likes and comments; `app/recommend/actions.ts` member
  recommendations; `app/kitchen/actions.ts` review, editing and members (all check roles)
- `lib/xp.ts` the XP ledger and badge awards
- `lib/bowls.ts` where bowls come from (database, or samples when there's none)
- `lib/validations/bowl.ts` the bowl form's rules
- `components/bowl/` the bowl card, diagram, part chips and Slopopedia search
- `proxy.ts` sends signed-out visitors from the kitchen to the profile page to sign in
