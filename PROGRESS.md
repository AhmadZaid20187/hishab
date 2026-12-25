# Progress

## Done

- Setup: Next.js App Router (JavaScript, src/), Tailwind CSS v4, HeroUI v3, shared MongoDB client (src/lib/db.js), .env.example
- Sign in: Better Auth with email and password. /signin and /signup share one form (src/components/auth/AuthForm.js), sign out button, server config in src/lib/auth.js, requireUser() and getSession() in src/lib/session.js. /dashboard is a placeholder that only signed-in users can open

## Later

- Forgot password and email verification (both need an email sender)
- Better Auth's rate limit is kept in memory; store it in MongoDB before deploying to Vercel

## Next

- Choose the first real feature
