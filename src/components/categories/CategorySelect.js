"use client";

import { FieldError, Label, ListBox, Select } from "@heroui/react";

export default function CategorySelect({ categories, value, onChange }) {
  return (
    <Select
      value={value}
      onChange={onChange}
      isRequired
      fullWidth
      variant="secondary"
      placeholder="Choose a category"
    >
      <Label>Category</Label>
      <Select.Trigger>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <FieldError />
      <Select.Popover>
        <ListBox>
          {categories.map((category) => (
            <ListBox.Item key={category.id} id={category.id} textValue={category.name}>
              {category.name}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          ))}
        </ListBox>
      </Select.Popover>
    </Select>
  );
}
