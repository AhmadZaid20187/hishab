# Progress

## Done

- Setup: Next.js App Router (JavaScript, src/), Tailwind CSS v4, HeroUI v3, shared MongoDB client (src/lib/db.js), .env.example
- Log in: Better Auth with email and password. /login and /register (first named /signin and /signup) share one form (src/components/auth/AuthForm.js) and send logged-in users to /dashboard. Server config in src/lib/auth.js, requireUser() and getSession() in src/lib/session.js
- Dashboard layout: src/app/dashboard/layout.js with a sidebar, a top bar (page title, user menu with log out) and a slide-in menu on phones. Parts are in src/components/dashboard; links are listed in nav.js there. Placeholder pages: Overview, Transactions, Budgets, Categories, Settings. The layout and every page call requireUser()

## Later

- Forgot password and email verification (both need an email sender)
- Better Auth's rate limit is kept in memory; store it in MongoDB before deploying to Vercel

## Next

- Categories, then transactions, then charts on Overview
