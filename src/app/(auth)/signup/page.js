import AuthForm from "@/components/auth/AuthForm";

export const metadata = { title: "Create account" };

export default function SignUpPage() {
  return <AuthForm mode="signup" />;
}
