"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";
import { Badge, Button, Card, Container, SectionHeading, cn } from "@dp/ui";

export interface PricingTier {
  name: string;
  description: string;
  monthlyPrice: string;
  annualPrice: string;
  periodLabel?: string;
  ctaLabel: string;
  ctaHref: string;
  features: string[];
  highlighted?: boolean;
  badge?: string;
}

export interface PricingProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description: string;
  annualSavingsLabel?: string;
  tiers: PricingTier[];
}

export function Pricing({
  id = "pricing",
  eyebrow,
  title,
  description,
  annualSavingsLabel = "Save 20%",
  tiers,
}: PricingProps) {
  const [annual, setAnnual] = useState(true);

  return (
    <section id={id} className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
        />

        <div className="mt-9 flex items-center justify-center">
          <div className="inline-flex items-center rounded-xl border border-border bg-surface-muted p-1">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={cn(
                "rounded-lg px-4 py-1.5 text-sm font-medium transition-all cursor-pointer",
                !annual
                  ? "bg-surface text-foreground shadow-sm"
                  : "text-muted hover:text-foreground"
              )}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={cn(
                "inline-flex items-center gap-2 rounded-lg px-4 py-1.5 text-sm font-medium transition-all cursor-pointer",
                annual
                  ? "bg-surface text-foreground shadow-sm"
                  : "text-muted hover:text-foreground"
              )}
            >
              Annual
              <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-semibold text-accent">
                {annualSavingsLabel}
              </span>
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {tiers.map((tier) => (
            <Card
              key={tier.name}
              className={cn(
                "relative flex flex-col justify-between p-7",
                tier.highlighted &&
                  "border-accent ring-1 ring-accent/40 lg:-my-2 lg:py-9"
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold text-foreground">
                    {tier.name}
                  </h3>
                  {tier.badge && <Badge variant="accent">{tier.badge}</Badge>}
                </div>
                <p className="mt-2 text-sm text-muted">{tier.description}</p>

                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className="text-4xl font-semibold tracking-tight text-foreground">
                    {annual ? tier.annualPrice : tier.monthlyPrice}
                  </span>
                  <span className="text-sm text-subtle">
                    {tier.periodLabel ?? "/ month"}
                  </span>
                </div>
                <p className="mt-1 text-xs text-subtle">
                  {annual ? "Billed annually" : "Billed monthly, cancel anytime"}
                </p>

                <ul className="mt-7 space-y-3 border-t border-border pt-6">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-muted"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                variant={tier.highlighted ? "primary" : "outline"}
                size="md"
                href={tier.ctaHref}
                className="mt-8 w-full"
              >
                {tier.ctaLabel}
              </Button>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
