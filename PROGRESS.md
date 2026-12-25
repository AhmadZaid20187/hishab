# Progress

## Done

- Setup: Next.js App Router (JavaScript, src/), Tailwind CSS v4, HeroUI v3, shared MongoDB client (src/lib/db.js), .env.example
- Log in: Better Auth with email and password. /login and /register (first named /signin and /signup) share one form (src/components/auth/AuthForm.js) and send logged-in users to /dashboard. Server config in src/lib/auth.js, requireUser() and getSession() in src/lib/session.js
- Dashboard layout: src/app/dashboard/layout.js with a sidebar, a top bar (page title, user menu with log out) and a slide-in menu on phones. Parts are in src/components/dashboard; links are listed in nav.js there. Placeholder pages: Overview, Transactions, Budgets, Categories, Settings. The layout and every page call requireUser()
- Categories (/dashboard/categories): Expense and Income sections, add and edit in a modal, delete with a confirmation, duplicate name message, loading and empty states. A category's type can't change after it is created. "categories" collection with userId as a string and a unique index on userId + type + name that ignores upper/lower case (src/lib/categories-db.js). Reads in src/queries/categories.js, server actions in src/actions/categories.js, choices and defaults in src/lib/categories.js. New users get 13 defaults from a Better Auth hook; scripts/add-default-categories.mjs adds them to users with none

## Later

- Forgot password and email verification (both need an email sender)
- Better Auth's rate limit is kept in memory; store it in MongoDB before deploying to Vercel

## Next

- Transactions, then budgets and charts on Overview. Decide what happens to transactions when their category is deleted
