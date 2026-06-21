import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type BadgeVariant = "default" | "solid" | "outline";

const variants: Record<BadgeVariant, string> = {
  default: "bg-carbon-950/70 text-ash-300 ring-1 ring-carbon-700",
  solid: "bg-carbon-950/75 text-white ring-1 ring-white/10",
  outline: "border border-carbon-700 text-ash-300",
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({
  variant = "default",
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
