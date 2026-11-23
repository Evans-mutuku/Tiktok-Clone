# Backend API

Node 20.12+ · TypeScript (strict, ESM) · Express 5 · Prisma 6 + PostgreSQL · firebase-admin · zod · pino · vitest

The client signs in with Firebase and sends `Authorization: Bearer <Firebase ID token>`.
The server verifies the token with firebase-admin and links it to a `users` row by `firebase_uid`.
Video files live in Firebase Storage. Postgres stores metadata only.

---

## 1. Fill in `.env`

`.env` already exists as a copy of `.env.example`. Fill in the empty values:

### Database: `DATABASE_URL` and `DIRECT_URL`

| Provider | `DATABASE_URL` (pooled, runtime) | `DIRECT_URL` (direct, migrations) |
|---|---|---|
| **Neon** | Dashboard → your project → **Connect** → *Connection pooling* **ON** → copy (the host contains `-pooler`) | Same dialog, *Connection pooling* **OFF** (no `-pooler` in the host) |
| **Supabase** | Project → **Connect** (top bar) → **Transaction pooler** (port `6543`) → copy, replace `[YOUR-PASSWORD]`, append `?pgbouncer=true` | **Connect** → **Session pooler** (port `5432`) or **Direct connection** |
| **Railway** | Postgres service → **Variables** → `DATABASE_PUBLIC_URL` | Same value as `DATABASE_URL` |

Both URLs must start with `postgresql://`. Neon URLs should end with `?sslmode=require`.

### Firebase Admin: `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`

1. Open the [Firebase Console](https://console.firebase.google.com) and select your project.
2. Click the gear icon → **Project settings** → **Service accounts** tab.
3. Click **Generate new private key** → **Generate key**. A JSON file downloads.
4. Copy these fields from the JSON:
   - `project_id` → `FIREBASE_PROJECT_ID`
   - `client_email` → `FIREBASE_CLIENT_EMAIL`
   - `private_key` → `FIREBASE_PRIVATE_KEY`. Paste it **on one line, inside double quotes**, keeping every `\n` exactly as it appears in the JSON:
     ```
     FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvQIBADAN...\n-----END PRIVATE KEY-----\n"
     ```

**Alternative:** save the JSON file in `backend/` as `serviceAccountKey.json` (git ignores it) and set
`GOOGLE_APPLICATION_CREDENTIALS=./serviceAccountKey.json`. The three variables above are then ignored.

### Storage: `FIREBASE_STORAGE_BUCKET`

Firebase Console → **Build → Storage** → the bucket name at the top of the **Files** tab, without `gs://`
(for example `my-project.firebasestorage.app` or `my-project.appspot.com`).

### Everything else

`NODE_ENV`, `PORT` (default `5000`) and `CLIENT_URL` (default `http://localhost:5173`, comma-separated for several
origins) already have working defaults.

## 2. Install and set up the database

```bash
npm install        # also runs `prisma generate`
npm run setup      # checks .env → prisma generate → migrate dev (init) → seed
```

If anything in `.env` is missing or malformed, `setup` (and the server) stops with **one** message that lists every
problem and where to find each value. It does not touch the database in that case.

## 3. Run it

```bash
npm run dev
```

Then open <http://localhost:5000/api/v1/health>. You should see `"status":"ok"` with `"db":{"status":"up"}`.

---

## Scripts

| Script | What it does |
|---|---|
| `dev` | Start with hot reload (tsx watch, pretty logs) |
| `build` / `start` | Compile to `dist/` / run the compiled server |
| `typecheck` | `tsc --noEmit` over src, tests, prisma and scripts |
| `test` | vitest + supertest (Firebase and Prisma are mocked, so no secrets are needed) |
| `env:check` | Validate `.env` without starting the server |
| `db:generate` | `prisma generate` |
| `db:migrate` | `prisma migrate dev` (create and apply a new migration after editing `schema.prisma`) |
| `db:deploy` | `prisma migrate deploy` (production: apply existing migrations) |
| `db:studio` | Browse data in Prisma Studio |
| `db:seed` | Seed 3 users, 6 videos, likes, follows and hashtags (safe to rerun) |
| `db:reset` | Drop everything, reapply migrations and reseed |
| `setup` | One-shot first-time setup (see above) |

## API (prefix `/api/v1`)

Every success is `{ "success": true, "data": ... }`. Every error is
`{ "success": false, "error": { "code", "message", "details?" } }`.

| Method | Path | Auth | Notes |
|---|---|---|---|
| GET | `/health` | public | Uptime and DB check (`SELECT 1`). Returns **503** when the DB is down |
| POST | `/auth/sync` | required | Upserts the user from the token → `{ user, needsOnboarding }` |
| GET | `/users/me` | required | 404 `USER_NOT_SYNCED` if `/auth/sync` hasn't run yet |
| PATCH | `/users/me` | required | `username`, `displayName`, `bio`, `avatarUrl` |
| GET | `/users/check-username?username=` | public | `{ username, available }` |
| GET | `/users/:username` | optional | Public profile. Adds `isFollowing` when the viewer is signed in |

Usernames are 3-24 characters: lowercase letters, numbers, `_` and `.`. Input is trimmed and lowercased.

Rate limits: 600 requests per 15 minutes per IP on `/api`, plus 30 per minute on write routes.

## Project layout

```
prisma/            schema.prisma, seed.ts, migrations/ (created by `npm run setup`)
scripts/           check-env.ts
src/config/        env (zod, fails fast), firebase, prisma, logger
src/middleware/    auth (requireAuth / optionalAuth), validate, errorHandler, rateLimit
src/modules/<x>/   x.routes.ts → x.controller.ts (thin) → x.service.ts (logic) + x.schema.ts (zod)
src/routes.ts      mounts module routers under /api/v1
src/app.ts         express app (exported, no listen), used by the tests
src/server.ts      listen + graceful shutdown (SIGINT/SIGTERM → close server → disconnect Prisma)
tests/             vitest + supertest
```

Modules `videos`, `feed`, `likes`, `comments`, `follows`, `search` and `notifications` are placeholders. Each folder has a
TODO README.

## Deploying (Render / Railway)

- Build command: `npm install && npm run build && npm run db:deploy`
- Start command: `npm start`
- Set the same env vars in the host's dashboard, with `NODE_ENV=production`. Add your deployed frontend URL to
  `CLIENT_URL`. `trust proxy` is enabled automatically in production.

---

## Troubleshooting

**`FIREBASE_PRIVATE_KEY ... could not be parsed` / `Failed to parse private key`**
- The value must be wrapped in **double quotes** and stay on one line.
- Keep the `\n` sequences as two literal characters (`\` and `n`). Don't turn them into real line breaks and don't delete them.
- Copy the entire value, including `-----BEGIN PRIVATE KEY-----` and `-----END PRIVATE KEY-----\n`.
- On a hosting dashboard (Render/Railway), paste the key the same way. The server converts `\n` itself.
- Still stuck? Use `GOOGLE_APPLICATION_CREDENTIALS=./serviceAccountKey.json` instead.

**Every request returns `401 INVALID_TOKEN`**
- The client's Firebase project must match `FIREBASE_PROJECT_ID`. A token from project A can't be verified by project B.
- Send the **ID token** (`await user.getIdToken()`), not the access or refresh token.

**CORS errors in the browser (`403 CORS_BLOCKED` or "No 'Access-Control-Allow-Origin' header")**
- Add the exact origin to `CLIENT_URL`: scheme + host + port, no trailing slash, e.g. `http://localhost:5173`.
  Use commas for several: `http://localhost:5173,https://myapp.vercel.app`.
- `http://127.0.0.1:5173` and `http://localhost:5173` are different origins.
- Restart the server after editing `.env`.

**Pooled vs direct URL (migrations hang, `prepared statement "s0" already exists`, or `P1001`)**
- The app uses `DATABASE_URL`, which should be the **pooled** URL. Migrations use `DIRECT_URL`, which must be **direct** (non-pooled), because poolers in transaction mode (PgBouncer) don't support the statements Prisma Migrate runs.
- Supabase: the pooled URL is port `6543` and needs `?pgbouncer=true`. The direct or session URL is port `5432`.
- Neon: the pooled host contains `-pooler`. The direct host doesn't.
- Railway has no pooler, so use the same URL for both.
- `P1001: Can't reach database server`: check the password, add `?sslmode=require`, and make sure a Neon project isn't suspended (open its dashboard to wake it).

**`/health` returns 503**: the server is running but can't reach Postgres. See the pooled vs direct notes above.

**`Port 5000 is already in use`**: change `PORT` in `.env` (and `VITE_API_URL` in the client).
