"use client";

import { Description, FieldError, Input, Label, TextField } from "@heroui/react";
import { PASSWORD_MAX } from "@/lib/user";

// description and the other props (value, onChange, autoComplete, validate...)
// are optional
export default function PasswordField({ label, description, ...props }) {
  return (
    <TextField type="password" isRequired fullWidth maxLength={PASSWORD_MAX} {...props}>
      <Label>{label}</Label>
      <Input variant="secondary" />
      {description && <Description>{description}</Description>}
      <FieldError />
    </TextField>
  );
}
