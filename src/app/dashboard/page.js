import SignOutButton from "@/components/auth/SignOutButton";
import { requireUser } from "@/lib/session";

export const metadata = { title: "Dashboard" };

// Placeholder: shows who is signed in until the first real feature
export default async function DashboardPage() {
  const user = await requireUser();

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-4 py-12">
      <div>
        <h1 className="text-2xl font-semibold">Hello, {user.name}</h1>
        <p className="text-muted">Signed in as {user.email}</p>
      </div>
      <SignOutButton />
    </main>
  );
}
