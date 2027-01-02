import React from "react";
import { cn } from "./cn";

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
}

export function Card({ children, className, interactive = false }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-surface p-6 dp-card-shadow",
        interactive &&
          "transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong",
        className
      )}
    >
      {children}
    </div>
  );
}
