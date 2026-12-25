"use client";

import { useState, useTransition } from "react";
import { AlertDialog, Button, Spinner } from "@heroui/react";
import { deleteCategory } from "@/actions/categories";

// The inside of the delete confirmation
export default function DeleteCategoryDialog({ category, onClose }) {
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    setError("");
    startTransition(async () => {
      try {
        const result = await deleteCategory(category.id);
        if (result?.error) setError(result.error);
        else onClose();
      } catch {
        setError("Couldn't reach Hishab. Check your internet and try again.");
      }
    });
  }

  return (
    <>
      <AlertDialog.Header>
        <AlertDialog.Icon status="danger" />
        <AlertDialog.Heading className="break-words">Delete {category.name}?</AlertDialog.Heading>
      </AlertDialog.Header>
      <AlertDialog.Body>
        <p>This {category.type} category will be deleted. You can&apos;t undo this.</p>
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
