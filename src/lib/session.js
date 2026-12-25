import "server-only";
import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { client } from "@/lib/db";
import { isDemoUser } from "@/lib/demo";
import { refreshDemoData } from "@/lib/demo-data";

// The current session ({ user, session }), or null when signed out.
// cache() means a layout and its page share one lookup per request.
export const getSession = cache(async () => {
  const requestHeaders = await headers();
  await client.connect(); // recovers if an earlier connection failed (see db.js)
  return auth.api.getSession({ headers: requestHeaders });
});

// In a new month the demo account gets new sample data, before any page reads it.
// Without it the demo would still work, so an error is only logged.
const keepDemoFresh = cache(async (user) => {
  try {
    await refreshDemoData(user);
  } catch (error) {
    console.error("Refreshing the demo data failed:", error);
  }
});

// For the pages where people log in. Demo visitors can stay, to get their own account.
export async function redirectIfLoggedIn() {
  const session = await getSession();
  if (session && !isDemoUser(session.user)) redirect("/dashboard");
}

// The signed-in user, or a redirect to /login. Call this in every private page.
export async function requireUser() {
  const session = await getSession();
  if (!session) redirect("/login");
  if (isDemoUser(session.user)) await keepDemoFresh(session.user);
  return session.user;
}
