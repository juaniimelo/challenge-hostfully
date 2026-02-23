'use client';

import React, { forwardRef, type ReactNode } from "react";
import { Button as HeroUIButton } from "@heroui/react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "disabled" | "danger";

export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className"> {
  variant?: ButtonVariant;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  isIconOnly?: boolean;
  className?: string;
  children?: ReactNode;
}

type HeroUIColor = "primary" | "secondary" | "danger" | "default" | "success" | "warning";
type HeroUIVariant = "solid" | "bordered" | "flat" | "faded" | "shadow" | "ghost";

function getHeroUIColor(_v: ButtonVariant): HeroUIColor {
  const v = _v === "disabled" ? "disabled" : _v;
  if (v === "primary") return "primary";
  if (v === "danger") return "danger";
  return "default";
}

function getHeroUIVariant(_v: ButtonVariant): HeroUIVariant {
  const v = _v === "disabled" ? "disabled" : _v;
  if (v === "primary" || v === "danger") return "solid";
  if (v === "secondary") return "bordered";
  return "flat";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      iconLeft,
      iconRight,
      isIconOnly = false,
      className,
      disabled,
      children,
      type = "button",
      ...rest
    },
    ref
  ) => {
    const isDisabled = disabled || variant === "disabled";

    return (
      <HeroUIButton
        ref={ref}
        type={type}
        isDisabled={isDisabled}
        color={getHeroUIColor(variant)}
        variant={getHeroUIVariant(variant)}
        startContent={iconLeft ? <span className="flex shrink-0 [&>svg]:size-5" aria-hidden>{iconLeft}</span> : undefined}
        endContent={iconRight ? <span className="flex shrink-0 [&>svg]:size-5" aria-hidden>{iconRight}</span> : undefined}
        isIconOnly={isIconOnly}
        className={cn(className)}
        {...(rest as React.ComponentProps<typeof HeroUIButton>)}
      >
        {children}
      </HeroUIButton>
    );
  }
);

Button.displayName = "Button";

export interface WithButtonVariantOptions {
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
}

export function withButtonVariant(variant: ButtonVariant, defaults: WithButtonVariantOptions = {}) {
  return function VariantButton(
    props: Omit<ButtonProps, "variant"> & { variant?: never }
  ) {
    return (
      <Button
        {...defaults}
        {...props}
        variant={variant}
      />
    );
  };
}

export const withPrimaryButton = (defaults?: WithButtonVariantOptions) =>
  withButtonVariant("primary", defaults);

export const withSecondaryButton = (defaults?: WithButtonVariantOptions) =>
  withButtonVariant("secondary", defaults);

export const withDisabledButton = (defaults?: WithButtonVariantOptions) =>
  withButtonVariant("disabled", defaults);

export const withDangerButton = (defaults?: WithButtonVariantOptions) =>
  withButtonVariant("danger", defaults);