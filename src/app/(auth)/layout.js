import Link from "next/link";
import Logo from "@/components/ui/Logo";

// Shared by the log in, sign up and password pages. The pages themselves send
// logged-in users to the dashboard, because /reset-password must open for them.
export default function AuthLayout({ children }) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-12">
      <Link href="/" className="rounded-lg py-1 text-2xl font-semibold tracking-tight">
        <Logo />
      </Link>
      {children}
    </main>
  );
}
