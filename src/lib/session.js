import "server-only";
import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { client } from "@/lib/db";

// The current session ({ user, session }), or null when signed out.
// cache() means a layout and its page share one lookup per request.
export const getSession = cache(async () => {
  const requestHeaders = await headers();
  await client.connect(); // recovers if an earlier connection failed (see db.js)
  return auth.api.getSession({ headers: requestHeaders });
});

// The signed-in user, or a redirect to /signin. Call this in every private page.
export async function requireUser() {
  const session = await getSession();
  if (!session) redirect("/signin");
  return session.user;
}
