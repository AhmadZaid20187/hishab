# Progress

## Done

- Setup: Next.js App Router (JavaScript, src/), Tailwind CSS v4, HeroUI v3, shared MongoDB client (src/lib/db.js), .env.example
- Log in: Better Auth with email and password. /login and /register (first named /signin and /signup) share one form (src/components/auth/AuthForm.js) and send logged-in users to /dashboard. Server config in src/lib/auth.js, requireUser() and getSession() in src/lib/session.js
- Dashboard layout: src/app/dashboard/layout.js with a sidebar, a top bar (page title, user menu with log out) and a slide-in menu on phones. Parts are in src/components/dashboard; links are listed in nav.js there. Placeholder pages: Overview, Transactions, Budgets, Categories, Settings. The layout and every page call requireUser()
- Categories (/dashboard/categories): Expense and Income sections, add and edit in a modal, delete with a confirmation, duplicate name message, loading and empty states. A category's type can't change after it is created. "categories" collection with userId as a string and a unique index on userId + type + name that ignores upper/lower case (src/lib/categories-db.js). Reads in src/queries/categories.js, server actions in src/actions/categories.js, choices and defaults in src/lib/categories.js. New users get 13 defaults from a Better Auth hook; scripts/add-default-categories.mjs adds them to users with none
- Transactions (/dashboard/transactions): add and edit in a modal, delete with a confirmation, table on desktop and cards on phones, filters (note, type, category, dates) and page number kept in the URL, 10 per page, loading, empty and no results states. "transactions" collection: amount is a whole number in poisha (1250.50 is 125050), date is a "YYYY-MM-DD" string, categoryId is an ObjectId, index on userId + date + createdAt (src/lib/transactions-db.js). Reads in src/queries/transactions.js, server actions in src/actions/transactions.js, money and date helpers in src/lib/format.js. A category that has transactions can't be deleted. Both delete dialogs use src/components/ui/ConfirmDelete.js
- Overview (/dashboard): month picker kept in the URL (?month=2026-12, current month in Asia/Dhaka by default), four summary cards with the change from the previous month, spending donut (top 5 and Other categories), income and expenses bars for 6 months, latest 5 transactions, loading and empty states. Totals are worked out by aggregation in src/queries/overview.js and never saved. Parts are in src/components/overview, month helpers in src/lib/month.js. The page is in the src/app/dashboard/(overview) folder so its loading skeleton isn't used by the other pages. Transaction actions also refresh the overview
- Budgets (/dashboard/budgets): one limit per expense category and month, month picker in the URL, summary (budgeted, spent, remaining), cards with a progress bar and status (normal below 80%, warning 80% to 100%, over above 100%), add and edit in a modal, delete with a confirmation, copy last month's budgets, loading and empty states. "budgets" collection with a unique index on userId + categoryId + month (src/lib/budgets-db.js). Spent is worked out from transactions in src/queries/budgets.js and never saved. Actions in src/actions/budgets.js, status rules in src/lib/budgets.js. The overview lists budgets near or over their limit. A category that has transactions or budgets can't be deleted. All actions call refreshPages() (src/lib/refresh-pages.js). Shared parts (month picker, amount field, panel, summary card) are in src/components/ui

## Later

- Forgot password and email verification (both need an email sender)
- Better Auth's rate limit is kept in memory; store it in MongoDB before deploying to Vercel

## Next

- Settings page (still a placeholder)
