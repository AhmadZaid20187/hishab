"use client";

import { useState, useTransition } from "react";
import { Button, FieldError, Form, Input, Label, Modal, Spinner, TextField, toast } from "@heroui/react";
import { createCategory, updateCategory } from "@/actions/categories";
import CategoryIcon from "@/components/categories/CategoryIcon";
import { CATEGORY_COLORS, CATEGORY_ICONS, CATEGORY_NAME_MAX } from "@/lib/categories";

// The inside of the add/edit modal. With a category it edits, without it adds.
export default function CategoryForm({ type, category, onClose }) {
  const [name, setName] = useState(category?.name ?? "");
  const [icon, setIcon] = useState(category?.icon ?? "other");
  const [color, setColor] = useState(category?.color ?? "blue");
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event) {
    event.preventDefault();
    if (isPending) return;
    setError("");

    startTransition(async () => {
      try {
        const result = category
          ? await updateCategory({ id: category.id, name, icon, color })
          : await createCategory({ type, name, icon, color });
        if (result?.error) {
          setError(result.error);
          return;
        }
        toast.success(category ? "Category saved." : "Category added.");
        onClose();
      } catch {
        setError("Couldn't reach Hishab. Check your internet and try again.");
      }
    });
  }

  return (
    <Form onSubmit={handleSubmit} className="flex min-h-0 flex-col">
      <Modal.Header>
        <Modal.Heading>{category ? "Edit category" : `New ${type} category`}</Modal.Heading>
      </Modal.Header>

      <Modal.Body className="flex flex-col gap-5 p-1">
        <TextField
          value={name}
          onChange={(value) => {
            setName(value);
            setError("");
          }}
          isRequired
          fullWidth
          autoFocus
          autoComplete="off"
          maxLength={CATEGORY_NAME_MAX}
          validate={(value) => (value && !value.trim() ? "Enter a name." : null)}
        >
          <Label>Name</Label>
          <Input variant="secondary" />
          <FieldError />
        </TextField>

        <fieldset>
          <legend className="mb-2 text-sm font-medium">Icon</legend>
          <div className="grid grid-cols-6 gap-2">
            {CATEGORY_ICONS.map((option) => (
              <label
                key={option}
                title={option}
                className="flex cursor-pointer justify-center rounded-xl p-0.5 ring-focus has-checked:ring-2 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus"
              >
                <input
                  type="radio"
                  name="icon"
                  value={option}
                  aria-label={option}
                  checked={icon === option}
                  onChange={() => setIcon(option)}
                  className="sr-only"
                />
                <CategoryIcon icon={option} color={icon === option ? color : "gray"} />
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-2 text-sm font-medium">Color</legend>
          <div className="flex flex-wrap gap-3">
            {Object.entries(CATEGORY_COLORS).map(([option, hex]) => (
              <label
                key={option}
                title={option}
                className="size-10 cursor-pointer sm:size-8 rounded-full ring-focus ring-offset-2 ring-offset-overlay has-checked:ring-2 has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-focus"
                style={{ backgroundColor: hex }}
              >
                <input
                  type="radio"
                  name="color"
                  value={option}
                  aria-label={option}
                  checked={color === option}
                  onChange={() => setColor(option)}
                  className="sr-only"
                />
              </label>
            ))}
          </div>
        </fieldset>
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
        <Button type="submit" isPending={isPending}>
          {isPending && <Spinner color="current" size="sm" />}
          {category ? "Save" : "Add category"}
        </Button>
      </Modal.Footer>
    </Form>
  );
}
