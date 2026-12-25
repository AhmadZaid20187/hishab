"use client";

import { useEffect, useState } from "react";
import { Button, Spinner } from "@heroui/react";
import { authClient } from "@/lib/auth-client";
import { getAuthError } from "@/lib/auth-errors";

function GoogleLogo() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="size-4">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

// Goes to Google and comes back to callbackURL, or to errorCallbackURL with
// ?error=... in the address. With connect it adds Google to the open account.
export default function GoogleButton({ connect = false, callbackURL, errorCallbackURL, children, ...props }) {
  const [error, setError] = useState("");
  const [isPending, setIsPending] = useState(false);

  // The browser's back button can bring the page back as it was, still loading
  useEffect(() => {
    const reset = (event) => event.persisted && setIsPending(false);
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);

  async function openGoogle() {
    setError("");
    setIsPending(true);
    const options = { provider: "google", callbackURL, errorCallbackURL };
    const message = await getAuthError(
      connect ? authClient.linkSocial(options) : authClient.signIn.social(options),
    );
    // Without an error the button stays in its loading state until Google opens
    if (message) {
      setError(message);
      setIsPending(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <Button variant="outline" isPending={isPending} onPress={openGoogle} {...props}>
        {isPending ? <Spinner color="current" size="sm" /> : <GoogleLogo />}
        {children}
      </Button>
      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
