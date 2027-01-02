"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Container, SectionHeading, cn } from "@dp/ui";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description: string;
  items: FaqItem[];
}

export function Faq({
  id = "faq",
  eyebrow,
  title,
  description,
  items,
}: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id={id} className="scroll-mt-20 py-20 sm:py-28">
      <Container size="narrow">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
        />

        <div className="mt-12 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface dp-card-shadow">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-surface-muted/50 cursor-pointer"
                >
                  <span className="text-sm font-semibold text-foreground sm:text-base">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-subtle transition-transform duration-200",
                      isOpen && "rotate-180 text-accent"
                    )}
                    aria-hidden="true"
                  />
                </button>
                <div
                  className={cn(
                    "grid transition-all duration-200",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm leading-relaxed text-muted">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
