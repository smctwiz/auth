# Auth Practice

Frontend-only project for practicing authentication flows. No backend is included.

```
auth-practice/
└── frontend/   React + TypeScript (Vite)
```

## Run

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

## What's included

- `/login` – login form
- `/register` – registration form
- `/dashboard` – protected page (redirects to `/login` when signed out)

## How it works

There is no mock auth and no `localStorage`. All calls go through `src/api/auth.ts`,
which uses `fetch` against `VITE_API_URL` with `credentials: "include"` (cookie sessions).
Point it at your own backend, or change the client to suit your approach.

Expected endpoints (adjust freely):

| Method | Path             | Body                          | Response              |
|--------|------------------|-------------------------------|-----------------------|
| POST   | `/auth/register` | `{ name, email, password }`   | `{ user }`            |
| POST   | `/auth/login`    | `{ email, password }`         | `{ user }`            |
| POST   | `/auth/logout`   | –                             | 204 / `{}`            |
| GET    | `/auth/me`       | –                             | `{ user }` or 401     |

Errors: return a non-2xx status with `{ "message": "..." }` and it is shown in the form.

The signed-in user is held in React state (`AuthContext`). On page load the app calls
`GET /auth/me` to restore the session, so refresh persistence depends on your backend cookie.
