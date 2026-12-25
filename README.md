# Hishab

Hishab is a personal finance app. You save your income and expenses in taka, set monthly budgets,
and see where your money goes, month by month.

**Live app:** https://hishab-save.vercel.app

![The Hishab overview page with summary cards, spending by category, and income and expenses for 6 months](public/hishab-overview.png)

You can try it without an account: press **Try demo** on the home page. The demo is read-only and
uses sample data.

## Features

- **Transactions:** add, edit and delete income and expenses, with a category, date and note.
  Search notes and filter by type, category and dates. The filters are kept in the URL.
- **Overview:** total balance, income, expenses and savings rate for a month, compared with the month
  before. Charts show spending by category, and income and expenses for 6 months.
- **Budgets:** a monthly limit for each expense category. A budget shows a warning from 80% and is
  over above 100%. Last month's budgets can be copied with one button.
- **Categories:** new accounts start with 13, and you can add your own with an icon and color.
- **Account:** sign up and log in with email and password, change your name and password, or delete
  your account with all its data.
- **Demo:** one shared, read-only account whose sample data renews itself each month.
- Works on phones, tablets and computers, and has loading, empty and error states.

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router, Server Actions) and React 19, in JavaScript
- [MongoDB](https://www.mongodb.com) with the official Node.js driver
- [Better Auth](https://www.better-auth.com) for accounts and logins
- [HeroUI](https://heroui.com) 3 and [Tailwind CSS](https://tailwindcss.com) 4
- [Recharts](https://recharts.org) for charts, [Zod](https://zod.dev) for checking input, and
  [Lucide](https://lucide.dev) for icons

## Run it locally

You need Node.js 20.19 or newer and a MongoDB database that supports transactions. MongoDB Atlas does,
and so does a local replica set.

1. Get the code and install the packages:

   ```bash
   git clone https://github.com/AhmadZaid20187/hishab.git
   cd hishab
   npm install
   ```

2. Copy `.env.example` to `.env.local` and fill in the values.

3. Optional: create the demo account and its sample data. It is safe to run more than once.

   ```bash
   node --env-file=.env.local scripts/seed-demo.mjs
   ```

4. Start the app, and open the address it prints:

   ```bash
   npm run dev
   ```

`npm run lint` checks the code, and `npm run build` makes the production build.

## Environment variables

| Name | What it is |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string |
| `MONGODB_DB` | Database name |
| `BETTER_AUTH_SECRET` | At least 32 random characters |
| `BETTER_AUTH_URL` | Address of the app |
| `DEMO_EMAIL` | Email of the demo account (optional) |
| `DEMO_PASSWORD` | Password of the demo account (optional) |

Without the two demo variables, the app works but has no **Try demo** button.

## Problems I solved

- **Exact money.** Decimal numbers can be slightly wrong in JavaScript, so `1250.50 * 100` isn't safe
  for money. Amounts are read as text and saved as whole poisha (৳1,250.50 is `125050`).
  See `src/lib/format.js`.
- **Dates that don't move.** A date saved with a time can become another day in another timezone.
  Dates are saved as plain text like `2026-12-25`, and "this month" is always the month in
  Asia/Dhaka, wherever the server is. See `src/lib/month.js`.
- **Totals that are never out of date.** Balances and budget spending aren't saved. MongoDB works them
  out from the transactions each time. See `src/queries/`.
- **Keeping each user's data private.** Every query and action finds the logged-in user on the server
  and filters by that user. A user id sent by the browser is never used.
- **No duplicates.** Unique indexes stop two categories with the same name, or two budgets for the same
  category and month, even when a button is pressed twice.
- **Deleting an account safely.** The password is checked on the server, and the user's transactions,
  budgets and categories are deleted in one database transaction: all or nothing.
  See `src/lib/delete-user-data.js`.
- **A demo nobody can break.** Every action refuses the demo user on the server. The demo user's browser
  can only ask Better Auth to log in, sign up or log out, so one visitor can't change the password,
  log others out or see their IP addresses. See `src/lib/auth.js`.
- **Demo data that stays fresh.** The first visit in a new month replaces the sample data. Each sample
  transaction has a fixed id and everything is saved in one database transaction, so two visitors at
  once can't create duplicates. See `src/lib/demo-data.js`.
- **Limiting password guesses.** The number of tries is kept in MongoDB, so it is shared by all servers.
  Opening the demo counts too.
