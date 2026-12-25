"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, FieldError, Form, Input, Label, Spinner, TextField, toast } from "@heroui/react";
import { authClient } from "@/lib/auth-client";
import { getAuthError } from "@/lib/auth-errors";
import { USER_NAME_MAX } from "@/lib/user";

export default function NameForm({ name: savedName }) {
  const router = useRouter();
  const [name, setName] = useState(savedName);
  const [error, setError] = useState("");
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (isPending) return;
    setError("");
    setIsPending(true);

    const cleanName = name.trim();
    const message = await getAuthError(authClient.updateUser({ name: cleanName }));
    setIsPending(false);
    if (message) {
      setError(message);
      return;
    }
    setName(cleanName);
    toast.success("Name saved.");
    router.refresh(); // the top bar shows the name too
  }

  return (
    <Form method="post" className="flex flex-col items-start gap-4" onSubmit={handleSubmit}>
      <TextField
        value={name}
        onChange={setName}
        isRequired
        fullWidth
        maxLength={USER_NAME_MAX}
        autoComplete="name"
        validate={(value) => (value && !value.trim() ? "Enter your name." : null)}
      >
        <Label>Name</Label>
        <Input variant="secondary" />
        <FieldError />
      </TextField>
      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
      <Button type="submit" isPending={isPending} isDisabled={name.trim() === savedName}>
        {isPending && <Spinner color="current" size="sm" />}
        Save name
      </Button>
    </Form>
  );
}
