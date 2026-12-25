import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";
import { getSession, redirectIfLoggedIn } from "@/lib/session";

export const metadata = { title: "Forgot password" };

export default async function ForgotPasswordPage() {
  await redirectIfLoggedIn();
  // Only demo visitors are still logged in here
  return <ForgotPasswordForm isDemo={Boolean(await getSession())} />;
}
