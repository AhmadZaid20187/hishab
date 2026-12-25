"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Avatar, Dropdown, Label, toast } from "@heroui/react";
import { authClient } from "@/lib/auth-client";

// First letters of the first two words: "Ahmad Zaid" -> "AZ"
function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => Array.from(word)[0])
    .join("")
    .toUpperCase();
}

export default function UserMenu({ name, email }) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [failed, setFailed] = useState(false);

  async function handleLogOut() {
    setFailed(false);
    setIsPending(true);
    try {
      const { error } = await authClient.signOut();
      if (error) throw error;
      toast.success("You are logged out.");
      router.replace("/login");
      router.refresh();
    } catch {
      // Open the menu again so the message is seen
      setFailed(true);
      setIsPending(false);
      setIsOpen(true);
    }
  }

  return (
    <Dropdown isOpen={isOpen} onOpenChange={setIsOpen}>
      <Dropdown.Trigger aria-label={`Account menu, ${getInitials(name)}`} className="-m-1 rounded-full p-1">
        <Avatar size="sm">
          <Avatar.Fallback>{getInitials(name)}</Avatar.Fallback>
        </Avatar>
      </Dropdown.Trigger>
      <Dropdown.Popover placement="bottom end" className="w-64">
        <div className="px-4 pt-3 pb-2">
          <p className="text-sm font-medium wrap-anywhere">{name}</p>
          <p className="text-xs wrap-anywhere text-muted">{email}</p>
          {failed && (
            <p role="alert" className="pt-2 text-xs text-danger">
              Couldn&apos;t log you out. Try again.
            </p>
          )}
        </div>
        <Dropdown.Menu
          aria-label="Account"
          disabledKeys={isPending ? ["logout"] : []}
          onAction={(key) => key === "logout" && handleLogOut()}
        >
          <Dropdown.Item id="logout" textValue="Log out" variant="danger">
            <Label>{isPending ? "Logging out..." : "Log out"}</Label>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
}
