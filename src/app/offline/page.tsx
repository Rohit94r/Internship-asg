import type { Metadata } from "next";
import { WifiOff } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = { title: "Offline" };

export default function OfflinePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-4 text-center">
      <span className="grid h-20 w-20 place-items-center rounded-2xl border border-border bg-cream shadow-soft">
        <WifiOff className="h-10 w-10 text-navy/50" />
      </span>
      <div>
        <h1 className="font-serif text-4xl text-navy">You&apos;re offline</h1>
        <p className="mt-3 max-w-sm text-base leading-7 text-muted">
          ExplainMyCode AI needs a connection to analyze repositories. Reconnect and try again.
        </p>
      </div>
      <Link
        href="/"
        className="rounded-xl border border-border bg-navy px-6 py-3 text-sm font-bold text-cream transition hover:bg-navy/90"
      >
        Try again
      </Link>
    </main>
  );
}
