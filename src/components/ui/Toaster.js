"use client";

import { Toast } from "@heroui/react";

// Shows the messages sent with toast.success("...") from any client component
// At the top, so they never cover the buttons of a dialog on phones
export default function Toaster() {
  return <Toast.Provider placement="top" />;
}
