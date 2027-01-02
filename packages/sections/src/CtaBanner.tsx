import React from "react";
import { ArrowRight } from "lucide-react";
import { Button, Container } from "@dp/ui";

export interface CtaBannerProps {
  id?: string;
  headline: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export function CtaBanner({
  id = "get-started",
  headline,
  description,
  primaryCta,
  secondaryCta,
}: CtaBannerProps) {
  return (
    <section id={id} className="pb-20 pt-4 sm:pb-28">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-border bg-foreground px-6 py-16 text-center text-background sm:px-12 sm:py-20">
          <div
            className="pointer-events-none absolute -top-28 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-indigo-500/35 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              {headline}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-background/75">
              {description}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button variant="primary" size="lg" href={primaryCta.href}>
                {primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              {secondaryCta && (
                <a
                  href={secondaryCta.href}
                  className="inline-flex h-12 items-center justify-center rounded-xl border border-background/20 px-6 text-base font-medium text-background transition-colors hover:bg-background/10"
                >
                  {secondaryCta.label}
                </a>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
