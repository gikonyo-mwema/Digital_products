import React from "react";
import { Container } from "@dp/ui";

export interface LogoCloudProps {
  label: string;
  logos: string[];
}

export function LogoCloud({ label, logos }: LogoCloudProps) {
  return (
    <section className="border-b border-border/60 bg-surface-muted/40 py-10">
      <Container>
        <p className="text-center text-xs font-medium uppercase tracking-[0.14em] text-subtle">
          {label}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 sm:gap-x-14">
          {logos.map((name) => (
            <span
              key={name}
              className="text-sm font-semibold tracking-tight text-muted/80 transition-colors hover:text-foreground sm:text-base"
            >
              {name}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}
