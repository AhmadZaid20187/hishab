"use client";

import { useState } from "react";
import { Button, Spinner } from "@heroui/react";
import { authClient } from "@/lib/auth-client";
import { getAuthError } from "@/lib/auth-errors";

// For users who only log in with Google. The link proves that the email is theirs.
export default function SetPassword({ email }) {
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState("");
  const [isPending, setIsPending] = useState(false);

  async function sendLink() {
    setError("");
    setIsPending(true);
    const message = await getAuthError(authClient.requestPasswordReset({ email }));
    setIsPending(false);
    if (message) setError(message);
    else setIsSent(true);
  }

  if (isSent) {
    return (
      <p role="status" className="text-sm wrap-anywhere">
        We sent a link to {email}. It works for 1 hour.
      </p>
    );
  }
  return (
    <div className="flex flex-col items-start gap-4">
      <Button isPending={isPending} onPress={sendLink}>
        {isPending && <Spinner color="current" size="sm" />}
        Email me a link to set a password
      </Button>
      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
