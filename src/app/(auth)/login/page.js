import AuthForm from "@/components/auth/AuthForm";
import TryDemo from "@/components/demo/TryDemo";
import { getDemoLogin } from "@/lib/demo";

export const metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <>
      <AuthForm mode="login" />
      {getDemoLogin() && <TryDemo />}
    </>
  );
}
