import { auth } from "@/lib/auth";
import { client } from "@/lib/db";
import { getDemoLogin } from "@/lib/demo";

// Logs the visitor in to the shared demo account. The email and password are
// added here, on the server, and never sent to the browser.
export async function POST(request) {
  const login = getDemoLogin();
  if (!login) return Response.json({ message: "The demo isn't set up yet." }, { status: 503 });

  const headers = new Headers(request.headers);
  headers.delete("content-length");
  headers.set("content-type", "application/json");

  await client.connect(); // recovers if an earlier connection failed (see db.js)
  // Through Better Auth's handler and not auth.api, because only the handler
  // counts tries (3 in 10 seconds, the same count as normal logins)
  const response = await auth.handler(
    new Request(new URL("/api/auth/sign-in/email", request.url), {
      method: "POST",
      headers,
      body: JSON.stringify(login),
    }),
  );

  if (response.status === 429) {
    return Response.json({ message: "Too many tries. Wait a moment and try again." }, { status: 429 });
  }
  if (!response.ok) {
    console.error("Demo log in failed with status", response.status);
    return Response.json({ message: "The demo isn't available right now." }, { status: 503 });
  }

  // Only the cookie. Better Auth's answer also has the demo email in it.
  const result = Response.json({ ok: true });
  for (const cookie of response.headers.getSetCookie()) result.headers.append("set-cookie", cookie);
  return result;
}
