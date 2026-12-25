"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { Button, Form, Modal, Spinner, toast } from "@heroui/react";
import { createBudget, updateBudget } from "@/actions/budgets";
import CategorySelect from "@/components/categories/CategorySelect";
import AmountField from "@/components/ui/AmountField";
import { amountToText } from "@/lib/format";
import { formatMonth } from "@/lib/month";

// The inside of the add/edit modal. With a budget it edits, without it adds.
export default function BudgetForm({ budget, month, availableCategories, onClose }) {
  // Set once, so the list doesn't change after saving while the modal closes
  const [options] = useState(() =>
    budget
      ? [{ id: budget.categoryId, name: budget.category.name }, ...availableCategories]
      : availableCategories,
  );
  const [categoryId, setCategoryId] = useState(budget?.categoryId ?? null);
  const [limit, setLimit] = useState(budget ? amountToText(budget.limit) : "");
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event) {
    event.preventDefault();
    if (isPending) return;
    setError("");

    startTransition(async () => {
      try {
        const result = budget
          ? await updateBudget({ id: budget.id, categoryId, limit })
          : await createBudget({ month, categoryId, limit });
        if (result?.error) {
          setError(result.error);
          return;
        }
        toast.success(budget ? "Budget saved." : "Budget added.");
        onClose();
      } catch {
        setError("Couldn't reach Hishab. Check your internet and try again.");
      }
    });
  }

  return (
    <Form onSubmit={handleSubmit} className="flex min-h-0 flex-col">
      <Modal.Header>
        <Modal.Heading>{budget ? "Edit budget" : "New budget"}</Modal.Heading>
        <p className="text-sm text-muted">{formatMonth(month)}</p>
      </Modal.Header>

      <Modal.Body className="flex flex-col gap-4 p-1">
        {options.length > 0 ? (
          <>
            <AmountField label="Limit" value={limit} onChange={setLimit} />
            <CategorySelect categories={options} value={categoryId} onChange={setCategoryId} />
          </>
        ) : (
          <p className="text-sm text-muted">
            You have no expense categories without a budget this month.{" "}
            <Link href="/dashboard/categories" className="font-medium text-foreground underline">
              Add a category
            </Link>
          </p>
        )}
      </Modal.Body>

      {/* Outside the scrolling part, so it is always seen */}
      {error && (
        <p role="alert" className="pt-3 text-sm text-danger">
          {error}
        </p>
      )}

      <Modal.Footer>
        <Button variant="tertiary" isDisabled={isPending} onPress={onClose}>
          Cancel
        </Button>
        <Button type="submit" isPending={isPending} isDisabled={options.length === 0}>
          {isPending && <Spinner color="current" size="sm" />}
          {budget ? "Save" : "Add budget"}
        </Button>
      </Modal.Footer>
    </Form>
  );
}
