"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@heroui/react";
import { authClient } from "@/lib/auth-client";

export default function SignOutButton() {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);
  const [failed, setFailed] = useState(false);

  async function handleSignOut() {
    setFailed(false);
    setIsPending(true);
    try {
      const { error } = await authClient.signOut();
      if (error) throw error;
      router.replace("/signin");
      router.refresh();
    } catch {
      setFailed(true);
      setIsPending(false);
    }
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <Button variant="secondary" isPending={isPending} onPress={handleSignOut}>
        {isPending ? "Signing out..." : "Sign out"}
      </Button>
      {failed && (
        <p role="alert" className="text-sm text-danger">
          Couldn&apos;t sign you out. Try again.
        </p>
      )}
    </div>
  );
}
