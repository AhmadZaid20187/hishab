import "server-only";

export const DEMO_MESSAGE = "This is a read-only demo. Sign up to add your own data.";

// What every create, update and delete action returns for the demo user
export const DEMO_ERROR = { error: DEMO_MESSAGE };

// Shown instead of the demo account's real email
export const DEMO_LABEL = "Shared demo account";

// Read when needed, so a build without them still works
export function getDemoLogin() {
  const email = process.env.DEMO_EMAIL?.trim().toLowerCase();
  const password = process.env.DEMO_PASSWORD;
  return email && password ? { email, password } : null;
}

export function isDemoUser(user) {
  const email = process.env.DEMO_EMAIL?.trim().toLowerCase();
  return Boolean(email) && user.email.toLowerCase() === email;
}

