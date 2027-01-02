"use client";

import React, { useState } from "react";
import { Container } from "@dp/ui";

export interface FooterColumn {
  heading: string;
  links: Array<{ label: string; href: string }>;
}

export interface FooterProps {
  brandName: string;
  tagline: string;
  columns: FooterColumn[];
  copyright: string;
  newsletterLabel?: string;
}

export function Footer({
  brandName,
  tagline,
  columns,
  copyright,
  newsletterLabel = "Product updates, zero spam.",
}: FooterProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-border bg-surface-muted/40">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="inline-flex items-center gap-2.5 text-base font-semibold text-foreground">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-sm font-bold text-accent-foreground">
                {brandName.slice(0, 1)}
              </span>
              <span>{brandName}</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {tagline}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 max-w-xs">
              <label
                htmlFor="dp-footer-email"
                className="text-xs font-medium text-subtle"
              >
                {newsletterLabel}
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="dp-footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="you@company.com"
                  className="h-9 min-w-0 flex-1 rounded-lg border border-border bg-surface px-3 text-sm text-foreground placeholder:text-subtle focus:border-accent focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-9 shrink-0 rounded-lg bg-foreground px-3.5 text-sm font-medium text-background transition-opacity hover:opacity-90 cursor-pointer"
                >
                  Join
                </button>
              </div>
              {submitted && (
                <p className="mt-2 text-xs text-accent">
                  Demo mode: wire this form to your email provider in Footer.tsx.
                </p>
              )}
            </form>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {columns.map((column) => (
              <div key={column.heading}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-foreground">
                  {column.heading}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-muted transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-subtle sm:flex-row sm:items-center">
          <p>{copyright}</p>
          <div className="flex items-center gap-5">
            <a href="#pricing" className="hover:text-foreground">
              Privacy
            </a>
            <a href="#faq" className="hover:text-foreground">
              Terms
            </a>
            <a href="#get-started" className="hover:text-foreground">
              Status
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
