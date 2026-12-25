import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { client, db } from "@/lib/db";

// Better Auth server config. It reads BETTER_AUTH_SECRET and BETTER_AUTH_URL
// from .env.local, and saves its data in the "user", "session", "account" and
// "verification" collections.
export const auth = betterAuth({
  // Passing client turns on transactions, so sign up saves everything or nothing
  database: mongodbAdapter(db, { client }),

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
  },

  // Must stay last: lets server actions set cookies
  plugins: [nextCookies()],
});
