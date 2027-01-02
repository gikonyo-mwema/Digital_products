import React from "react";
import { Card, Container, SectionHeading, cn } from "@dp/ui";

export interface FeatureItem {
  title: string;
  description: string;
  icon: React.ReactNode;
  badge?: string;
  span?: "normal" | "wide" | "full";
  preview?: React.ReactNode;
}

export interface FeatureBentoProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description: string;
  features: FeatureItem[];
}

export function FeatureBento({
  id = "features",
  eyebrow,
  title,
  description,
  features,
}: FeatureBentoProps) {
  return (
    <section id={id} className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((item) => (
            <Card
              key={item.title}
              interactive
              className={cn(
                "flex flex-col justify-between p-6 sm:p-7",
                item.span === "wide" && "md:col-span-2 lg:col-span-2",
                item.span === "full" && "md:col-span-2 lg:col-span-3"
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent/20 bg-accent-soft text-accent">
                    {item.icon}
                  </div>
                  {item.badge && (
                    <span className="rounded-full bg-surface-muted px-2.5 py-0.5 text-[11px] font-medium text-subtle">
                      {item.badge}
                    </span>
                  )}
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
              {item.preview && <div className="mt-6">{item.preview}</div>}
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
