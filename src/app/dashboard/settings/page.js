import DeleteAccount from "@/components/settings/DeleteAccount";
import NameForm from "@/components/settings/NameForm";
import PasswordForm from "@/components/settings/PasswordForm";
import Panel from "@/components/ui/Panel";
import { DEMO_LABEL, isDemoUser } from "@/lib/demo";
import { requireUser } from "@/lib/session";

export const metadata = { title: "Settings" };

export default async function SettingsPage() {
  const user = await requireUser();
  const email = isDemoUser(user) ? DEMO_LABEL : user.email;

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
      <p className="mt-1 text-muted">Your name, password and account.</p>
      <div className="mt-6 flex max-w-xl flex-col gap-4">
        <Panel title="Profile" description={<span className="wrap-anywhere">{email}</span>}>
          <NameForm name={user.name} />
        </Panel>
        <Panel title="Password" description="Changing it logs you out on your other devices.">
          <PasswordForm />
        </Panel>
        <Panel
          title="Delete account"
          description="Deletes your account, transactions, budgets and categories for good."
        >
          <DeleteAccount email={email} />
        </Panel>
      </div>
    </>
  );
}
