"use client";

import { useState } from "react";
import { Button, Form, Spinner, toast } from "@heroui/react";
import PasswordField from "@/components/settings/PasswordField";
import { authClient } from "@/lib/auth-client";
import { getAuthError } from "@/lib/auth-errors";
import { PASSWORD_MIN } from "@/lib/user";

const EMPTY = { current: "", next: "", repeat: "" };

export default function PasswordForm() {
  const [values, setValues] = useState(EMPTY);
  // A new number gives new fields, so clearing them doesn't show "required" errors
  const [round, setRound] = useState(0);
  const [error, setError] = useState("");
  const [isPending, setIsPending] = useState(false);

  const field = (key) => ({
    value: values[key],
    onChange: (value) => setValues((old) => ({ ...old, [key]: value })),
  });

  async function handleSubmit(event) {
    event.preventDefault();
    if (isPending) return;
    setError("");
    setIsPending(true);

    const message = await getAuthError(
      authClient.changePassword({
        currentPassword: values.current,
        newPassword: values.next,
        revokeOtherSessions: true,
      }),
    );
    setIsPending(false);
    if (message) {
      setError(message);
      return;
    }
    setValues(EMPTY);
    setRound((old) => old + 1);
    toast.success("Password changed.");
  }

  return (
    <Form method="post" className="flex flex-col items-start gap-4" onSubmit={handleSubmit}>
      <div key={round} className="flex w-full flex-col gap-4">
        <PasswordField label="Current password" autoComplete="current-password" {...field("current")} />
        <PasswordField
          label="New password"
          description={`At least ${PASSWORD_MIN} characters`}
          autoComplete="new-password"
          minLength={PASSWORD_MIN}
          {...field("next")}
        />
        <PasswordField
          label="New password again"
          autoComplete="new-password"
          validate={(value) =>
            value && value !== values.next ? "The new passwords don't match." : null
          }
          {...field("repeat")}
        />
      </div>
      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
      <Button type="submit" isPending={isPending}>
        {isPending && <Spinner color="current" size="sm" />}
        Change password
      </Button>
    </Form>
  );
}
