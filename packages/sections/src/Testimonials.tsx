import React from "react";
import { Card, Container, SectionHeading } from "@dp/ui";

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
  initials: string;
}

export interface TestimonialsProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description: string;
  items: TestimonialItem[];
}

export function Testimonials({
  id = "testimonials",
  eyebrow,
  title,
  description,
  items,
}: TestimonialsProps) {
  return (
    <section
      id={id}
      className="scroll-mt-20 border-t border-border/70 bg-surface-muted/35 py-20 sm:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <Card key={item.author} className="flex flex-col justify-between p-7">
              <blockquote className="text-sm leading-relaxed text-foreground/90 sm:text-[15px]">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <div className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-soft text-xs font-semibold text-accent">
                  {item.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">
                    {item.author}
                  </div>
                  <div className="text-xs text-subtle">
                    {item.role}, {item.company}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
