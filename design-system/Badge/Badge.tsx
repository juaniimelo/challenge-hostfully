'use client';

import { cn } from "@/lib/utils";

export type BadgeVariant = "primary" | "secondary" | "danger" | "warning" | "info" | "success" | "default";

const BADGE_VARIANT_STYLES: Record<BadgeVariant, string> = {
  primary: "bg-[var(--badge-primary-bg)] text-[var(--badge-primary-text)]",
  secondary: "bg-[var(--badge-secondary-bg)] text-[var(--badge-secondary-text)]",
  success: "bg-[var(--badge-success-bg)] text-[var(--badge-success-text)]",
  danger: "bg-[var(--badge-danger-bg)] text-[var(--badge-danger-text)]",
  warning: "bg-[var(--badge-warning-bg)] text-[var(--badge-warning-text)]",
  info: "bg-[var(--badge-info-bg)] text-[var(--badge-info-text)]",
  default: "bg-[var(--badge-default-bg)] text-[var(--badge-default-text)]",
};

export interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  className?: string;
}

const BASE_CLASSES =
  "inline-flex items-center rounded-full px-3 py-1 text-sm font-medium tracking-tight border-0 shadow-none";

export const Badge = ({ label, variant = "primary", className }: BadgeProps) => {
  return (
    <span
      className={cn(BASE_CLASSES, BADGE_VARIANT_STYLES[variant], className)}
      role="status"
    >
      {label}
    </span>
  );
};

export function withBadgeVariant(variant: BadgeVariant) {
  return function VariantBadge(props: Omit<BadgeProps, "variant">) {
    return <Badge {...props} variant={variant} />;
  };
}
