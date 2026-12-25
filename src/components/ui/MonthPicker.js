"use client";

import { useState } from "react";
import { Button, Popover } from "@heroui/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { MAX_MONTH, MIN_MONTH, addMonths, formatMonth, formatShortMonth } from "@/lib/month";

function StepButton({ label, icon: Icon, ...props }) {
  return (
    <Button isIconOnly variant="ghost" aria-label={label} {...props}>
      <Icon aria-hidden="true" className="size-4" />
    </Button>
  );
}

// ‹ December 2026 ›, and a list of months when the name is pressed
export default function MonthPicker({ month, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [year, setYear] = useState("");

  function handleOpenChange(nextIsOpen) {
    if (nextIsOpen) setYear(month.slice(0, 4)); // always start at the chosen year
    setIsOpen(nextIsOpen);
  }

  function choose(nextMonth) {
    setIsOpen(false);
    if (nextMonth !== month) onChange(nextMonth);
  }

  const january = `${year || month.slice(0, 4)}-01`;

  return (
    <div role="group" aria-label="Month" className="flex items-center gap-1">
      <StepButton
        label="Previous month"
        icon={ChevronLeft}
        isDisabled={month <= MIN_MONTH}
        onPress={() => onChange(addMonths(month, -1))}
      />
      <Popover isOpen={isOpen} onOpenChange={handleOpenChange}>
        <Button variant="tertiary" className="min-w-40">
          {formatMonth(month)}
        </Button>
        <Popover.Content className="w-64">
          <Popover.Dialog aria-label="Choose a month">
            <div className="flex items-center justify-between">
              <StepButton
                label="Previous year"
                icon={ChevronLeft}
                isDisabled={january.slice(0, 4) <= MIN_MONTH.slice(0, 4)}
                onPress={() => setYear(addMonths(january, -12).slice(0, 4))}
              />
              <p aria-live="polite" className="font-medium">
                {january.slice(0, 4)}
              </p>
              <StepButton
                label="Next year"
                icon={ChevronRight}
                isDisabled={january.slice(0, 4) >= MAX_MONTH.slice(0, 4)}
                onPress={() => setYear(addMonths(january, 12).slice(0, 4))}
              />
            </div>
            <div className="mt-2 grid grid-cols-3 gap-1">
              {Array.from({ length: 12 }, (_, index) => addMonths(january, index)).map((option) => (
                <Button
                  key={option}
                  fullWidth
                  size="sm"
                  variant={option === month ? "primary" : "ghost"}
                  aria-label={formatMonth(option)}
                  aria-current={option === month ? "true" : undefined}
                  onPress={() => choose(option)}
                >
                  {formatShortMonth(option)}
                </Button>
              ))}
            </div>
          </Popover.Dialog>
        </Popover.Content>
      </Popover>
      <StepButton
        label="Next month"
        icon={ChevronRight}
        isDisabled={month >= MAX_MONTH}
        onPress={() => onChange(addMonths(month, 1))}
      />
    </div>
  );
}
