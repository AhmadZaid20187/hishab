// Turns Better Auth's answers into messages for the user

function getMessage(error) {
  if (error.code === "INVALID_EMAIL_OR_PASSWORD") return "Wrong email or password.";
  if (error.code === "INVALID_PASSWORD") return "Your current password is wrong.";
  if (error.code?.startsWith("USER_ALREADY_EXISTS")) {
    return "An account with this email already exists. Log in instead.";
  }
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
