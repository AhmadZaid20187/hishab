import "server-only";
import { after } from "next/server";
import { db } from "@/lib/db";
import { isDemoUser } from "@/lib/demo";
import { sendPasswordEmail } from "@/lib/email";

export const RESET_LINK_SECONDS = 60 * 60;

// Each account gets at most this many emails while their links still work, so
// nobody can fill someone's inbox from many IP addresses
const MAX_EMAILS = 3;

// Better Auth calls this when the account exists. after() sends the email once
// the visitor has the answer, and Vercel waits for it. So the answer isn't
// slower for emails that have an account, which would give them away.
export async function sendResetLink({ user, token }) {
  if (isDemoUser(user)) return;

  after(async () => {
    try {
      // Better Auth has already saved this link, so it is counted too
      const links = await db.collection("verification").countDocuments({
        value: user.id,
        identifier: /^reset-password:/,
        expiresAt: { $gt: new Date() },
      });
      if (links > MAX_EMAILS) return;

      // Straight to our page. Better Auth's own link goes through its API, which
      // is closed for a browser that is in the demo.
      const url = new URL("/reset-password", process.env.BETTER_AUTH_URL);
      url.searchParams.set("token", token);
      await sendPasswordEmail({ to: user.email, url: url.href });
    } catch (error) {
      console.error("Sending the password email failed:", error.message);
    }
  });
}
