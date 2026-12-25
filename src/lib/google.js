import "server-only";

// Null without the keys. Then there is no Google login, and its buttons are hidden.
export function getGoogleKeys() {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
  return clientId && clientSecret ? { clientId, clientSecret } : null;
}
