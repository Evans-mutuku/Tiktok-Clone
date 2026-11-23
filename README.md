# TikTok-style short-video app

| Folder | What |
|---|---|
| `tiktok_clone_live/` | Frontend: React + Vite + Tailwind + Firebase Auth (port 5173) |
| `backend/` | API: Express 5 + TypeScript + Prisma/PostgreSQL + firebase-admin (port 5000). See [backend/README.md](backend/README.md) |

## First-time setup

Requires Node 20.12+, npm and yarn.

1. **Install everything** (from this folder):
   ```bash
   npm run install:all
   ```
2. **Fill in `backend/.env`.** It's already created. The step-by-step for every value is in
   [backend/README.md](backend/README.md#1-fill-in-env).
3. **Create the database tables and seed data:**
   ```bash
   npm run setup
   ```
4. *(Optional)* Copy `tiktok_clone_live/.env.example` to `tiktok_clone_live/.env`. The API URL already defaults to
   `http://localhost:5000/api/v1`.

## Run

```bash
npm run dev
```

This runs the client and the server together (via `concurrently`):
- Client: <http://localhost:5173>
- API health: <http://localhost:5000/api/v1/health>

## Calling the API from the client

`tiktok_clone_live/src/lib/api.js` attaches the Firebase ID token automatically and unwraps `{ success, data, error }`:

```js
import { api, syncUser, checkUsername, updateMe } from './lib/api';

const { user, needsOnboarding } = await syncUser(); // right after sign-in
const me = await api.get('/users/me');
```

Errors are thrown as `ApiError` with `message`, `status`, `code` and `details`.

## Other root scripts

| Script | What |
|---|---|
| `npm run dev:server` / `npm run dev:client` | Run only one side |
| `npm test` | Backend tests |
| `npm run build` | Build backend and client |
