import PlaceholderPage from "@/components/dashboard/PlaceholderPage";
import { requireUser } from "@/lib/session";

export const metadata = { title: "Settings" };

export default async function SettingsPage() {
  await requireUser();

  return (
    <PlaceholderPage
      title="Settings"
      description="Your account and preferences."
      emptyTitle="No settings yet"
      emptyText="Options for your account will appear here."
    />
  );
}
