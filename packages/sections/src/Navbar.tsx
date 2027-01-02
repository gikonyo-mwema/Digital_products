"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button, Container, ThemeToggle, cn } from "@dp/ui";

export interface NavLink {
  label: string;
  href: string;
}

export interface NavbarProps {
  brandName: string;
  brandMark?: React.ReactNode;
  links: NavLink[];
  loginLabel?: string;
  loginHref?: string;
  ctaLabel: string;
  ctaHref: string;
  showThemeToggle?: boolean;
}

export function Navbar({
  brandName,
  brandMark,
  links,
  loginLabel,
  loginHref = "#pricing",
  ctaLabel,
  ctaHref,
  showThemeToggle = true,
}: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/80 backdrop-blur-lg">
      <Container className="flex h-16 items-center justify-between gap-4">
        <a
          href="#"
          className="inline-flex items-center gap-2.5 text-base font-semibold tracking-tight text-foreground"
        >
          {brandMark ?? (
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-sm font-bold text-accent-foreground">
              {brandName.slice(0, 1)}
            </span>
          )}
          <span>{brandName}</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          {showThemeToggle && <ThemeToggle />}
          {loginLabel && (
            <Button variant="ghost" size="sm" href={loginHref}>
              {loginLabel}
            </Button>
          )}
          <Button variant="primary" size="sm" href={ctaHref}>
            {ctaLabel}
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          {showThemeToggle && <ThemeToggle />}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-foreground"
          >
            {open ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      <div
        className={cn(
          "overflow-hidden border-t border-border bg-surface transition-all duration-200 md:hidden",
          open ? "max-h-96 opacity-100" : "max-h-0 border-t-0 opacity-0"
        )}
      >
        <Container className="flex flex-col gap-1 py-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-surface-muted hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
          <div className="mt-3 flex flex-col gap-2 border-t border-border pt-3">
            {loginLabel && (
              <Button
                variant="outline"
                size="md"
                href={loginHref}
                onClick={() => setOpen(false)}
              >
                {loginLabel}
              </Button>
            )}
            <Button
              variant="primary"
              size="md"
              href={ctaHref}
              onClick={() => setOpen(false)}
            >
              {ctaLabel}
            </Button>
          </div>
        </Container>
      </div>
    </header>
  );
}
