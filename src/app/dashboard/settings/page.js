import GoogleButton from "@/components/auth/GoogleButton";
import DeleteAccount from "@/components/settings/DeleteAccount";
import NameForm from "@/components/settings/NameForm";
import PasswordForm from "@/components/settings/PasswordForm";
import SetPassword from "@/components/settings/SetPassword";
import Panel from "@/components/ui/Panel";
import { auth } from "@/lib/auth";
import { getGoogleError } from "@/lib/auth-errors";
import { DEMO_LABEL, isDemoUser } from "@/lib/demo";
import { getGoogleKeys } from "@/lib/google";
import { requireUser } from "@/lib/session";
import { getLoginMethods } from "@/lib/user";

export const metadata = { title: "Settings" };

export default async function SettingsPage({ searchParams }) {
  const user = await requireUser();
  const { internalAdapter } = await auth.$context;
  const { hasPassword, hasGoogle } = getLoginMethods(await internalAdapter.findAccounts(user.id));
  const googleError = getGoogleError((await searchParams).error); // after connecting failed
  const email = isDemoUser(user) ? DEMO_LABEL : user.email;

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
      <p className="mt-1 text-muted">Your name, password and account.</p>
      <div className="mt-6 flex max-w-xl flex-col gap-4">
        <Panel title="Profile" description={<span className="wrap-anywhere">{email}</span>}>
          <NameForm name={user.name} />
        </Panel>
        {hasPassword ? (
          <Panel title="Password" description="Changing it logs you out on your other devices.">
            <PasswordForm />
          </Panel>
        ) : (
          <Panel
            title="Password"
            description="You log in with Google and have no password. Setting one logs you out on all your devices."
          >
            <SetPassword email={email} />
          </Panel>
        )}
        {(hasGoogle || getGoogleKeys()) && (
          <Panel
            title="Google"
            description={
              hasGoogle
                ? "Connected. You can log in with Google."
                : "Connect the Google account that has the same email, to log in with it too."
            }
          >
            {!hasGoogle && (
              <div className="flex flex-col items-start gap-4">
                <GoogleButton
                  connect
                  callbackURL="/dashboard/settings"
                  errorCallbackURL="/dashboard/settings"
                >
                  Connect Google
                </GoogleButton>
                {googleError && (
                  <p role="alert" className="text-sm text-danger">
                    {googleError}
                  </p>
                )}
              </div>
            )}
          </Panel>
        )}
        <Panel
          title="Delete account"
          description="Deletes your account, transactions, budgets and categories for good."
        >
          <DeleteAccount email={email} hasPassword={hasPassword} hasGoogle={getGoogleKeys() !== null} />
        </Panel>
      </div>
    </>
  );
}
