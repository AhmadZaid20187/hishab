import { redirect } from "next/navigation";
import Logo from "@/components/ui/Logo";
import { getSession } from "@/lib/session";

// Shared by /login and /register. Signed-in users go to the dashboard.
export default async function AuthLayout({ children }) {
  if (await getSession()) redirect("/dashboard");

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-12">
      <p className="text-2xl font-semibold tracking-tight">
        <Logo />
      </p>
      {children}
    </main>
  );
}
