"use client";

import { useState, useTransition } from "react";
import { AlertDialog, Button, Spinner, toast } from "@heroui/react";

function DialogContent({ title, children, successText, onDelete, onClose }) {
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    setError("");
    startTransition(async () => {
      try {
        const result = await onDelete();
        if (result?.error) {
          setError(result.error);
          return;
        }
        toast.success(successText);
        onClose();
      } catch {
        setError("Couldn't reach Hishab. Check your internet and try again.");
      }
    });
  }

  return (
    <>
      <AlertDialog.Header>
        <AlertDialog.Icon status="danger" />
        <AlertDialog.Heading className="break-words">{title}</AlertDialog.Heading>
      </AlertDialog.Header>
      <AlertDialog.Body>
        {children}
        {error && (
          <p role="alert" className="pt-2 text-sm text-danger">
            {error}
          </p>
        )}
      </AlertDialog.Body>
      <AlertDialog.Footer>
        <Button variant="tertiary" isDisabled={isPending} onPress={onClose}>
          Cancel
        </Button>
        <Button variant="danger" isPending={isPending} onPress={handleDelete}>
          {isPending && <Spinner color="current" size="sm" />}
          Delete
        </Button>
      </AlertDialog.Footer>
    </>
  );
}

// Asks before deleting. onDelete runs a server action; its { error } is shown here.
// successText is shown after it worked.
export default function ConfirmDelete({ isOpen, onOpenChange, ...content }) {
  return (
    <AlertDialog.Backdrop isOpen={isOpen} onOpenChange={onOpenChange}>
      <AlertDialog.Container>
        <AlertDialog.Dialog className="sm:max-w-md">
          <DialogContent {...content} onClose={() => onOpenChange(false)} />
        </AlertDialog.Dialog>
      </AlertDialog.Container>
    </AlertDialog.Backdrop>
  );
}
