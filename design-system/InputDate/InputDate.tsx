'use client';

import React, { useMemo } from "react";
import { DatePicker } from "@heroui/react";
import type { DateValue } from "@internationalized/date";
import { parseDate } from "@internationalized/date";
import { cn } from "@/lib/utils";

export type InputDateStatus = "default" | "error";

export interface InputDateProps {
  label: string;
  value?: string;
  onChange?: (value: string) => void;
  status?: InputDateStatus;
  min?: string;
  max?: string;
  placeholder?: string;
  isDisabled?: boolean;
  isReadOnly?: boolean;
  wrapperClassName?: string;
}

function parseOptionalDate(s: string | undefined): DateValue | null {
  if (!s || s.trim() === "") return null;
  try {
    return parseDate(s);
  } catch {
    return null;
  }
}

export function InputDate({
  label,
  value = "",
  onChange,
  status = "default",
  min,
  max,
  isDisabled = false,
  isReadOnly = true,
  wrapperClassName,
}: InputDateProps): React.ReactElement {
  const dateValue = useMemo(() => parseOptionalDate(value), [value]);
  const minValue = useMemo(() => parseOptionalDate(min), [min]);
  const maxValue = useMemo(() => parseOptionalDate(max), [max]);

  const handleChange = (newValue: DateValue | null) => {
    onChange?.(newValue ? newValue.toString() : "");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isReadOnly) return;
    if (e.key === "Tab" || e.key === "Escape") return;
    e.preventDefault();
  };

  return (
    <div
      className={cn("flex flex-col gap-1.5 w-full", wrapperClassName)}
      onKeyDown={handleKeyDown}
    >
      <DatePicker
        label={label}
        value={dateValue ?? null}
        onChange={handleChange}
        minValue={minValue ?? undefined}
        maxValue={maxValue ?? undefined}
        isInvalid={status === "error"}
        isDisabled={isDisabled}
        labelPlacement="outside"
        classNames={{
          base: "w-full",
        }}
        aria-label={label}
      />
    </div>
  );
}

InputDate.displayName = "InputDate";

export interface WithInputDateOptions {
  status?: InputDateStatus;
  min?: string;
  max?: string;
}

export function withInputDate(defaults: WithInputDateOptions = {}) {
  return function InputDateWithDefaults(props: InputDateProps) {
    return <InputDate {...defaults} {...props} />;
  };
}
