"use client";

import { useState } from "react";
import { AlertDialog, Button, Modal } from "@heroui/react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import CategoryForm from "@/components/categories/CategoryForm";
import CategoryIcon from "@/components/categories/CategoryIcon";
import DeleteCategoryDialog from "@/components/categories/DeleteCategoryDialog";

const SECTIONS = [
  { type: "expense", title: "Expense", emptyText: "Add one to group what you spend." },
  { type: "income", title: "Income", emptyText: "Add one to group what you earn." },
];

export default function CategoriesManager({ categories }) {
  // What the modals show is kept apart from whether they are open, so the
  // content doesn't disappear during the closing animation
  const [form, setForm] = useState({ type: "expense" });
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  function openForm(type, category) {
    setForm({ type, category });
    setIsFormOpen(true);
  }

  function openDelete(category) {
    setToDelete(category);
    setIsDeleteOpen(true);
  }

  return (
    <div className="mt-6 flex flex-col gap-8">
      {SECTIONS.map(({ type, title, emptyText }) => {
        const items = categories.filter((category) => category.type === type);
        return (
          <section key={type} aria-labelledby={`${type}-heading`}>
            <div className="flex items-center justify-between gap-4">
              <h2 id={`${type}-heading`} className="text-lg font-semibold">
                {title} <span className="font-normal text-muted">{items.length}</span>
              </h2>
              <Button
                size="sm"
                variant="secondary"
                aria-label={`Add ${type} category`}
                onPress={() => openForm(type)}
              >
                <Plus aria-hidden="true" className="size-4" />
                Add
              </Button>
            </div>

            {items.length === 0 ? (
              <div className="mt-3 rounded-2xl border border-dashed px-6 py-10 text-center">
                <p className="font-medium">No {type} categories yet</p>
                <p className="text-sm text-muted">{emptyText}</p>
              </div>
            ) : (
              <ul className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {items.map((category) => (
                  <li key={category.id} className="flex items-center gap-3 rounded-2xl bg-surface p-3">
                    <CategoryIcon icon={category.icon} color={category.color} />
                    <span className="min-w-0 flex-1 truncate font-medium" title={category.name}>
                      {category.name}
                    </span>
                    <div className="flex">
                      <Button
                        isIconOnly
                        size="sm"
                        variant="ghost"
                        aria-label={`Edit ${category.name}`}
                        onPress={() => openForm(type, category)}
                      >
                        <Pencil aria-hidden="true" className="size-4" />
                      </Button>
                      <Button
                        isIconOnly
                        size="sm"
                        variant="ghost"
                        aria-label={`Delete ${category.name}`}
                        onPress={() => openDelete(category)}
                      >
                        <Trash2 aria-hidden="true" className="size-4" />
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}

      <Modal.Backdrop isOpen={isFormOpen} onOpenChange={setIsFormOpen}>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />
            <CategoryForm {...form} onClose={() => setIsFormOpen(false)} />
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>

      <AlertDialog.Backdrop isOpen={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <AlertDialog.Container>
          <AlertDialog.Dialog className="sm:max-w-md">
            {toDelete && (
              <DeleteCategoryDialog category={toDelete} onClose={() => setIsDeleteOpen(false)} />
            )}
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </div>
  );
}
