"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, Card, FieldError, Form, Input, Label, Spinner, TextField } from "@heroui/react";
import { leaveDemo } from "@/components/auth/leave-demo";
import { authClient } from "@/lib/auth-client";
import { getAuthError } from "@/lib/auth-errors";

export default function ForgotPasswordForm({ isDemo }) {
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState("");
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (isPending) return;
    const email = new FormData(event.currentTarget).get("email").trim();
    setError("");
    setIsPending(true);

    const message = await getAuthError(
      leaveDemo(isDemo).then(() => authClient.requestPasswordReset({ email })),
    );
    setIsPending(false);
    if (message) setError(message);
    else setIsSent(true);
  }

  return (
    <Card className="w-full max-w-sm p-6">
      <Card.Header>
        <h1 className="text-xl font-semibold">Forgot password</h1>
        <Card.Description>
          {isSent ? "Check your email." : "Enter your email and we'll send you a link to set a new one."}
        </Card.Description>
      </Card.Header>

      <Card.Content>
        {isSent ? (
          // The same for every email, so nobody can find out who has an account
          <div role="status" className="flex flex-col gap-2 text-sm">
            <p>If this email has an account, we sent a link.</p>
            <p className="text-muted">
              It works for 1 hour. Look in your spam folder too if you can&apos;t find it.
            </p>
          </div>
        ) : (
          <Form method="post" className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <TextField name="email" type="email" isRequired fullWidth autoComplete="email">
              <Label>Email</Label>
              <Input variant="secondary" placeholder="you@example.com" />
              <FieldError />
            </TextField>
            {error && (
              <p role="alert" className="text-sm text-danger">
                {error}
              </p>
            )}
            <Button type="submit" fullWidth isPending={isPending}>
              {isPending && <Spinner color="current" size="sm" />}
              Send link
            </Button>
          </Form>
        )}
      </Card.Content>

      <Card.Footer className="text-sm">
        <Link
          href="/login"
          className="-my-2.5 inline-block py-2.5 font-medium underline underline-offset-4"
        >
          Back to log in
        </Link>
      </Card.Footer>
    </Card>
  );
}
