import Link from "next/link";
import { redirect } from "next/navigation";
import Logo from "@/components/ui/Logo";
import { isDemoUser } from "@/lib/demo";
import { getSession } from "@/lib/session";

// Shared by /login and /register. Signed-in users go to the dashboard, but
// demo visitors can stay to sign up.
export default async function AuthLayout({ children }) {
  const session = await getSession();
  if (session && !isDemoUser(session.user)) redirect("/dashboard");

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-12">
      <Link href="/" className="rounded-lg py-1 text-2xl font-semibold tracking-tight">
        <Logo />
      </Link>
      {children}
    </main>
  );
}
