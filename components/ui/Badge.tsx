"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "cyan" | "purple" | "outline";
}

export const Badge = ({ className, variant = "cyan", ...props }: BadgeProps) => {
  const variants = {
    cyan: "border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan neon-glow-cyan/20",
    purple: "border-accent-purple/30 bg-accent-purple/10 text-accent-purple neon-glow-purple/20",
    outline: "border-white/10 bg-white/5 text-muted",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider",
        variants[variant],
        className
      )}
      {...props}
    />
  );
};
