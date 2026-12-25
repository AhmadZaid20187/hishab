"use client";

import { useState, useTransition } from "react";
import { Button, Modal, Spinner } from "@heroui/react";
import { Copy, Pencil, Plus, Trash2 } from "lucide-react";
import { copyLastMonthBudgets, deleteBudget } from "@/actions/budgets";
import BudgetForm from "@/components/budgets/BudgetForm";
import BudgetProgress from "@/components/budgets/BudgetProgress";
import CategoryIcon from "@/components/categories/CategoryIcon";
import ConfirmDelete from "@/components/ui/ConfirmDelete";
import SummaryCard from "@/components/ui/SummaryCard";
import { formatMoney } from "@/lib/format";
import { formatMonth } from "@/lib/month";

const countBudgets = (count) => `${count} ${count === 1 ? "budget" : "budgets"}`;

function getCopyMessage({ copied, skipped }) {
  if (copied === 0) return "Nothing to copy. These categories already have a budget this month.";
  const skippedText = skipped > 0 ? ` Skipped ${skipped} already set this month.` : "";
  return `Copied ${countBudgets(copied)}.${skippedText}`;
}

function Summary({ budgets }) {
  const budgeted = budgets.reduce((sum, { limit }) => sum + limit, 0);
  const spent = budgets.reduce((sum, budget) => sum + budget.spent, 0);
  const remaining = budgeted - spent;

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <SummaryCard title="Total budgeted" value={formatMoney(budgeted)}>
        {countBudgets(budgets.length)}
      </SummaryCard>
      <SummaryCard title="Spent" value={formatMoney(spent)}>
        In these categories
      </SummaryCard>
      <SummaryCard title="Remaining" value={formatMoney(remaining)}>
        {remaining < 0 ? "Over your total budget" : "Left to spend"}
      </SummaryCard>
    </div>
  );
}

export default function BudgetsManager({ month, budgets, availableCategories }) {
  // As in CategoriesManager: the content stays while a modal closes
  const [editing, setEditing] = useState();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const [copyResult, setCopyResult] = useState(null);
  const [isCopying, startCopy] = useTransition();

  function openForm(budget) {
    setCopyResult(null);
    setEditing(budget);
    setIsFormOpen(true);
  }

  function openDelete(budget) {
    setCopyResult(null);
    setToDelete(budget);
    setIsDeleteOpen(true);
  }

  function handleCopy() {
    setCopyResult(null);
    startCopy(async () => {
      try {
        setCopyResult(await copyLastMonthBudgets(month));
      } catch {
        setCopyResult({ error: "Couldn't reach Hishab. Check your internet and try again." });
      }
    });
  }

  return (
    <>
      <div className="flex flex-wrap gap-2">
        <Button onPress={() => openForm()}>
          <Plus aria-hidden="true" className="size-4" />
          Add budget
        </Button>
        <Button variant="secondary" isPending={isCopying} onPress={handleCopy}>
          {isCopying ? (
            <Spinner color="current" size="sm" />
          ) : (
            <Copy aria-hidden="true" className="size-4" />
          )}
          Copy last month&apos;s budgets
        </Button>
      </div>

      {copyResult?.error && (
        <p role="alert" className="text-sm text-danger">
          {copyResult.error}
        </p>
      )}
      {copyResult?.ok && (
        <p role="status" className="text-sm text-muted">
          {getCopyMessage(copyResult)}
        </p>
      )}

      {budgets.length === 0 ? (
        <div className="rounded-2xl border border-dashed px-6 py-16 text-center">
          <h2 className="font-medium">No budgets for {formatMonth(month)}</h2>
          <p className="text-sm text-muted">
            Add a spending limit for a category, or copy the budgets from last month.
          </p>
        </div>
      ) : (
        <>
          <Summary budgets={budgets} />
          <ul className="grid gap-4 md:grid-cols-2">
            {budgets.map((budget) => (
              <li key={budget.id} className="min-w-0 rounded-2xl bg-surface p-4">
                <div className="mb-3 flex items-center gap-3">
                  <CategoryIcon {...budget.category} />
                  <h2 className="min-w-0 flex-1 font-medium wrap-anywhere">
                    {budget.category.name}
                  </h2>
                  <div className="flex">
                    <Button
                      isIconOnly
                      size="sm"
                      variant="ghost"
                      aria-label={`Edit ${budget.category.name} budget`}
                      onPress={() => openForm(budget)}
                    >
                      <Pencil aria-hidden="true" className="size-4" />
                    </Button>
                    <Button
                      isIconOnly
                      size="sm"
                      variant="ghost"
                      aria-label={`Delete ${budget.category.name} budget`}
                      onPress={() => openDelete(budget)}
                    >
                      <Trash2 aria-hidden="true" className="size-4" />
                    </Button>
                  </div>
                </div>
                <BudgetProgress {...budget} />
              </li>
            ))}
          </ul>
        </>
      )}

      <Modal.Backdrop isOpen={isFormOpen} onOpenChange={setIsFormOpen}>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />
            <BudgetForm
              budget={editing}
              month={month}
              availableCategories={availableCategories}
              onClose={() => setIsFormOpen(false)}
            />
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>

      {/* "?." matters: the React Compiler reads the id while rendering */}
      <ConfirmDelete
        isOpen={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        title={`Delete the ${toDelete?.category.name} budget?`}
        successText="Budget deleted."
        onDelete={() => deleteBudget(toDelete?.id)}
      >
        <p>
          The budget for {formatMonth(month)} will be deleted. Your transactions stay. You can&apos;t
          undo this.
        </p>
      </ConfirmDelete>
    </>
  );
}
