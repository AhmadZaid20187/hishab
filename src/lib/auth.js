import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware, getSessionFromCtx } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { addDefaultCategories } from "@/lib/categories-db";
import { client, db } from "@/lib/db";
import { deleteUserData } from "@/lib/delete-user-data";
import { DEMO_MESSAGE, isDemoUser } from "@/lib/demo";
import { PASSWORD_MAX, PASSWORD_MIN, USER_NAME_MAX } from "@/lib/user";

// All that a demo visitor's browser may ask Better Auth for. Everything else is
// refused: changing the account, but also listing logins, which would show the
// IP addresses of the other visitors.
const DEMO_PATHS = ["/sign-in/email", "/sign-up/email", "/sign-out"];

// Better Auth server config. It saves its data in the "user", "session", "account",
// "verification" and "rateLimit" collections.
export const auth = betterAuth({
  // From .env.local on your computer, and from the project settings on Vercel
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,

  // Passing client turns on transactions, so sign up saves everything or nothing
  database: mongodbAdapter(db, { client }),

  emailAndPassword: {
    enabled: true,
    minPasswordLength: PASSWORD_MIN,
    maxPasswordLength: PASSWORD_MAX,
  },

  user: {
    deleteUser: {
      enabled: true,
      // An error here stops the account from being deleted
      beforeDelete: async (user) => {
        if (isDemoUser(user)) throw new APIError("FORBIDDEN", { message: DEMO_MESSAGE });
        await deleteUserData(user.id);
      },
    },
  },

  rateLimit: {
    // In MongoDB, so every server shares one count and a restart doesn't reset it.
    // Better Auth only limits in production, not with "npm run dev".
    storage: "database",
    // Better Auth already limits login and password changes like this. Deleting
    // checks a password too, so it must not be a way to guess it.
    customRules: { "/delete-user": { window: 10, max: 3 } },
  },

  hooks: {
    before: createAuthMiddleware(async (context) => {
      // Our own server code has no request, and only reads the session
      if (context.request && !DEMO_PATHS.includes(context.path)) {
        const session = await getSessionFromCtx(context);
        if (session && isDemoUser(session.user)) {
          throw new APIError("FORBIDDEN", { message: DEMO_MESSAGE });
        }
      }
      // Better Auth allows deleting without a password for a day after login
      if (context.path === "/delete-user" && !context.body?.password) {
        throw new APIError("BAD_REQUEST", { message: "Enter your password." });
      }
      if (context.path === "/update-user" && context.body?.name !== undefined) {
        const { name } = context.body;
        if (typeof name !== "string" || !name.trim() || name.length > USER_NAME_MAX) {
          throw new APIError("BAD_REQUEST", {
            message: `Enter a name with ${USER_NAME_MAX} characters or fewer.`,
          });
        }
      }
    }),
  },

  databaseHooks: {
    user: {
      create: {
        // Runs after the new user is saved. Errors are caught, so sign up still
        // works; scripts/add-default-categories.mjs can add the defaults later.
        after: async (user) => {
          try {
            await addDefaultCategories(user.id);
          } catch (error) {
            console.error("Adding default categories failed:", error);
          }
        },
      },
    },
  },

  // Must stay last: lets server actions set cookies
  plugins: [nextCookies()],
});
