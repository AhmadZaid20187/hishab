// Turns Better Auth's answers into messages for the user

export const LINK_EXPIRED = "This link has expired or was already used.";

const GOOGLE_ERRORS = {
  account_not_linked:
    "This email already has a password. Log in with it, then connect Google in Settings.",
  access_denied: "Google login was cancelled.",
  email_does_not_match: "Choose the Google account that has the same email as your Hishab account.",
  account_already_linked_to_different_user:
    "That Google account is already connected to another Hishab account.",
};

// The message for ?error=... in the address after a failed Google login
export function getGoogleError(code) {
  if (!code) return "";
  return Object.hasOwn(GOOGLE_ERRORS, code)
    ? GOOGLE_ERRORS[code]
    : "Google login didn't work. Please try again.";
}

function getMessage(error) {
  if (error.code === "INVALID_EMAIL_OR_PASSWORD") return "Wrong email or password.";
  if (error.code === "INVALID_PASSWORD") return "Your current password is wrong.";
  if (error.code?.startsWith("USER_ALREADY_EXISTS")) {
    return "An account with this email already exists. Log in instead.";
  }
  if (error.code === "INVALID_TOKEN") return LINK_EXPIRED;
  if (error.status === 401) return "You are logged out. Log in and try again.";
  if (error.status === 429) return "Too many tries. Wait a moment and try again.";
  if (error.status >= 400 && error.status < 500 && error.message) return error.message;
  return "Something went wrong. Please try again.";
}

// Waits for an authClient call. Returns "" when it worked, or the message.
export async function getAuthError(request) {
  try {
    const { error } = await request;
    return error ? getMessage(error) : "";
  } catch {
    return "Couldn't reach Hishab. Check your internet and try again.";
  }
}
