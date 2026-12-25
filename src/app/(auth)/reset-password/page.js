import ResetPasswordForm from "@/components/auth/ResetPasswordForm";
import { auth } from "@/lib/auth";
import { client } from "@/lib/db";
import { isDemoUser } from "@/lib/demo";
import { getSession } from "@/lib/session";

// The address has the secret of the link in it, so the browser must not pass it on
export const metadata = { title: "Set a new password", referrer: "no-referrer" };

// Only to show the right thing. Better Auth checks the link again when it is used.
async function isLinkValid(token) {
  if (typeof token !== "string" || !token) return false;
  await client.connect(); // recovers if an earlier connection failed (see db.js)
  const { internalAdapter } = await auth.$context;
  const link = await internalAdapter.findVerificationValue(`reset-password:${token}`);
  return Boolean(link) && link.expiresAt > new Date();
}

export default async function ResetPasswordPage({ searchParams }) {
  const { token } = await searchParams;
  const [isValid, session] = await Promise.all([isLinkValid(token), getSession()]);
  return (
    <ResetPasswordForm
      token={isValid ? token : null}
      isDemo={session !== null && isDemoUser(session.user)}
    />
  );
}
