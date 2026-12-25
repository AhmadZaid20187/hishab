"use client";

import { Button, Table } from "@heroui/react";
import { Pencil, Trash2 } from "lucide-react";
import CategoryIcon from "@/components/categories/CategoryIcon";
import Amount from "@/components/transactions/Amount";
import { formatDate, formatMoney } from "@/lib/format";

function RowActions({ transaction, onEdit, onDelete }) {
  const name = `${transaction.category.name}, ${formatMoney(transaction.amount)}`;
  return (
    <div className="flex justify-end">
      <Button
        isIconOnly
        size="sm"
        variant="ghost"
        aria-label={`Edit ${name}`}
        onPress={() => onEdit(transaction)}
      >
        <Pencil aria-hidden="true" className="size-4" />
      </Button>
      <Button
        isIconOnly
        size="sm"
        variant="ghost"
        aria-label={`Delete ${name}`}
        onPress={() => onDelete(transaction)}
      >
        <Trash2 aria-hidden="true" className="size-4" />
      </Button>
    </div>
  );
}

// A table on wide screens, cards on phones
export default function TransactionList({ transactions, onEdit, onDelete }) {
  return (
    <>
      <Table className="hidden md:block">
        <Table.ScrollContainer>
          <Table.Content aria-label="Transactions">
            <Table.Header>
              <Table.Column>Date</Table.Column>
              <Table.Column isRowHeader>Category</Table.Column>
              <Table.Column>Note</Table.Column>
              <Table.Column className="text-end">Amount</Table.Column>
              <Table.Column>
                <span className="sr-only">Actions</span>
              </Table.Column>
            </Table.Header>
            <Table.Body>
              {transactions.map((transaction) => (
                <Table.Row key={transaction.id} id={transaction.id}>
                  <Table.Cell className="whitespace-nowrap">{formatDate(transaction.date)}</Table.Cell>
                  <Table.Cell>
                    <div className="flex items-center gap-3">
                      <CategoryIcon {...transaction.category} />
                      <span className="max-w-40 truncate font-medium" title={transaction.category.name}>
                        {transaction.category.name}
                      </span>
                    </div>
                  </Table.Cell>
                  <Table.Cell>
                    <p className="max-w-56 truncate text-muted" title={transaction.note}>
                      {transaction.note}
                    </p>
                  </Table.Cell>
                  <Table.Cell className="text-end">
                    <Amount {...transaction} />
                  </Table.Cell>
                  <Table.Cell>
                    <RowActions transaction={transaction} onEdit={onEdit} onDelete={onDelete} />
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>

      <ul className="flex flex-col gap-3 md:hidden">
        {transactions.map((transaction) => (
          <li key={transaction.id} className="rounded-2xl bg-surface p-3">
            <div className="flex items-center gap-3">
              <CategoryIcon {...transaction.category} />
              <p className="min-w-0 flex-1 truncate font-medium">{transaction.category.name}</p>
              <Amount {...transaction} />
            </div>
            {transaction.note && (
              <p className="mt-2 text-sm break-words text-muted">{transaction.note}</p>
            )}
            <div className="mt-1 flex items-center justify-between">
              <p className="text-sm text-muted">{formatDate(transaction.date)}</p>
              <RowActions transaction={transaction} onEdit={onEdit} onDelete={onDelete} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
