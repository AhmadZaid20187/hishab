"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import {
  Button, FieldError, Form, Input, Label, Modal, Spinner, TextField, ToggleButton, ToggleButtonGroup,
  toast,
} from "@heroui/react";
import { createTransaction, updateTransaction } from "@/actions/transactions";
import CategorySelect from "@/components/categories/CategorySelect";
import AmountField from "@/components/ui/AmountField";
import { MAX_DATE, MIN_DATE, amountToText, getLocalToday, isValidDate } from "@/lib/format";
import { NOTE_MAX } from "@/lib/transactions";

// The inside of the add/edit modal. With a transaction it edits, without it adds.
export default function TransactionForm({ transaction, categories, onClose }) {
  const [type, setType] = useState(transaction?.type ?? "expense");
  const [amount, setAmount] = useState(transaction ? amountToText(transaction.amount) : "");
  const [categoryId, setCategoryId] = useState(transaction?.categoryId ?? null);
  // The modal only opens in the browser, so this is the user's own today
  const [date, setDate] = useState(() => transaction?.date ?? getLocalToday());
  const [note, setNote] = useState(transaction?.note ?? "");
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  const options = categories.filter((category) => category.type === type);

  function handleTypeChange(keys) {
    const [nextType] = keys;
    setType(nextType);
    setCategoryId(null); // the old category belongs to the other type
    setError("");
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (isPending) return;
    setError("");

    startTransition(async () => {
      try {
        const input = { type, amount, categoryId, date, note };
        const result = transaction
          ? await updateTransaction({ id: transaction.id, ...input })
          : await createTransaction(input);
        if (result?.error) {
          setError(result.error);
          return;
        }
        toast.success(transaction ? "Transaction saved." : "Transaction added.");
        onClose();
      } catch {
        setError("Couldn't reach Hishab. Check your internet and try again.");
      }
    });
  }

  return (
    <Form onSubmit={handleSubmit} className="flex min-h-0 flex-col">
      <Modal.Header>
        <Modal.Heading>{transaction ? "Edit transaction" : "New transaction"}</Modal.Heading>
      </Modal.Header>

      <Modal.Body className="flex flex-col gap-4 p-1">
        <ToggleButtonGroup
          aria-label="Type"
          fullWidth
          selectionMode="single"
          disallowEmptySelection
          selectedKeys={[type]}
          onSelectionChange={handleTypeChange}
        >
          <ToggleButton id="expense">Expense</ToggleButton>
          <ToggleButton id="income">
            <ToggleButtonGroup.Separator />
            Income
          </ToggleButton>
        </ToggleButtonGroup>

        <AmountField label="Amount" value={amount} onChange={setAmount} />

        {options.length > 0 ? (
          <CategorySelect categories={options} value={categoryId} onChange={setCategoryId} />
        ) : (
          <p className="text-sm text-muted">
            You have no {type} categories.{" "}
            <Link href="/dashboard/categories" className="font-medium text-foreground underline">
              Add one first
            </Link>
          </p>
        )}

        <TextField
          type="date"
          value={date}
          onChange={setDate}
          isRequired
          fullWidth
          validate={(value) => (value && !isValidDate(value) ? "Choose a valid date." : null)}
        >
          <Label>Date</Label>
          <Input variant="secondary" min={MIN_DATE} max={MAX_DATE} />
          <FieldError />
        </TextField>

        <TextField value={note} onChange={setNote} fullWidth autoComplete="off" maxLength={NOTE_MAX}>
          <Label>Note (optional)</Label>
          <Input variant="secondary" />
        </TextField>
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
          {transaction ? "Save" : "Add transaction"}
        </Button>
      </Modal.Footer>
    </Form>
  );
}
