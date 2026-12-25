"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Card, Form, Spinner, toast } from "@heroui/react";
import { leaveDemo } from "@/components/auth/leave-demo";
import PasswordField from "@/components/settings/PasswordField";
import { authClient } from "@/lib/auth-client";
import { getAuthError, LINK_EXPIRED } from "@/lib/auth-errors";
import { PASSWORD_MIN } from "@/lib/user";

// token is null when the link has expired, was already used or is wrong
export default function ResetPasswordForm({ token, isDemo }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [repeat, setRepeat] = useState("");
  const [error, setError] = useState(token ? "" : LINK_EXPIRED);
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (isPending) return;
    setError("");
    setIsPending(true);

    const message = await getAuthError(
      leaveDemo(isDemo).then(() => authClient.resetPassword({ newPassword: password, token })),
    );
    if (message) {
      setError(message);
      setIsPending(false);
      return;
    }
    // The button stays in its loading state until the log in page opens
    toast.success("Password saved. Log in with it.");
    router.replace("/login");
    router.refresh();
  }

  if (error === LINK_EXPIRED) {
    return (
      <Card className="w-full max-w-sm p-6">
        <Card.Header>
          <h1 className="text-xl font-semibold">This link doesn&apos;t work</h1>
          <Card.Description role="alert">
            {LINK_EXPIRED} Links work once, for 1 hour.
          </Card.Description>
        </Card.Header>
        <Card.Content>
          <Link href="/forgot-password" className="button button--primary w-full">
            Get a new link
          </Link>
        </Card.Content>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-sm p-6">
      <Card.Header>
        <h1 className="text-xl font-semibold">Set a new password</h1>
        <Card.Description>This logs you out on all your devices.</Card.Description>
      </Card.Header>
      <Card.Content>
        <Form method="post" className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <PasswordField
            label="New password"
            description={`At least ${PASSWORD_MIN} characters`}
            autoComplete="new-password"
            minLength={PASSWORD_MIN}
            value={password}
            onChange={setPassword}
          />
          <PasswordField
            label="New password again"
            autoComplete="new-password"
            validate={(value) => (value && value !== password ? "The passwords don't match." : null)}
            value={repeat}
            onChange={setRepeat}
          />
          {error && (
            <p role="alert" className="text-sm text-danger">
              {error}
            </p>
          )}
          <Button type="submit" fullWidth isPending={isPending}>
            {isPending && <Spinner color="current" size="sm" />}
            Save password
          </Button>
        </Form>
      </Card.Content>
    </Card>
  );
}
