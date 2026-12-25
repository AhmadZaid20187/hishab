"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Spinner } from "@heroui/react";

// The other props go to the button
export default function TryDemo(props) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isPending, setIsPending] = useState(false);

  async function openDemo() {
    setError("");
    setIsPending(true);
    try {
      const response = await fetch("/api/demo", { method: "POST" });
      if (response.ok) {
        // The button stays in its loading state until the dashboard opens
        router.push("/dashboard");
        router.refresh();
        return;
      }
      const { message } = await response.json();
      setError(message);
    } catch {
      setError("Couldn't open the demo. Check your internet and try again.");
    }
    setIsPending(false);
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <Button variant="outline" isPending={isPending} onPress={openDemo} {...props}>
        {isPending && <Spinner color="current" size="sm" />}
        Try demo
      </Button>
      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
