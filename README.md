# Link Manager

A platform to create, manage and monitor short links.

**Live:** https://linkflow-be60.onrender.com/
(Free hosting sleeps when idle, so the first request can be slow.)

## Features
- Register, log in and log out
- Create, view, edit, delete and copy short links
- Optional expiry date with Active/Expired status
- Visit tracking
- Search, status filter and pagination
- Dashboard with overview cards and insights
- 7-day visit chart on the Analytics page
- Dashboard and analytics refresh every 5 seconds

## Tech Stack
- **Frontend:** React (Vite), React Router, Tailwind CSS
- **Backend:** Node.js, Express, Zod
- **Database:** MongoDB (Mongoose)

## Setup
Requires Node 22 and a MongoDB database.

1. Copy `.env.example` to `backend/.env` and fill in the values.
2. Start the backend:
   ```bash
   cd backend
   npm install
   node --watch server.js
   ```
3. In a second terminal, start the frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
4. Open http://localhost:5173

Run tests with `cd backend && npm test`.

## Deployment (Render)
- **Build:** `npm install --prefix frontend --include=dev && npm run build --prefix frontend && npm install --prefix backend`
- **Start:** `node backend/server.js`
- **Variables:** `MONGO_URI`, `JWT_SECRET`, `NODE_ENV=production`, `NODE_VERSION=22.17.0`

## Architecture
In production, one Express service serves both the API and the React app.

```
backend/
  config/       database connection
  models/       User, Link, DailyVisit
  validators/   request schemas
  controllers/  request logic
  middlewares/  authentication and errors
  routes/       URL mapping
  tests/        unit tests
frontend/src/
  pages/        screens
  components/   reusable UI
  hooks/        data loading
  context/      logged-in user
```

## API
| Method | Path | Purpose |
|---|---|---|
| POST | /api/auth/register | Create account |
| POST | /api/auth/login | Log in |
| POST | /api/auth/logout | Log out |
| GET | /api/auth/me | Current user |
| GET | /api/links?page=&search=&status= | List links |
| POST | /api/links | Create link |
| PATCH | /api/links/:id | Edit link |
| DELETE | /api/links/:id | Delete link |
| GET | /api/dashboard | Overview, insights, chart |
| GET | /r/:code | Public redirect |

## Key Decisions
- **Auth:** JWT in an httpOnly, SameSite=Lax cookie. Passwords are hashed with bcrypt.
- **Access control:** link management queries are scoped to the logged-in user.
- **Status:** derived from the expiry date, so it cannot go stale.
- **Redirects:** 302, so visits and expiry are checked on the server.
- **Counting:** atomic `$inc`, plus one record per link per day.
- **Insights:** rule-based, so they are predictable and need no AI API.
- **Security:** input validation, Helmet headers and rate limiting on login and registration.

## Assumptions
- Each link belongs to one user; there are no teams.
- Daily analytics use UTC dates.

## Trade-offs and Limitations
- A stolen JWT stays valid for up to 1 day, even after logout.No refresh token: sessions end 24 hours after login.
- The rate limiter is in memory, so limits are per server instance.Login and registration share a limit of 20 failed attempts per IP per 15 minutes, so people on one network share it.
- Regex search and skip pagination slow down on large datasets.
- Total and daily counts are separate writes and can differ slightly when redirect fails.
- Visits include bots and repeat clicks.
- Polling sends requests even when nothing has changed.
- The database allows all IPs because the host has no fixed address.
- Unit tests only. No password reset or email verification.

## Future Improvements
API and access-control tests, redirect caching, Atlas Search,
cursor pagination and team access.

## AI Usage
Built with help from an AI assistant for planning and code.