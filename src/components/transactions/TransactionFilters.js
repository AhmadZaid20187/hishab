"use client";

import { useEffect, useEffectEvent, useState } from "react";
import { Button, Header, Input, Label, ListBox, SearchField, Select, TextField } from "@heroui/react";
import { isValidDate } from "@/lib/format";
import { NO_FILTERS, SEARCH_MAX, parseFilters, toQueryString } from "@/lib/transaction-filters";

const TYPES = [
  { id: "expense", name: "Expense" },
  { id: "income", name: "Income" },
];

const ALL = "all"; // a select option can't have an empty id

function FilterSelect({ label, value, onChange, children }) {
  return (
    <Select value={value || ALL} onChange={(key) => onChange(key === ALL ? "" : key)} fullWidth>
      <Label>{label}</Label>
      <Select.Trigger>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover>
        <ListBox>
          <ListBox.Item id={ALL} textValue="All">
            All
            <ListBox.ItemIndicator />
          </ListBox.Item>
          {children}
        </ListBox>
      </Select.Popover>
    </Select>
  );
}

function renderOption({ id, name }) {
  return (
    <ListBox.Item key={id} id={id} textValue={name}>
      {name}
      <ListBox.ItemIndicator />
    </ListBox.Item>
  );
}

// filters: what the URL says now. onApply(filters) changes the URL.
export default function TransactionFilters({ filters, categories, isPending, onApply }) {
  // What the controls show. It is ahead of the URL while someone is typing.
  const [draft, setDraft] = useState(filters);
  const [applied, setApplied] = useState(toQueryString(filters));

  // The URL changed some other way (Back button, "Clear filters"): follow it
  const current = toQueryString(filters);
  const [seen, setSeen] = useState(current);
  if (!isPending && current !== seen) {
    setSeen(current);
    if (current !== applied) {
      setApplied(current);
      setDraft(filters);
    }
  }

  function apply(next) {
    // Wait while a date is only partly typed
    if ([next.from, next.to].some((date) => date && !isValidDate(date))) return;
    const clean = parseFilters(next);
    const query = toQueryString(clean);
    if (query === applied) return;
    setApplied(query);
    onApply(clean);
  }

  function change(changes) {
    const next = { ...draft, ...changes };
    // Drop a category that belongs to the other type
    if (next.type && categories.find(({ id }) => id === next.category)?.type !== next.type) {
      next.category = "";
    }
    setDraft(next);
    apply(next);
  }

  // Search when typing stops, not on every letter
  const applySearch = useEffectEvent(() => apply(draft));
  useEffect(() => {
    const timer = setTimeout(() => applySearch(), 400);
    return () => clearTimeout(timer);
  }, [draft.q]);

  const groups = TYPES.filter(({ id }) => !draft.type || draft.type === id)
    .map((type) => ({ ...type, items: categories.filter((category) => category.type === type.id) }))
    .filter(({ items }) => items.length > 0);

  return (
    <div className="grid grid-cols-2 items-end gap-3 lg:grid-cols-12">
      <SearchField
        value={draft.q}
        onChange={(q) => setDraft({ ...draft, q })}
        maxLength={SEARCH_MAX}
        fullWidth
        className="col-span-2 lg:col-span-4"
      >
        <Label>Search notes</Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input placeholder="Search" />
          <SearchField.ClearButton />
        </SearchField.Group>
      </SearchField>

      <div className="lg:col-span-2">
        <FilterSelect label="Type" value={draft.type} onChange={(type) => change({ type })}>
          {TYPES.map(renderOption)}
        </FilterSelect>
      </div>

      <div className="lg:col-span-2">
        <FilterSelect
          label="Category"
          value={draft.category}
          onChange={(category) => change({ category })}
        >
          {groups.map(({ id, name, items }) => (
            <ListBox.Section key={id}>
              <Header>{name}</Header>
              {items.map(renderOption)}
            </ListBox.Section>
          ))}
        </FilterSelect>
      </div>

      {["from", "to"].map((key) => (
        <TextField
          key={key}
          type="date"
          value={draft[key]}
          onChange={(value) => change({ [key]: value })}
          fullWidth
          className="min-w-0 lg:col-span-2"
        >
          <Label>{key === "from" ? "From" : "To"}</Label>
          <Input className="min-w-0" />
        </TextField>
      ))}

      {current && (
        <Button
          size="sm"
          variant="ghost"
          className="col-span-2 justify-self-start lg:col-span-12"
          onPress={() => {
            setDraft(NO_FILTERS);
            apply(NO_FILTERS);
          }}
        >
          Clear filters
        </Button>
      )}
    </div>
  );
}
