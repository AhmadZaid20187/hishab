"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertDialog, Button, Checkbox, FieldError, Form, Input, Label, Spinner, TextField, toast } from "@heroui/react";
import GoogleButton from "@/components/auth/GoogleButton";
import PasswordField from "@/components/settings/PasswordField";
import { authClient } from "@/lib/auth-client";
import { getAuthError } from "@/lib/auth-errors";
import { LOGIN_TOO_OLD } from "@/lib/user";

// Users without a password type their email instead, and must have logged in just
// now. The server checks both (see auth.js).
function DeleteForm({ email, hasPassword, hasGoogle, isPending, setIsPending, onClose }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [typedEmail, setTypedEmail] = useState("");
  const [isSure, setIsSure] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (isPending || !isSure) return;
    setError("");
    setIsPending(true);

    const message = await getAuthError(
      authClient.deleteUser(hasPassword ? { password } : { confirmEmail: typedEmail }),
    );
    if (message) {
      setError(message);
      setIsPending(false);
      return;
    }
    // The button stays in its loading state until the home page opens
    toast.success("Your account was deleted.");
    router.replace("/");
    router.refresh();
  }

  return (
    <Form method="post" onSubmit={handleSubmit} className="flex min-h-0 flex-col">
      <AlertDialog.Header>
        <AlertDialog.Icon status="danger" />
        <AlertDialog.Heading>Delete your account?</AlertDialog.Heading>
      </AlertDialog.Header>
      <AlertDialog.Body className="flex flex-col gap-4 p-1">
        <p className="wrap-anywhere">
          This deletes the account {email} with all its transactions, budgets and categories. You
          can&apos;t undo this.
        </p>
        {hasPassword ? (
          <PasswordField
            label="Your password"
            autoComplete="current-password"
            autoFocus
            value={password}
            onChange={setPassword}
          />
        ) : (
          <TextField
            type="email"
            isRequired
            fullWidth
            autoFocus
            autoComplete="off"
            value={typedEmail}
            onChange={setTypedEmail}
          >
            <Label>Type your email to confirm</Label>
            <Input variant="secondary" />
            <FieldError />
          </TextField>
        )}
        <Checkbox variant="secondary" isSelected={isSure} onChange={setIsSure}>
          <Checkbox.Content>
            <Checkbox.Control className="border border-muted">
              <Checkbox.Indicator />
            </Checkbox.Control>
            Yes, delete my account and all my data
          </Checkbox.Content>
        </Checkbox>
      </AlertDialog.Body>
      {error && (
        <p role="alert" className="pt-3 text-sm text-danger">
          {error}
        </p>
      )}
      {error === LOGIN_TOO_OLD && hasGoogle && (
        <div className="pt-3 pb-4">
          <GoogleButton
            size="sm"
            callbackURL="/dashboard/settings"
            errorCallbackURL="/dashboard/settings"
          >
            Log in again with Google
          </GoogleButton>
        </div>
      )}
      <AlertDialog.Footer>
        <Button variant="tertiary" isDisabled={isPending} onPress={onClose}>
          Cancel
        </Button>
        <Button type="submit" variant="danger" isDisabled={!isSure} isPending={isPending}>
          {isPending && <Spinner color="current" size="sm" />}
          Delete account
        </Button>
      </AlertDialog.Footer>
    </Form>
  );
}

export default function DeleteAccount({ email, hasPassword, hasGoogle }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, setIsPending] = useState(false);

  return (
    <>
      <Button variant="danger" onPress={() => setIsOpen(true)}>
        Delete account
      </Button>
      <AlertDialog.Backdrop isOpen={isOpen} onOpenChange={setIsOpen}>
        <AlertDialog.Container>
          <AlertDialog.Dialog className="sm:max-w-md">
            <DeleteForm
              email={email}
              hasPassword={hasPassword}
              hasGoogle={hasGoogle}
              isPending={isPending}
              setIsPending={setIsPending}
              onClose={() => setIsOpen(false)}
            />
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </>
  );
}
