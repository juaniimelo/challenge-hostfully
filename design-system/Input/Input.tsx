'use client';

import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type InputStatus = "default" | "error";

export interface InputBaseProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "className"> {
  label: string;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  status?: InputStatus;
  wrapperClassName?: string;
  inputClassName?: string;
}

const statusStyles = {
  default:
    "border-[var(--input-border)] text-[var(--input-text)] focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)]",
  error:
    "border-[var(--input-border-error)] text-[var(--input-text-error)] focus:border-[var(--input-border-error)] focus:ring-1 focus:ring-[var(--input-border-error)]",
};

export const Input = forwardRef<HTMLInputElement, InputBaseProps>(
  (
    {
      label,
      iconLeft,
      iconRight,
      status = "default",
      id: idProp,
      wrapperClassName,
      inputClassName,
      disabled,
      ...inputProps
    },
    ref
  ) => {
    const id = idProp ?? `input-${label.replace(/\s+/g, "-").toLowerCase()}`;

    return (
      <div className={cn("flex flex-col gap-1.5 w-full", wrapperClassName)}>
        <label
          htmlFor={id}
          className="text-sm font-bold text-gray-dark"
        >
          {label}
        </label>
        <div
          className={cn(
            "flex items-center gap-2 w-full rounded-lg border bg-input-bg px-3 py-2.5 transition-colors",
            statusStyles[status],
            disabled && "opacity-60 cursor-not-allowed"
          )}
        >
          {iconLeft && (
            <span
              className={cn(
                "flex shrink-0 text-(--input-placeholder)",
                status === "error" && "text-(--input-text-error)"
              )}
              aria-hidden
            >
              {iconLeft}
            </span>
          )}
          <input
            ref={ref}
            id={id}
            disabled={disabled}
            className={cn(
              "min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-(--input-placeholder)",
              status === "error" && "text-(--input-text-error) placeholder:text-(--input-placeholder)",
              inputClassName
            )}
            {...inputProps}
          />
          {iconRight && (
            <span
              className="flex shrink-0 text-(--input-placeholder)"
              aria-hidden
            >
              {iconRight}
            </span>
          )}
        </div>
      </div>
    );
  }
);

Input.displayName = "Input";
