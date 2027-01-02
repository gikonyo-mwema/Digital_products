import React from "react";
import { ArrowRight } from "lucide-react";
import { Badge, Button, Container } from "@dp/ui";

export interface HeroProps {
  badge?: string;
  headline: string;
  subheadline: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  note?: string;
  visual?: React.ReactNode;
}

export function Hero({
  badge,
  headline,
  subheadline,
  primaryCta,
  secondaryCta,
  note,
  visual,
}: HeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-border/70">
      <div
        className="pointer-events-none absolute inset-0 dp-grid-bg [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_78%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--dp-hero-glow)" }}
        aria-hidden="true"
      />

      <Container className="relative pb-20 pt-16 sm:pb-24 sm:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          {badge && (
            <Badge variant="accent" className="mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              {badge}
            </Badge>
          )}
          <h1 className="text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            {headline}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
            {subheadline}
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button variant="primary" size="lg" href={primaryCta.href}>
              {primaryCta.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            {secondaryCta && (
              <Button variant="outline" size="lg" href={secondaryCta.href}>
                {secondaryCta.label}
              </Button>
            )}
          </div>

          {note && <p className="mt-5 text-xs text-subtle">{note}</p>}
        </div>

        {visual && <div className="mx-auto mt-14 max-w-5xl">{visual}</div>}
      </Container>
    </section>
  );
}
