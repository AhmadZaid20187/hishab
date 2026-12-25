"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Card, Description, FieldError, Form, Input, Label, Spinner, TextField } from "@heroui/react";
import { authClient } from "@/lib/auth-client";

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

function errorMessage(error) {
  if (error.code === "INVALID_EMAIL_OR_PASSWORD") return "Wrong email or password.";
  if (error.code?.startsWith("USER_ALREADY_EXISTS")) {
    return "An account with this email already exists. Log in instead.";
  }
  if (error.status === 429) return "Too many tries. Wait a moment and try again.";
  if (error.status >= 400 && error.status < 500 && error.message) return error.message;
  return "Something went wrong. Please try again.";
}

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

    try {
      const result = isRegister
        ? await authClient.signUp.email({ name: form.get("name").trim(), email, password })
        : await authClient.signIn.email({ email, password });

      if (result.error) {
        setError(errorMessage(result.error));
        setIsPending(false);
        return;
      }
    } catch {
      setError("Couldn't reach Hishab. Check your internet and try again.");
      setIsPending(false);
      return;
    }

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
              maxLength={60}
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
            minLength={isRegister ? 8 : undefined}
            maxLength={128}
            autoComplete={isRegister ? "new-password" : "current-password"}
          >
            <Label>Password</Label>
            <Input variant="secondary" />
            {isRegister && <Description>At least 8 characters</Description>}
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

      <Card.Footer className="justify-center gap-1 text-sm">
        <span className="text-muted">{text.question}</span>
        <Link href={text.link.href} className="font-medium underline underline-offset-4">
          {text.link.label}
        </Link>
      </Card.Footer>
    </Card>
  );
}
