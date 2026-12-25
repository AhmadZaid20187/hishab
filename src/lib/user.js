// Used by the forms and the server
export const USER_NAME_MAX = 60;
export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 128;

// Someone without a password must have logged in this recently to delete their account
export const FRESH_LOGIN_MINUTES = 10;
export const LOGIN_TOO_OLD = `You logged in more than ${FRESH_LOGIN_MINUTES} minutes ago. Log in again, then delete your account.`;

// How a user can log in, from their rows in Better Auth's "account" collection
export function getLoginMethods(accounts) {
  return {
    hasPassword: accounts.some(({ providerId, password }) => providerId === "credential" && password),
    hasGoogle: accounts.some(({ providerId }) => providerId === "google"),
  };
}
