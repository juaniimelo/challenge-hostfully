'use client';

import React, { type ReactNode } from "react";
import { Input } from "@heroui/react";
import { User } from "lucide-react";
import { cn } from "@/lib/utils";

export type InputTextStatus = "default" | "error";

export interface InputTextProps {
  label: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: "text" | "email" | "password";
  status?: InputTextStatus;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  isDisabled?: boolean;
  wrapperClassName?: string;
}

const defaultIconLeft = <User size={16} strokeWidth={1.5} />;

export function InputText({
  label,
  value = "",
  onChange,
  placeholder,
  type = "text",
  status = "default",
  iconLeft = defaultIconLeft,
  iconRight,
  isDisabled = false,
  wrapperClassName,
}: InputTextProps): React.ReactElement {
  const handleValueChange = (newValue: string) => {
    const syntheticEvent = {
      target: { value: newValue },
    } as React.ChangeEvent<HTMLInputElement>;
    onChange?.(syntheticEvent);
  };

  return (
    <div className={cn("flex flex-col gap-1.5 w-full", wrapperClassName)}>
      <Input
        label={label}
        value={value}
        onValueChange={handleValueChange}
        placeholder={placeholder}
        type={type}
        isInvalid={status === "error"}
        isDisabled={isDisabled}
        startContent={iconLeft ? <span className="text-default-400" aria-hidden>{iconLeft}</span> : undefined}
        endContent={iconRight ? <span className="text-default-400" aria-hidden>{iconRight}</span> : undefined}
        labelPlacement="outside"
        classNames={{
          base: "w-full",
        }}
        aria-label={label}
      />
    </div>
  );
}

InputText.displayName = "InputText";

export interface WithInputTextOptions {
  placeholder?: string;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  status?: InputTextStatus;
}

export function withInputText(defaults: WithInputTextOptions = {}) {
  return function InputTextWithDefaults(props: InputTextProps) {
    return <InputText {...defaults} {...props} />;
  };
}
