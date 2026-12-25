import Link from "next/link";
import NavLinks from "@/components/dashboard/NavLinks";
import Logo from "@/components/ui/Logo";

// Desktop only. Phones and small tablets use MobileMenu.
export default function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col gap-6 overflow-y-auto border-r bg-surface px-3 py-5 lg:flex">
      <Link href="/dashboard" className="px-3 text-xl font-semibold tracking-tight">
        <Logo />
      </Link>
      <NavLinks />
    </aside>
  );
}
