"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Card, Description, FieldError, Form, Input, Label, Spinner, TextField, toast } from "@heroui/react";
import { authClient } from "@/lib/auth-client";
import { getAuthError } from "@/lib/auth-errors";
import { PASSWORD_MAX, PASSWORD_MIN, USER_NAME_MAX } from "@/lib/user";

const TEXT = {
  login: {
    title: "Log in",
    description: "Welcome back. Enter your email and password.",
    button: "Log in",
    question: "New to Hishab?",
    link: { href: "/register", label: "Create an account" },
  },
  register: {
    title: "Create account",
    description: "Set up your Hishab account.",
    button: "Create account",
    question: "Already have an account?",
    link: { href: "/login", label: "Log in" },
  },
};

// One form for /login and /register
export default function AuthForm({ mode }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isPending, setIsPending] = useState(false);
  const isRegister = mode === "register";
  const text = TEXT[mode];

  async function handleSubmit(event) {
    event.preventDefault();
    if (isPending) return;

    const form = new FormData(event.currentTarget);
    const email = form.get("email").trim();
    const password = form.get("password");

    setError("");
    setIsPending(true);

    const message = await getAuthError(
      isRegister
        ? authClient.signUp.email({ name: form.get("name").trim(), email, password })
        : authClient.signIn.email({ email, password }),
    );
    if (message) {
      setError(message);
      setIsPending(false);
      return;
    }

    toast.success(isRegister ? "Account created." : "You are logged in.");
    // The button stays in its loading state until the dashboard opens
    router.replace("/dashboard");
    router.refresh();
  }

  return (
    <Card className="w-full max-w-sm p-6">
      <Card.Header>
        <h1 className="text-xl font-semibold">{text.title}</h1>
        <Card.Description>{text.description}</Card.Description>
      </Card.Header>

      <Card.Content>
        {/* method="post" keeps the password out of the URL if JavaScript hasn't loaded */}
        <Form method="post" className="flex flex-col gap-4" onSubmit={handleSubmit}>
          {isRegister && (
            <TextField
              name="name"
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
          )}

          <TextField name="email" type="email" isRequired fullWidth autoComplete="email">
            <Label>Email</Label>
            <Input variant="secondary" placeholder="you@example.com" />
            <FieldError />
          </TextField>

          <TextField
            name="password"
            type="password"
            isRequired
            fullWidth
            minLength={isRegister ? PASSWORD_MIN : undefined}
            maxLength={PASSWORD_MAX}
            autoComplete={isRegister ? "new-password" : "current-password"}
          >
            <Label>Password</Label>
            <Input variant="secondary" />
            {isRegister && <Description>At least {PASSWORD_MIN} characters</Description>}
            <FieldError />
          </TextField>

          {error && (
            <p role="alert" className="text-sm text-danger">
              {error}
            </p>
          )}

          <Button type="submit" fullWidth isPending={isPending}>
            {isPending && <Spinner color="current" size="sm" />}
            {text.button}
          </Button>
        </Form>
      </Card.Content>

      <Card.Footer className="flex-col gap-3 text-sm">
        <p>
          <span className="text-muted">{text.question}</span>{" "}
          <Link
            href={text.link.href}
            className="-my-2.5 inline-block py-2.5 font-medium underline underline-offset-4"
          >
            {text.link.label}
          </Link>
        </p>
        {isRegister && (
          <p className="text-center text-muted">
            See what Hishab saves in{" "}
            <Link
              href="/privacy"
              className="-my-2.5 inline-block py-2.5 underline underline-offset-4 hover:text-foreground"
            >
              Privacy
            </Link>
          </p>
        )}
      </Card.Footer>
    </Card>
  );
}
