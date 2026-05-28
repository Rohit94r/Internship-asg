import { trustedCompanies } from "@/lib/constants";

export function TrustedBy() {
  const logos = [...trustedCompanies, ...trustedCompanies];

  return (
    <section className="border-b border-border bg-cream/40 py-8">
      <div className="container overflow-hidden">
        <p className="mb-5 text-center text-xs font-bold uppercase tracking-[0.32em] text-muted">
          Trusted by teams shipping AI-native software
        </p>
        <div className="mask-soft flex w-max animate-marquee gap-10">
          {logos.map((company, index) => (
            <div
              key={`${company}-${index}`}
              className="flex min-w-36 items-center justify-center rounded-full border border-border bg-background/70 px-6 py-3 text-sm font-bold text-navy/70"
            >
              {company}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
