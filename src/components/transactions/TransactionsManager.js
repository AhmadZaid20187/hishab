"use client";

import { useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Button, Modal, Pagination } from "@heroui/react";
import { Plus } from "lucide-react";
import { deleteTransaction } from "@/actions/transactions";
import TransactionFilters from "@/components/transactions/TransactionFilters";
import TransactionForm from "@/components/transactions/TransactionForm";
import TransactionList from "@/components/transactions/TransactionList";
import ConfirmDelete from "@/components/ui/ConfirmDelete";
import { NO_CATEGORY } from "@/lib/categories";
import { formatDate, formatMoney } from "@/lib/format";
import { toQueryString } from "@/lib/transaction-filters";

export default function TransactionsManager({ transactions, categories, filters, page, totalPages, total }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  // As in CategoriesManager: the content stays while a modal closes
  const [editing, setEditing] = useState();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const hasFilters = toQueryString(filters) !== "";
  const categoryById = new Map(categories.map((category) => [category.id, category]));
  const rows = transactions.map((transaction) => ({
    ...transaction,
    category: categoryById.get(transaction.categoryId) ?? NO_CATEGORY,
  }));

  function getUrl(nextFilters, nextPage) {
    const query = toQueryString(nextFilters, nextPage);
    return query ? `${pathname}?${query}` : pathname;
  }

  function applyFilters(nextFilters) {
    startTransition(() => router.replace(getUrl(nextFilters), { scroll: false }));
  }

  function goToPage(nextPage) {
    startTransition(() => router.push(getUrl(filters, nextPage)));
  }

  function openForm(transaction) {
    setEditing(transaction);
    setIsFormOpen(true);
  }

  function openDelete(transaction) {
    setToDelete(transaction);
    setIsDeleteOpen(true);
  }

  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Transactions</h1>
          <p className="mt-1 text-muted">Everything you earn and spend.</p>
        </div>
        <Button aria-label="Add transaction" onPress={() => openForm()}>
          <Plus aria-hidden="true" className="size-4" />
          Add
        </Button>
      </div>

      {(total > 0 || hasFilters) && (
        <div className="mt-6">
          <TransactionFilters
            filters={filters}
            categories={categories}
            isPending={isPending}
            onApply={applyFilters}
          />
        </div>
      )}

      <div
        aria-busy={isPending}
        className={`mt-6 transition-opacity ${isPending ? "opacity-50" : ""}`}
      >
        {total === 0 ? (
          <div className="rounded-2xl border border-dashed px-6 py-16 text-center">
            <h2 className="font-medium">{hasFilters ? "No results" : "No transactions yet"}</h2>
            <p className="text-sm text-muted">
              {hasFilters
                ? "No transactions match these filters. Try changing or clearing them."
                : "Add your first income or expense to see it here."}
            </p>
          </div>
        ) : (
          <TransactionList transactions={rows} onEdit={openForm} onDelete={openDelete} />
        )}
      </div>

      {total > 0 && (
        <Pagination aria-label="Transaction pages" className="mt-4">
          <Pagination.Summary>
            {total} {total === 1 ? "transaction" : "transactions"}
            {totalPages > 1 && `, page ${page} of ${totalPages}`}
          </Pagination.Summary>
          {totalPages > 1 && (
            <Pagination.Content>
              <Pagination.Item>
                <Pagination.Previous
                  isDisabled={page === 1 || isPending}
                  onPress={() => goToPage(page - 1)}
                >
                  <Pagination.PreviousIcon />
                  <span>Previous</span>
                </Pagination.Previous>
              </Pagination.Item>
              <Pagination.Item>
                <Pagination.Next
                  isDisabled={page === totalPages || isPending}
                  onPress={() => goToPage(page + 1)}
                >
                  <span>Next</span>
                  <Pagination.NextIcon />
                </Pagination.Next>
              </Pagination.Item>
            </Pagination.Content>
          )}
        </Pagination>
      )}

      <Modal.Backdrop isOpen={isFormOpen} onOpenChange={setIsFormOpen}>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />
            <TransactionForm
              transaction={editing}
              categories={categories}
              onClose={() => setIsFormOpen(false)}
            />
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>

      {/* "?." matters: the React Compiler reads the id while rendering */}
      <ConfirmDelete
        isOpen={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        title="Delete this transaction?"
        successText="Transaction deleted."
        onDelete={() => deleteTransaction(toDelete?.id)}
      >
        {toDelete && (
          <p>
            {toDelete.category.name}, {formatMoney(toDelete.amount)} on {formatDate(toDelete.date)}{" "}
            will be deleted. You can&apos;t undo this.
          </p>
        )}
      </ConfirmDelete>
    </>
  );
}
