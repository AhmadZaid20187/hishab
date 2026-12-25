import { authClient } from "@/lib/auth-client";

// The demo account can't ask for or set a password. A visitor who is still in the
// demo wants to do it for their own account, so they leave the demo first.
export async function leaveDemo(isDemo) {
  if (isDemo) await authClient.signOut();
}
