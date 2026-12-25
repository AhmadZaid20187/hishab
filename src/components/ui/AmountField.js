"use client";

import { FieldError, InputGroup, Label, TextField } from "@heroui/react";
import { parseAmount } from "@/lib/format";

// A ৳ field that checks the amount as text. The server checks it again.
export default function AmountField({ label, value, onChange }) {
  return (
    <TextField
      value={value}
      onChange={onChange}
      isRequired
      fullWidth
      autoFocus
      autoComplete="off"
      inputMode="decimal"
      validate={(text) => (text ? (parseAmount(text).error ?? null) : null)}
    >
      <Label>{label}</Label>
      <InputGroup variant="secondary" fullWidth>
        <InputGroup.Prefix>৳</InputGroup.Prefix>
        <InputGroup.Input placeholder="0.00" />
      </InputGroup>
      <FieldError />
    </TextField>
  );
}
