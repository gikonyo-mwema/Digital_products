import React from "react";
import { cn } from "./cn";

export interface BadgeProps {
  children: React.ReactNode;
  variant?: "accent" | "neutral" | "outline";
  className?: string;
}

export function Badge({
  children,
  variant = "accent",
  className,
}: BadgeProps) {
  const styles = {
    accent: "bg-accent-soft text-accent border border-accent/20",
    neutral: "bg-surface-muted text-muted border border-border",
    outline: "bg-transparent text-muted border border-border-strong",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-tight",
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
