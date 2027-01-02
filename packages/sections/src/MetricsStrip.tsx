import React from "react";
import { Container } from "@dp/ui";

export interface MetricItem {
  value: string;
  label: string;
  detail?: string;
}

export interface MetricsStripProps {
  metrics: MetricItem[];
}

export function MetricsStrip({ metrics }: MetricsStripProps) {
  return (
    <section className="border-y border-border/70 bg-surface-muted/50 py-14">
      <Container>
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="text-center lg:text-left">
              <div className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {metric.value}
              </div>
              <div className="mt-1.5 text-sm font-medium text-foreground/90">
                {metric.label}
              </div>
              {metric.detail && (
                <div className="mt-1 text-xs text-subtle">{metric.detail}</div>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
