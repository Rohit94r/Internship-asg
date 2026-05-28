"use client";

import { ArrowRight, Braces, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/constants";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/80 backdrop-blur-xl">
      <nav className="container flex h-20 items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl border border-border bg-cream shadow-sm">
            <Braces className="h-6 w-6 text-teal" />
          </span>
          <span className="text-xl font-bold text-navy">ExplainMyCode AI</span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {siteConfig.nav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-semibold text-navy/75 transition hover:text-navy"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Button asChild variant="ghost" className="hidden sm:inline-flex">
            <Link href="/sign-in">Login</Link>
          </Button>
          <Button asChild className="hidden sm:inline-flex">
            <Link href="/dashboard">
              Dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <button
            className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-cream text-navy lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="border-t border-border bg-background/95 px-4 pb-6 pt-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {siteConfig.nav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-navy/80 transition hover:bg-cream hover:text-navy"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-2">
            <Button asChild variant="secondary" className="w-full justify-center">
              <Link href="/sign-in" onClick={() => setOpen(false)}>Login</Link>
            </Button>
            <Button asChild className="w-full justify-center">
              <Link href="/dashboard" onClick={() => setOpen(false)}>
                Dashboard
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
