import Sidebar from "@/components/dashboard/Sidebar";
import TopBar from "@/components/dashboard/TopBar";
import DemoBanner from "@/components/demo/DemoBanner";
import { DEMO_LABEL, isDemoUser } from "@/lib/demo";
import { requireUser } from "@/lib/session";

// Layouts don't run again when moving between pages, so every dashboard page
// must also call requireUser() itself.
export default async function DashboardLayout({ children }) {
  const user = await requireUser();
  const isDemo = isDemoUser(user);

  return (
    <div className="flex flex-1">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        {isDemo && <DemoBanner />}
        <TopBar name={user.name} email={isDemo ? DEMO_LABEL : user.email} />
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  );
}
