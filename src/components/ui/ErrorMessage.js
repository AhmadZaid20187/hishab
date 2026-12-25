"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";

// Used by the error.js files. link is where to go when trying again doesn't help.
export default function ErrorMessage({ error, retry, link }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div role="alert" className="mx-auto max-w-md px-4 py-16 text-center">
      <h1 className="text-2xl font-semibold tracking-tight">Something went wrong</h1>
      <p className="mt-2 text-muted">
        This page couldn&apos;t be loaded. Check your internet and try again. Your saved data is not
        affected.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button onPress={() => retry()}>Try again</Button>
        <Link href={link.href} className="button button--tertiary">
          {link.label}
        </Link>
      </div>
    </div>
  );
}
